import React, { useState } from 'react';

function RegisterEmployee({ onAddEmployee }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await onAddEmployee(form);
    if (res && res.success === false) setError(res.message);
  };
  return (
    <div>
      <h2>تسجيل موظف جديد</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="الإيميل" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
        <input type="password" placeholder="كلمة المرور" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
        <button type="submit">تسجيل الموظف</button>
      </form>
      {error && <p style={{color:'red'}}>{error}</p>}
    </div>
  );
}

export default RegisterEmployee;
