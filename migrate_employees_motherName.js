// Migration script to add motherName column to employees table if missing
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';

(async () => {
  const dbPath = path.resolve('src', 'blood_donation.db');
  const db = await open({
    filename: dbPath,
    driver: sqlite3.Database
  });

  // Check if motherName column exists
  const pragma = await db.all("PRAGMA table_info(employees)");
  const hasMotherName = pragma.some(col => col.name === 'motherName');

  if (!hasMotherName) {
    await db.run('ALTER TABLE employees ADD COLUMN motherName TEXT');
    console.log('Column motherName added to employees table.');
  } else {
    console.log('Column motherName already exists.');
  }

  await db.close();
})();
