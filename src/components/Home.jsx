import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <h1>نظام إدارة التبرع بالدم</h1>
      <nav>
        <Link to="/register">تسجيل متبرع</Link> | <Link to="/donors">عرض المتبرعين</Link>
      </nav>
    </div>
  );
}

export default Home;
