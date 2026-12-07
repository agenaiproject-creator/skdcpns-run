/** Catat penjualan dari kode voucher yang baru saja dimasukkan pembeli (sekali per kode). */
export async function recordCodeSale(db: D1Database, codeId: number): Promise<void> {
  await db
    .prepare(
      `INSERT OR IGNORE INTO sales
         (simulation_id, simulation_title, user_id, variant_id, variant_name, activation_code_id, source, channel, amount, attempts)
       SELECT ac.simulation_id, COALESCE(s.title, 'Paket #' || ac.simulation_id), ac.used_by, ac.variant_id, vv.name, ac.id,
              'code', ac.batch_label, COALESCE(ac.price, 0), ac.attempts
       FROM activation_codes ac
       LEFT JOIN simulations s ON s.id = ac.simulation_id
       LEFT JOIN voucher_variants vv ON vv.id = ac.variant_id
       WHERE ac.id = ? AND ac.used_by IS NOT NULL`
    )
    .bind(codeId)
    .run();
}

/** Catat pemasukan dari akses manual admin (mis. transfer bank). */
export async function recordManualSale(
  db: D1Database,
  params: {
    simulationId: number;
    simulationTitle: string;
    userId: number;
    amount: number;
    attempts: number | null;
    note: string | null;
    createdBy: number;
  }
): Promise<void> {
  await db
    .prepare(
      `INSERT INTO sales (simulation_id, simulation_title, user_id, source, channel, amount, attempts, note, created_by)
       VALUES (?, ?, ?, 'admin', 'Manual', ?, ?, ?, ?)`
    )
    .bind(
      params.simulationId,
      params.simulationTitle,
      params.userId,
      params.amount,
      params.attempts,
      params.note,
      params.createdBy
    )
    .run();
}
