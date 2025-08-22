import React, { useState } from 'react';

function Login({ onLogin }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const success = await onLogin({
      email: form.email.trim(),
      password: form.password.trim()
    });
    if (!success) {
      setError('بيانات الدخول غير صحيحة');
      console.log('بيانات الدخول غير صحيحة', form);
    }
  };

  return (
    <div>
      <h2>تسجيل دخول الموظف</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="الإيميل" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
        <input type="password" placeholder="كلمة المرور" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
        <button type="submit">دخول</button>
      </form>
      {error && <p style={{color:'red'}}>{error}</p>}
    </div>
  );
}

export default Login;
