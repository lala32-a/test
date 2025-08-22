import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import './App.css';
import Home from './components/Home';
import Register from './components/Register';
import RegisterEmployee from './components/RegisterEmployee';
import Donors from './components/Donors';
import Login from './components/Login';
import Employees from './components/Employees';

function App() {
  const [donors, setDonors] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loggedIn, setLoggedIn] = useState(false);

  // تسجيل دخول الموظف
  const loginEmployee = async ({ email, password }) => {
    const res = await fetch('http://localhost:5000/api/employees');
    const data = await res.json();
    const emailTrimmed = (email || '').trim();
    const passwordTrimmed = (password || '').trim();
    const valid = data.find(e => (e.email || '').trim() === emailTrimmed && (e.password || '').trim() === passwordTrimmed);
    if (valid) {
      setLoggedIn(true);
      return true;
    }
    return false;
  };

  // جلب المتبرعين من الباك اند
  const fetchDonors = async () => {
    const res = await fetch('http://localhost:5000/api/donors');
    const data = await res.json();
    setDonors(data);
  };

  // جلب الموظفين من الباك اند
  const fetchEmployees = async () => {
    const res = await fetch('http://localhost:5000/api/employees');
    const data = await res.json();
    setEmployees(data);
  };

  React.useEffect(() => {
    fetchDonors();
    fetchEmployees();
  }, []);

  // إضافة متبرع جديد
  const addDonor = async (d) => {
    await fetch('http://localhost:5000/api/donors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(d)
    });
    fetchDonors();
    window.location.href = '/donors';
  };

  // إضافة موظف جديد
  const addEmployee = async (e) => {
    await fetch('http://localhost:5000/api/employees', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(e)
    });
    fetchEmployees();
    window.location.href = '/';
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register onAddDonor={addDonor} />} />
        <Route path="/donors" element={loggedIn ? <Donors donors={donors} /> : <Login onLogin={loginEmployee} />} />
        <Route path="/register-employee" element={<RegisterEmployee onAddEmployee={addEmployee} />} />
        <Route path="/employees" element={<Employees />} />
      </Routes>
    </Router>
  );
}

export default App;
