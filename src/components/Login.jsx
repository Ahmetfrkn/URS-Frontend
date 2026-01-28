import React, { useState } from 'react';
import { loginUser } from '../api/auth';

export default function Login({ onLoginSuccess }) { // props olarak aldık
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser({ email, password });
      
      // Bilgileri tarayıcıya kaydet
      localStorage.setItem('token', res.token);
      localStorage.setItem('role_id', res.user.role_id);
      
      // App.jsx'e haber ver
      if (onLoginSuccess) {
        onLoginSuccess(res.user.role_id);
      }
      
      setMessage('Giriş başarılı: ' + res.user.name);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Hata oluştu');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button type="submit">Login</button>
      <p>{message}</p>
    </form>
  );
}