import api from './api';
import axios from 'axios';

const BASE_URL = 'http://127.0.0.1:8000';

export const registerUser = async (data) => {
  // CSRF çerezini alırken tam adresi ve gerekli header'ı ekliyoruz
  await axios.get(`${BASE_URL}/sanctum/csrf-cookie`, { 
    withCredentials: true,
    headers: { 'Accept': 'application/json' }
  });

  // Kayıt isteği
  const res = await api.post('/register', data);
  return res.data;
};

export const loginUser = async (data) => {
  // CSRF çerezini alırken
  await axios.get(`${BASE_URL}/sanctum/csrf-cookie`, { 
    withCredentials: true,
    headers: { 'Accept': 'application/json' }
  });

  // Giriş isteği
  const res = await api.post('/login', data);
  return res.data;
};