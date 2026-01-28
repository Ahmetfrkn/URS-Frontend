import api from './api';

export const getAuditLogs = async () => {
  const token = localStorage.getItem('token');
  const response = await api.get('/audit-logs', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return response.data;
};