import React, { useState } from 'react';
import { registerUser } from '../api/auth';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role_id, setRoleId] = useState(3); // 1=Admin,2=Instructor,3=Student
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = { name, email, password, role_id: 3 };
      const res = await registerUser(data);
      setMessage('Kayıt başarılı: ' + res.user.name);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Hata oluştu');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button type="submit">Register</button>
      <p>{message}</p>
    </form>
  );
}
