import { DurableObject } from 'cloudflare:workers';
import type { WorkerEnv } from '../env';
import {
  buildHostPayload,
  buildPlayerPayload,
  checkAutoReveal,
} from '../lib/liveQuizState';

interface SocketAttachment {
  role: 'host' | 'player';
  roomId: number;
  participantId?: number;
}

/**
 * Cloudflare Durable Object per Room Live Quiz (1 Room = 1 DO instance via getByName("room-<id>")).
 * Menggunakan WebSocket Hibernation API + Alarm Timer untuk auto-reveal serentak.
 */
export class LiveQuizRoomDO extends DurableObject<WorkerEnv> {
  constructor(ctx: DurableObjectState, env: WorkerEnv) {
    super(ctx, env);
  }

  /**
   * Handle WebSocket upgrade untuk Host maupun Peserta.
   */
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const roomId = Number(url.searchParams.get('roomId') || 0);
    const role = (url.searchParams.get('role') || 'player') as 'host' | 'player';
    const participantId = Number(url.searchParams.get('participantId') || 0);

    if (request.headers.get('Upgrade')?.toLowerCase() !== 'websocket') {
      return new Response('Expected WebSocket upgrade', { status: 426 });
    }

    if (roomId > 0) {
      await this.ctx.storage.put('roomId', roomId);
    }

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);

    const tag = role === 'host' ? 'host' : `player:${participantId}`;
    this.ctx.acceptWebSocket(server, [tag]);

    const attachment: SocketAttachment = {
      role,
      roomId,
      participantId: role === 'player' ? participantId : undefined,
    };
    server.serializeAttachment(attachment);

    // Kirim snapshot state awal segera setelah konek
    if (roomId > 0) {
      await checkAutoReveal(this.env.DB, roomId);
      const payload =
        role === 'host'
          ? await buildHostPayload(this.env.DB, roomId)
          : await buildPlayerPayload(this.env.DB, roomId, participantId);

      if (payload) {
        server.send(JSON.stringify({ type: 'state', data: payload }));
      }
    }

    return new Response(null, { status: 101, webSocket: client });
  }

  /**
   * RPC: Jadwalkan auto-reveal otomatis tepat ketika timer soal berakhir.
   */
  async scheduleRevealAlarm(roomId: number, durationSeconds: number): Promise<void> {
    await this.ctx.storage.put('roomId', roomId);
    // Tambah buffer 300ms agar request jawaban di detik terakhir sempat masuk
    await this.ctx.storage.setAlarm(Date.now() + Math.max(1, durationSeconds) * 1000 + 300);
  }

  /**
   * RPC: Batalkan alarm (saat reveal manual / reset / finish).
   */
  async clearAlarm(): Promise<void> {
    await this.ctx.storage.deleteAlarm();
  }

  /**
   * RPC: Broadcast state terbaru ke semua Host & Peserta yang sedang tersambung via WebSocket.
   */
  async broadcastRoomState(roomId: number): Promise<void> {
    await this.ctx.storage.put('roomId', roomId);

    const sockets = this.ctx.getWebSockets();
    if (sockets.length === 0) return;

    // Kirim ke semua Host
    const hostSockets = this.ctx.getWebSockets('host');
    if (hostSockets.length > 0) {
      const hostPayload = await buildHostPayload(this.env.DB, roomId);
      if (hostPayload) {
        const msg = JSON.stringify({ type: 'state', data: hostPayload });
        for (const ws of hostSockets) {
          try {
            ws.send(msg);
          } catch {
            // abaikan socket yang sudah terputus
          }
        }
      }
    }

    // Kirim payload terpersonalisasi ke setiap Peserta
    const playerPromises: Promise<void>[] = [];
    for (const ws of sockets) {
      const att = ws.deserializeAttachment() as SocketAttachment | null;
      if (!att || att.role !== 'player' || !att.participantId) continue;

      playerPromises.push(
        (async () => {
          const playerPayload = await buildPlayerPayload(this.env.DB, roomId, att.participantId!);
          if (playerPayload) {
            try {
              ws.send(JSON.stringify({ type: 'state', data: playerPayload }));
            } catch {
              // abaikan socket yang terputus
            }
          }
        })()
      );
    }

    await Promise.all(playerPromises);
  }

  /**
   * Durable Object Alarm: terpanggil otomatis saat waktu soal habis -> Auto-Reveal & Broadcast!
   */
  async alarm(): Promise<void> {
    const roomId = await this.ctx.storage.get<number>('roomId');
    if (!roomId) return;

    const revealed = await checkAutoReveal(this.env.DB, roomId);
    if (revealed) {
      await this.broadcastRoomState(roomId);
    }
  }

  /**
   * Handle ping/pong keepalive dari client.
   */
  async webSocketMessage(ws: WebSocket, message: string | ArrayBuffer): Promise<void> {
    if (typeof message === 'string' && message === 'ping') {
      ws.send('pong');
    }
  }

  async webSocketClose(ws: WebSocket, code: number, reason: string): Promise<void> {
    try {
      ws.close(code, reason);
    } catch {
      // ignore
    }
  }

  async webSocketError(ws: WebSocket): Promise<void> {
    try {
      ws.close(1011, 'WebSocket error');
    } catch {
      // ignore
    }
  }
}
