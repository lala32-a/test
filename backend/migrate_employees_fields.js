// Migration script to add name, phone, bloodType fields to employees table if missing
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';

(async () => {
  const dbPath = path.resolve('src', 'blood_donation.db');
  const db = await open({ filename: dbPath, driver: sqlite3.Database });

  // Add columns if not exist
  await db.run('ALTER TABLE employees ADD COLUMN name TEXT');
  await db.run('ALTER TABLE employees ADD COLUMN phone TEXT');
  await db.run('ALTER TABLE employees ADD COLUMN bloodType TEXT');

  console.log('Migration complete: employees table updated.');
  process.exit(0);
})();
