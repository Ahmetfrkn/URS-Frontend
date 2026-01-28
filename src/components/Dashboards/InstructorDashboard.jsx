import React from 'react';
import Courses from '../Courses';
import AddCourseForm from '../AddCourseForm';

export default function InstructorDashboard() {
  return (
    <div style={dashboardStyles.wrapper}>
      <header style={dashboardStyles.header}>
        <div>
          <h2 style={{ margin: 0, color: '#2d3748' }}>Eğitmen Kontrol Merkezi</h2>
          <p style={{ color: '#718096', margin: '5px 0 0 0' }}>Ders içeriklerini yönetin ve yeni müfredat oluşturun.</p>
        </div>
      </header>

      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <AddCourseForm />
        
        <section style={dashboardStyles.card}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ ...dashboardStyles.cardTitle, margin: 0 }}>Verdiğim Dersler</h3>
            <span style={{ fontSize: '0.85rem', color: '#4a90e2', cursor: 'pointer' }}>Tümünü Düzenle</span>
          </div>
          <Courses />
        </section>
      </div>
    </div>
  );
}