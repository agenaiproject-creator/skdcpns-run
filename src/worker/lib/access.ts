import {
  computeNewExpiry,
  generateActivationCode,
  type AccessType,
  type DurationMode,
  type DurationRule,
} from '../../shared/access';
import { MAX_ATTEMPTS_QUOTA } from '../../shared/event';

export interface SimulationAccessConfig {
  access_type: AccessType;
  access_duration_mode: DurationMode;
  access_duration_days: number | null;
  access_until: string | null;
}

export function ruleFromSimulation(sim: SimulationAccessConfig): DurationRule {
  return {
    mode: sim.access_duration_mode || 'forever',
    days: sim.access_duration_days,
    until: sim.access_until,
  };
}

export interface OwnedPackage {
  exists: boolean;
  expiresAt: string | null;
  /** Kuota kesempatan dari voucher; null = ikut batas paket. */
  attemptsQuota: number | null;
}

/** Hak akses user untuk banyak paket sekaligus. */
export async function getUserPackages(db: D1Database, userId: number): Promise<Map<number, OwnedPackage>> {
  const res = await db
    .prepare('SELECT simulation_id, expires_at, attempts_quota FROM user_packages WHERE user_id = ?')
    .bind(userId)
    .all<{ simulation_id: number; expires_at: string | null; attempts_quota: number | null }>();
  return new Map(
    (res.results || []).map((r) => [
      r.simulation_id,
      { exists: true, expiresAt: r.expires_at, attemptsQuota: r.attempts_quota ?? null },
    ])
  );
}

export async function getUserPackage(db: D1Database, userId: number, simulationId: number): Promise<OwnedPackage> {
  const row = await db
    .prepare('SELECT expires_at, attempts_quota FROM user_packages WHERE user_id = ? AND simulation_id = ?')
    .bind(userId, simulationId)
    .first<{ expires_at: string | null; attempts_quota: number | null }>();
  return { exists: Boolean(row), expiresAt: row?.expires_at ?? null, attemptsQuota: row?.attempts_quota ?? null };
}

/**
 * Beri / tambah akses paket. Masa aktif yang masih berjalan diperpanjang, bukan di-reset.
 *
 * addAttempts (dari voucher): kuota kesempatan bertambah sebanyak itu. Bila peserta belum punya kuota,
 * dasarnya = jumlah ujian yang sudah dipakai, sehingga kesempatan yang dibeli selalu utuh.
 * Dihitung dalam satu pernyataan SQL agar dua kode yang dimasukkan bersamaan tidak saling menimpa.
 */
export async function grantAccess(
  db: D1Database,
  params: {
    userId: number;
    simulationId: number;
    rule: DurationRule;
    source: 'code' | 'admin' | 'payment';
    activationCodeId?: number | null;
    grantedBy?: number | null;
    addAttempts?: number | null;
  }
): Promise<{ expiresAt: string | null; attemptsQuota: number | null }> {
  const current = await getUserPackage(db, params.userId, params.simulationId);
  const expiresAt = computeNewExpiry(params.rule, current, new Date());
  const add = params.addAttempts && params.addAttempts > 0 ? Math.floor(params.addAttempts) : null;
  const row = await db
    .prepare(
      `INSERT INTO user_packages (user_id, simulation_id, expires_at, source, activation_code_id, granted_by, attempts_quota)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6,
         CASE WHEN ?7 IS NULL THEN NULL
              ELSE MIN(?8, (SELECT COUNT(*) FROM exam_sessions WHERE user_id = ?1 AND simulation_id = ?2) + ?7) END)
       ON CONFLICT(user_id, simulation_id) DO UPDATE SET
         expires_at = excluded.expires_at,
         source = excluded.source,
         activation_code_id = COALESCE(excluded.activation_code_id, user_packages.activation_code_id),
         granted_by = COALESCE(excluded.granted_by, user_packages.granted_by),
         attempts_quota = CASE WHEN ?7 IS NULL THEN user_packages.attempts_quota
              ELSE MIN(?8, COALESCE(user_packages.attempts_quota,
                     (SELECT COUNT(*) FROM exam_sessions WHERE user_id = ?1 AND simulation_id = ?2)) + ?7) END,
         updated_at = datetime('now')
       RETURNING attempts_quota`
    )
    .bind(
      params.userId,
      params.simulationId,
      expiresAt,
      params.source,
      params.activationCodeId ?? null,
      params.grantedBy ?? null,
      add,
      MAX_ATTEMPTS_QUOTA
    )
    .first<{ attempts_quota: number | null }>();
  return { expiresAt, attemptsQuota: row?.attempts_quota ?? null };
}

const randomBytes = (n: number) => crypto.getRandomValues(new Uint8Array(n));

/** Buat `count` kode unik baru untuk satu paket. */
export async function createActivationCodes(
  db: D1Database,
  params: {
    simulationId: number;
    count: number;
    rule: DurationRule;
    batchLabel: string | null;
    createdBy: number;
    variantId?: number | null;
    attempts?: number | null;
    price?: number | null;
  }
): Promise<string[]> {
  const codes = new Set<string>();
  while (codes.size < params.count) codes.add(generateActivationCode(randomBytes));
  const list = [...codes];

  const stmts = list.map((code) =>
    db
      .prepare(
        `INSERT OR IGNORE INTO activation_codes
           (code, simulation_id, batch_label, duration_mode, duration_days, duration_until, created_by,
            variant_id, attempts, price)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        code,
        params.simulationId,
        params.batchLabel,
        params.rule.mode,
        params.rule.days ?? null,
        params.rule.until ?? null,
        params.createdBy,
        params.variantId ?? null,
        params.attempts ?? null,
        params.price ?? null
      )
  );
  for (let i = 0; i < stmts.length; i += 80) {
    await db.batch(stmts.slice(i, i + 80));
  }
  return list;
}
