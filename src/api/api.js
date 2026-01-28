import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  // Eğer sadece Token (Bearer) kullanıyorsan withCredentials'ı kapatabilirsin
  // withCredentials: true, 
  headers: {
    'X-Requested-With': 'XMLHttpRequest',
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  }
});

// İSTEK ARACISI (INTERCEPTOR)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    // Token'ı her zaman güncel haliyle header'a ekle
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;