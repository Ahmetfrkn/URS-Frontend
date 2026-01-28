import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createCourse } from '../api/courses';

export default function AddCourseForm() {
  const [formData, setFormData] = useState({ title: '', code: '', description: '' });
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createCourse,
    onSuccess: () => {
      alert('Kurs başarıyla oluşturuldu!');
      setFormData({ title: '', code: '', description: '' });
      queryClient.invalidateQueries(['courses']);
    }
  });

 // AddCourseForm.jsx içinde handleSubmit'i şöyle değiştir:
const handleSubmit = (e) => {
  e.preventDefault();
  
  const payload = { 
    ...formData, 
    instructor_id: localStorage.getItem('user_id') || 1 // 1 şimdilik yedek
  };

  console.log("Gönderilen Veri:", payload); // Bunu ekle ve konsola bak!
  mutation.mutate(payload);
};

  return (
    <div style={styles.formCard}>
      <h4 style={{ margin: '0 0 15px 0', color: '#333' }}>+ Yeni Kurs Oluştur</h4>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input 
          style={styles.input} 
          placeholder="Kurs Adı (örn: Modern React)" 
          value={formData.title}
          onChange={e => setFormData({...formData, title: e.target.value})}
          required 
        />
        <input 
          style={styles.input} 
          placeholder="Kurs Kodu (örn: CS101)" 
          value={formData.code}
          onChange={e => setFormData({...formData, code: e.target.value})}
          required 
        />
        <button type="submit" style={styles.addButton} disabled={mutation.isLoading}>
          {mutation.isLoading ? 'Ekleniyor...' : 'Kursu Tanımla'}
        </button>
      </form>
    </div>
  );
}

const styles = {
  formCard: {
    background: '#fff',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
    marginBottom: '25px',
    border: '1px solid #edf2f7'
  },
  form: { display: 'flex', gap: '10px', flexWrap: 'wrap' },
  input: {
    padding: '10px 15px',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
    flex: '1',
    minWidth: '200px',
    outline: 'none'
  },
  addButton: {
    padding: '10px 25px',
    borderRadius: '8px',
    border: 'none',
    background: '#4a90e2',
    color: 'white',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  }
};