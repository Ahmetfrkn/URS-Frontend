import React, { useState, useEffect } from 'react';
import Register from './components/Register';
import Login from './components/Login';
import AdminDashboard from './components/Dashboards/AdminDashboard';
import InstructorDashboard from './components/Dashboards/InstructorDashboard';
import StudentDashboard from './components/Dashboards/StudentDashboard';

function App() {
  // Kullanıcının rolünü saklayacağımız state
  const [role, setRole] = useState(null);

  // Sayfa ilk açıldığında localStorage'da kayıtlı rol var mı bak
  useEffect(() => {
    const savedRole = localStorage.getItem('role_id');
    if (savedRole) {
      setRole(parseInt(savedRole));
    }
  }, []);

  // Çıkış yapma fonksiyonu
  const handleLogout = () => {
    localStorage.clear();
    setRole(null);
  };

  // Eğer giriş yapılmışsa role göre dashboard göster
  if (role) {
    return (
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', background: '#f0f0f0', color: '#000' }}>
          <strong>University System</strong>
          <button onClick={handleLogout} style={{ background: '#ff4444', color: 'white' }}>Çıkış Yap</button>
        </nav>

        {role === 1 && <AdminDashboard />}
        {role === 2 && <InstructorDashboard />}
        {role === 3 && <StudentDashboard />}
      </div>
    );
  }

  // Giriş yapılmamışsa Login ve Register göster
  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', textAlign: 'center' }}>
      <h1>University Registration System</h1>
      <div style={{ marginBottom: '40px', padding: '20px', border: '1px solid #444' }}>
        <h3>Giriş Yap</h3>
        <Login onLoginSuccess={(roleId) => setRole(roleId)} />
      </div>
      <div style={{ padding: '20px', border: '1px solid #444' }}>
        <h3>Yeni Kayıt</h3>
        <Register />
      </div>
    </div>
  );
}

export default App;