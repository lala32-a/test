// Migration script to add new donor fields if missing
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';

(async () => {
  const dbPath = path.resolve('src', 'blood_donation.db');
  const db = await open({
    filename: dbPath,
    driver: sqlite3.Database
  });

  // List of new columns to add
  const newColumns = [
    'age TEXT',
    'dob TEXT',
    'takesMedicine TEXT',
    'medicineDetails TEXT',
    'usedDrugs TEXT',
    'drugsDetails TEXT',
    'drugsSince TEXT',
    'drugsLastTime TEXT',
    'hasChronic TEXT',
    'chronicDetails TEXT',
    'chronicSince TEXT',
    'chronicMedicine TEXT'
  ];

  // Get current columns
  const pragma = await db.all("PRAGMA table_info(donors)");
  const existing = pragma.map(col => col.name);

  for (const colDef of newColumns) {
    const colName = colDef.split(' ')[0];
    if (!existing.includes(colName)) {
      await db.run(`ALTER TABLE donors ADD COLUMN ${colDef}`);
      console.log(`Added column: ${colName}`);
    }
  }

  await db.close();
})();
