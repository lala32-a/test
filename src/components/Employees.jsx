import React, { useEffect, useState } from 'react';

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    email: '', password: '', name: '', phone: '', bloodType: ''
  });
  const [error, setError] = useState('');
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({
    email: '', password: '', name: '', phone: '', bloodType: ''
  });

  const fetchEmployees = () => {
    fetch('http://localhost:5000/api/employees')
      .then(res => res.json())
      .then(data => setEmployees(data));
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await fetch('http://localhost:5000/api/employees', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (data.success) {
      setForm({ email: '', password: '', name: '', phone: '', bloodType: '' });
      fetchEmployees();
    } else {
      setError(data.message || 'حدث خطأ أثناء إضافة الموظف');
    }
  };

  return (
    <div className="form-container">
      <h2>إضافة موظف جديد</h2>
      <form className="form-main" onSubmit={handleSubmit} style={{marginBottom: '20px'}}>
        <input className="form-input" type="text" placeholder="الاسم" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input className="form-input" type="email" placeholder="الإيميل" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
        <input className="form-input" type="password" placeholder="كلمة المرور" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
        <input className="form-input" type="text" placeholder="رقم الهاتف" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
        <input className="form-input" type="text" placeholder="فصيلة الدم" value={form.bloodType} onChange={e => setForm({ ...form, bloodType: e.target.value })} />
        <button className="form-button" type="submit">إضافة</button>
      </form>
      {error && <p style={{color:'red'}}>{error}</p>}
      <h2>قائمة الموظفين</h2>
      <ul style={{listStyle:'none',padding:0}}>
        {employees.map((e, i) => (
          <li key={i} className="donor-item" style={{background:'#f7f7f7',margin:'8px 0',padding:'12px',borderRadius:'8px',boxShadow:'0 1px 4px #eee'}}>
            {editId === e.id ? (
              <form className="form-main" onSubmit={async ev => {
                ev.preventDefault();
                setError('');
                const res = await fetch(`http://localhost:5000/api/employees/${e.id}`, {
                  method: 'PUT',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(editForm)
                });
                const data = await res.json();
                if (data.success) {
                  setEditId(null);
                  fetchEmployees();
                } else {
                  setError(data.message || 'حدث خطأ أثناء التعديل');
                }
              }}>
                <input className="form-input" type="text" value={editForm.name} onChange={ev => setEditForm({ ...editForm, name: ev.target.value })} />
                <input className="form-input" type="email" value={editForm.email} onChange={ev => setEditForm({ ...editForm, email: ev.target.value })} />
                <input className="form-input" type="password" value={editForm.password} onChange={ev => setEditForm({ ...editForm, password: ev.target.value })} />
                <input className="form-input" type="text" value={editForm.phone} onChange={ev => setEditForm({ ...editForm, phone: ev.target.value })} />
                <input className="form-input" type="text" value={editForm.bloodType} onChange={ev => setEditForm({ ...editForm, bloodType: ev.target.value })} />
                <button className="form-button" type="submit">حفظ</button>
                <button className="form-button" type="button" onClick={() => setEditId(null)}>إلغاء</button>
              </form>
            ) : (
              <>
                <div><span className="form-label">الإيميل:</span> {e.email}</div>
                <div><span className="form-label">الاسم:</span> {e.name || ''}</div>
                <div><span className="form-label">كلمة المرور:</span> {e.password || ''}</div>
                <div><span className="form-label">رقم الهاتف:</span> {e.phone || ''}</div>
                <div><span className="form-label">فصيلة الدم:</span> {e.bloodType || ''}</div>
                <button className="form-button" style={{marginRight: '10px'}} onClick={() => {
                  setEditId(e.id);
                  setEditForm({
                    email: e.email || '',
                    password: e.password || '',
                    name: e.name || '',
                    phone: e.phone || '',
                    bloodType: e.bloodType || ''
                  });
                }}>تعديل</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Employees;
