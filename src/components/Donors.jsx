import React from 'react';
import { useNavigate } from 'react-router-dom';

function Donors({ donors }) {
  const navigate = useNavigate();

  return (
    <div className="form-container">
      <h2>قائمة المتبرعين</h2>
      <ul style={{listStyle: 'none', padding: 0}}>
        {donors.map((d, i) => (
          <li key={i} className="donor-item" style={{background:'#f7f7f7',margin:'8px 0',padding:'12px',borderRadius:'8px',boxShadow:'0 1px 4px #eee'}}>
            <div><span className="form-label">الاسم:</span> {d.name}</div>
            <div><span className="form-label">السن:</span> {d.age || '-'} </div>
            <div><span className="form-label">تاريخ الميلاد:</span> {d.dob || '-'} </div>
            <div><span className="form-label">الموبايل:</span> {d.phone}</div>
            <div><span className="form-label">الإيميل:</span> {d.email}</div>
            <div><span className="form-label">فصيلة الدم:</span> {d.bloodType}</div>
            <div><span className="form-label">هل يتناول أدوية؟</span> {d.takesMedicine || '-'} </div>
            {d.takesMedicine === 'نعم' && <div><span className="form-label">تفاصيل الأدوية:</span> {d.medicineDetails || '-'}</div>}
            <div><span className="form-label">هل تعاطى مخدرات/منشطات؟</span> {d.usedDrugs || '-'} </div>
            {d.usedDrugs === 'نعم' && <>
              <div><span className="form-label">نوع المخدرات/منشطات:</span> {d.drugsDetails || '-'}</div>
              <div><span className="form-label">منذ متى؟</span> {d.drugsSince || '-'}</div>
              <div><span className="form-label">آخر مرة:</span> {d.drugsLastTime || '-'}</div>
            </>}
            <div><span className="form-label">هل لديه أمراض مزمنة؟</span> {d.hasChronic || '-'} </div>
            {d.hasChronic === 'نعم' && <>
              <div><span className="form-label">تفاصيل الأمراض:</span> {d.chronicDetails || '-'}</div>
              <div><span className="form-label">منذ متى؟</span> {d.chronicSince || '-'}</div>
              <div><span className="form-label">الأدوية التي يتناولها:</span> {d.chronicMedicine || '-'}</div>
            </>}
          </li>
        ))}
      </ul>
      <button className="form-button" onClick={() => navigate('/employees')}>عرض الموظفين</button>
    </div>
  );
}

export default Donors;
