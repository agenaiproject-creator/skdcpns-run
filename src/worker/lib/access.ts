import {
  computeNewExpiry,
  generateActivationCode,
  type AccessType,
  type DurationMode,
  type DurationRule,
} from '../../shared/access';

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

export interface UserPackageRow {
  simulation_id: number;
  expires_at: string | null;
}

/** Hak akses user untuk banyak paket sekaligus: Map<simulation_id, expires_at>. */
export async function getUserPackages(db: D1Database, userId: number): Promise<Map<number, string | null>> {
  const res = await db
    .prepare('SELECT simulation_id, expires_at FROM user_packages WHERE user_id = ?')
    .bind(userId)
    .all<UserPackageRow>();
  return new Map((res.results || []).map((r) => [r.simulation_id, r.expires_at]));
}

export async function getUserPackage(
  db: D1Database,
  userId: number,
  simulationId: number
): Promise<{ exists: boolean; expiresAt: string | null }> {
  const row = await db
    .prepare('SELECT expires_at FROM user_packages WHERE user_id = ? AND simulation_id = ?')
    .bind(userId, simulationId)
    .first<{ expires_at: string | null }>();
  return { exists: Boolean(row), expiresAt: row?.expires_at ?? null };
}

/**
 * Beri / tambah akses paket. Masa aktif yang masih berjalan diperpanjang, bukan di-reset.
 * Mengembalikan tanggal kedaluwarsa baru (null = selamanya).
 */
export async function grantAccess(
  db: D1Database,
  params: {
    userId: number;
    simulationId: number;
    rule: DurationRule;
    source: 'code' | 'admin';
    activationCodeId?: number | null;
    grantedBy?: number | null;
  }
): Promise<string | null> {
  const current = await getUserPackage(db, params.userId, params.simulationId);
  const expiresAt = computeNewExpiry(params.rule, current, new Date());
  await db
    .prepare(
      `INSERT INTO user_packages (user_id, simulation_id, expires_at, source, activation_code_id, granted_by)
       VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(user_id, simulation_id) DO UPDATE SET
         expires_at = excluded.expires_at,
         source = excluded.source,
         activation_code_id = COALESCE(excluded.activation_code_id, user_packages.activation_code_id),
         granted_by = COALESCE(excluded.granted_by, user_packages.granted_by),
         updated_at = datetime('now')`
    )
    .bind(
      params.userId,
      params.simulationId,
      expiresAt,
      params.source,
      params.activationCodeId ?? null,
      params.grantedBy ?? null
    )
    .run();
  return expiresAt;
}

const randomBytes = (n: number) => crypto.getRandomValues(new Uint8Array(n));

/** Buat `count` kode unik baru untuk satu paket. */
export async function createActivationCodes(
  db: D1Database,
  params: { simulationId: number; count: number; rule: DurationRule; batchLabel: string | null; createdBy: number }
): Promise<string[]> {
  const codes = new Set<string>();
  while (codes.size < params.count) codes.add(generateActivationCode(randomBytes));
  const list = [...codes];

  const stmts = list.map((code) =>
    db
      .prepare(
        `INSERT OR IGNORE INTO activation_codes
           (code, simulation_id, batch_label, duration_mode, duration_days, duration_until, created_by)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        code,
        params.simulationId,
        params.batchLabel,
        params.rule.mode,
        params.rule.days ?? null,
        params.rule.until ?? null,
        params.createdBy
      )
  );
  for (let i = 0; i < stmts.length; i += 80) {
    await db.batch(stmts.slice(i, i + 80));
  }
  return list;
}
