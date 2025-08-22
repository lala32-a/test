
// Simple Express backend for blood donation app
import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const dbPath = path.resolve('src', 'blood_donation.db');
let db;

(async () => {
  db = await open({
    filename: dbPath,
    driver: sqlite3.Database
  });

  // إنشاء جدول المتبرعين إذا لم يكن موجودًا
  await db.run(`CREATE TABLE IF NOT EXISTS donors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    age TEXT,
    dob TEXT,
    phone TEXT,
    email TEXT,
    bloodType TEXT,
    takesMedicine TEXT,
    medicineDetails TEXT,
    usedDrugs TEXT,
    drugsDetails TEXT,
    drugsSince TEXT,
    drugsLastTime TEXT,
    hasChronic TEXT,
    chronicDetails TEXT,
    chronicSince TEXT,
    chronicMedicine TEXT
  )`);

  // إنشاء جدول الموظفين إذا لم يكن موجودًا
  await db.run(`CREATE TABLE IF NOT EXISTS employees (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT,
    name TEXT,
    phone TEXT,
    bloodType TEXT
  )`);
})();

app.get('/api/donors', async (req, res) => {
  const donors = await db.all('SELECT * FROM donors');
  res.json(donors);
});

app.post('/api/donors', async (req, res) => {
  // تم تعريف جميع المتغيرات المطلوبة في السطر التالي ولا داعي لتعريف هذه المتغيرات القديمة
  const {
    name, age, dob, phone, email, bloodType,
    takesMedicine, medicineDetails,
    usedDrugs, drugsDetails, drugsSince, drugsLastTime,
    hasChronic, chronicDetails, chronicSince, chronicMedicine
  } = req.body;
  await db.run(
    `INSERT INTO donors (
      name, age, dob, phone, email, bloodType,
      takesMedicine, medicineDetails,
      usedDrugs, drugsDetails, drugsSince, drugsLastTime,
      hasChronic, chronicDetails, chronicSince, chronicMedicine
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      name, age, dob, phone, email, bloodType,
      takesMedicine, medicineDetails,
      usedDrugs, drugsDetails, drugsSince, drugsLastTime,
      hasChronic, chronicDetails, chronicSince, chronicMedicine
    ]
  );
  res.status(201).json({ success: true });
});


app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const employee = await db.get('SELECT * FROM employees WHERE email = ? AND password = ?', [email, password]);
    if (employee) {
      res.json({ success: true });
    } else {
      res.json({ success: false });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: 'خطأ في السيرفر.' });
  }
});

app.get('/api/employees', async (req, res) => {
  const employees = await db.all('SELECT id, email, password, name, phone, bloodType FROM employees');
  res.json(employees);
});

app.post('/api/employees', async (req, res) => {
  const { email, password, name, phone, bloodType } = req.body;
  try {
    await db.run('INSERT INTO employees (email, password, name, phone, bloodType) VALUES (?, ?, ?, ?, ?)', [email, password, name || '', phone || '', bloodType || '']);
    // إضافة الموظف إلى جدول المتبرعين
    await db.run('INSERT INTO donors (name, email, phone, bloodType) VALUES (?, ?, ?, ?)', [name || email, email, phone || '', bloodType || '']);
    res.status(201).json({ success: true });
  } catch (err) {
    if (err.code === 'SQLITE_CONSTRAINT') {
      res.status(400).json({ success: false, message: 'هذا الإيميل مسجل بالفعل.' });
    } else {
      res.status(500).json({ success: false, message: 'خطأ في السيرفر.' });
    }
  }
});
// تعديل بيانات الموظف
app.put('/api/employees/:id', async (req, res) => {
  const { id } = req.params;
  const { email, password, name, phone, bloodType } = req.body;
  try {
    await db.run('UPDATE employees SET email = ?, password = ?, name = ?, phone = ?, bloodType = ? WHERE id = ?', [email, password, name || '', phone || '', bloodType || '', id]);
    await db.run('UPDATE donors SET name = ?, email = ?, phone = ?, bloodType = ? WHERE email = ?', [name || email, email, phone || '', bloodType || '', email]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: 'خطأ في السيرفر.' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});