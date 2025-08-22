import React, { useState } from 'react';

function Register({ onAddDonor }) {
  const [form, setForm] = useState({
    name: '',
    age: '',
    dob: '',
    phone: '',
    email: '',
    bloodType: '',
    takesMedicine: '',
    medicineDetails: '',
    usedDrugs: '',
    drugsDetails: '',
    drugsSince: '',
    drugsLastTime: '',
    hasChronic: '',
    chronicDetails: '',
    chronicSince: '',
    chronicMedicine: ''
  });
  return (
    <div className="form-container">
      <h2>تسجيل متبرع جديد</h2>
      <form className="form-main" onSubmit={e => { e.preventDefault(); onAddDonor(form); }}>
        <input className="form-input" placeholder="الاسم" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input className="form-input" type="number" placeholder="السن" value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} required />
        <input className="form-input" type="date" placeholder="تاريخ الميلاد" value={form.dob} onChange={e => setForm({ ...form, dob: e.target.value })} required />
        <input className="form-input" placeholder="الموبايل" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
        <input className="form-input" placeholder="الإيميل" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
        <label className="form-label">فصيلة الدم:</label>
        <select className="form-select" value={form.bloodType} onChange={e => setForm({ ...form, bloodType: e.target.value })} required>
          <option value="">اختر فصيلة الدم</option>
          <option value="A+">A+</option>
          <option value="A-">A-</option>
          <option value="B+">B+</option>
          <option value="B-">B-</option>
          <option value="AB+">AB+</option>
          <option value="AB-">AB-</option>
          <option value="O+">O+</option>
          <option value="O-">O-</option>
        </select>
        <label className="form-label">هل تتناول أدوية؟</label>
        <select className="form-select" value={form.takesMedicine} onChange={e => setForm({ ...form, takesMedicine: e.target.value })} required>
          <option value="">اختر</option>
          <option value="نعم">نعم</option>
          <option value="لا">لا</option>
        </select>
        {form.takesMedicine === 'نعم' && (
          <input className="form-input" placeholder="تفاصيل الأدوية" value={form.medicineDetails} onChange={e => setForm({ ...form, medicineDetails: e.target.value })} />
        )}
        <label className="form-label">هل سبق لك تعاطي مخدرات أو منشطات؟</label>
        <select className="form-select" value={form.usedDrugs} onChange={e => setForm({ ...form, usedDrugs: e.target.value })} required>
          <option value="">اختر</option>
          <option value="نعم">نعم</option>
          <option value="لا">لا</option>
        </select>
        {form.usedDrugs === 'نعم' && (
          <>
            <input className="form-input" placeholder="نوع المخدرات/المنشطات" value={form.drugsDetails} onChange={e => setForm({ ...form, drugsDetails: e.target.value })} />
            <input className="form-input" type="date" placeholder="منذ متى؟" value={form.drugsSince} onChange={e => setForm({ ...form, drugsSince: e.target.value })} />
            <input className="form-input" type="date" placeholder="آخر مرة؟" value={form.drugsLastTime} onChange={e => setForm({ ...form, drugsLastTime: e.target.value })} />
          </>
        )}
        <label className="form-label">هل لديك أمراض مزمنة؟</label>
        <select className="form-select" value={form.hasChronic} onChange={e => setForm({ ...form, hasChronic: e.target.value })} required>
          <option value="">اختر</option>
          <option value="نعم">نعم</option>
          <option value="لا">لا</option>
        </select>
        {form.hasChronic === 'نعم' && (
          <>
            <input className="form-input" placeholder="تفاصيل الأمراض" value={form.chronicDetails} onChange={e => setForm({ ...form, chronicDetails: e.target.value })} />
            <input className="form-input" type="date" placeholder="منذ متى؟" value={form.chronicSince} onChange={e => setForm({ ...form, chronicSince: e.target.value })} />
            <input className="form-input" placeholder="الأدوية التي تتناولها" value={form.chronicMedicine} onChange={e => setForm({ ...form, chronicMedicine: e.target.value })} />
          </>
        )}
        <button className="form-button" type="submit">تسجيل</button>
      </form>
    </div>
  );
}

export default Register;
