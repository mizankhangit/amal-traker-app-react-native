import { getDatabase, initDatabase } from '@/db/client';
import { seedDefaults } from '@/db/schema';

export { initDatabase };
export * from '@/db/amal-repo';
export * from '@/db/backup-repo';
export * from '@/db/salah-repo';
export * from '@/db/tasbih-repo';

export async function resetDatabaseData(): Promise<void> {
  const db = await getDatabase();
  await db.withTransactionAsync(async () => {
    await db.execAsync(`
      DELETE FROM salah_logs;
      DELETE FROM amal_logs;
      DELETE FROM tasbih_logs;
      DELETE FROM amals;
      DELETE FROM tasbih_items;
    `);
    await seedDefaults(db);
  });
}
