import React from 'react';
import AuditLogs from '../AuditLogs';
import Courses from '../Courses';
import AddCourseForm from '../AddCourseForm';

export default function AdminDashboard() {
  return (
    <div style={dashboardStyles.wrapper}>
      <header style={dashboardStyles.header}>
        <div>
          <h2 style={{ margin: 0, color: '#2d3748' }}>Sistem Yönetim Paneli</h2>
          <p style={{ color: '#718096', margin: '5px 0 0 0' }}>Üniversite kaynaklarını ve günlükleri buradan yönetebilirsiniz.</p>
        </div>
        <div style={dashboardStyles.badge}>Admin Yetkisi</div>
      </header>

      <div style={dashboardStyles.grid}>
        {/* Sol Kolon: Kurs Yönetimi */}
        <div style={dashboardStyles.mainCol}>
          <AddCourseForm />
          <section style={dashboardStyles.card}>
            <h3 style={dashboardStyles.cardTitle}>Aktif Kurslar</h3>
            <Courses />
          </section>
        </div>

        {/* Sağ Kolon: Sistem Günlükleri */}
        <div style={dashboardStyles.sideCol}>
          <section style={{ ...dashboardStyles.card, borderTop: '4px solid #f56565' }}>
            <h3 style={dashboardStyles.cardTitle}>Sistem Günlükleri (Audit)</h3>
            <div style={dashboardStyles.logContainer}>
              <AuditLogs />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

const dashboardStyles = {
  wrapper: {
    backgroundColor: '#f7fafc',
    minHeight: '100vh',
    padding: '40px 20px'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
    maxWidth: '1200px',
    margin: '0 auto 30px auto'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '25px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  card: {
    background: '#fff',
    borderRadius: '12px',
    padding: '25px',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)',
    border: '1px solid #edf2f7'
  },
  cardTitle: {
    fontSize: '1.1rem',
    color: '#4a5568',
    marginBottom: '20px',
    borderBottom: '2px solid #f7fafc',
    paddingBottom: '10px'
  },
  badge: {
    background: '#fed7d7',
    color: '#c53030',
    padding: '5px 15px',
    borderRadius: '20px',
    fontSize: '0.8rem',
    fontWeight: 'bold'
  },
  logContainer: {
    maxHeight: '500px',
    overflowY: 'auto',
    fontSize: '0.9rem'
  }
};