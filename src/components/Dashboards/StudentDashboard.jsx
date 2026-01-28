import React from 'react';
import Courses from '../Courses';
import Assignments from '../Assignments';

export default function StudentDashboard() {
  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: '#388e3c' }}>Öğrenci Paneli</h2>
      <section style={{ border: '1px solid #ccc', padding: '10px' }}>
        <h3>Mevcut Kurslar</h3>
        <Courses />
      </section>
      <section style={{ border: '1px solid #ccc', padding: '10px', marginTop: '20px' }}>
        <h3>Ödevlerim</h3>
        <Assignments course_id={1} />
      </section>
    </div>
  );
}