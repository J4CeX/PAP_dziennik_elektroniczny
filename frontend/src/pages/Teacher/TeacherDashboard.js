import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/Student/Sidebar'; // Używamy tego samego Sidebar co student
import TeacherScheduleView from './TeacherScheduleView';
import TeacherStudentsView from './TeacherStudentsView';
import TeacherProfileView from './TeacherProfileView';

const TEACHER_TABS = [
  { id: 'schedule', label: 'Plan zajęć', component: TeacherScheduleView },
  { id: 'manage_students', label: 'Zarządzaj uczniami', component: TeacherStudentsView }, 
  { id: 'profile', label: 'Mój profil', component: TeacherProfileView },
];

const TeacherDashboard = () => {
  const { logout, user } = useAuth();
  const [activeTabId, setActiveTabId] = useState('schedule');

  const activeTab = TEACHER_TABS.find(tab => tab.id === activeTabId);
  const ActiveComponent = activeTab ? activeTab.component : null;

  return (
    <div style={styles.dashboardContainer}>
      {/* Dekoracyjne poświaty - spójne z resztą systemu */}
      <div style={styles.glowTop}></div>
      
      <Sidebar 
        activeTab={activeTabId} 
        onTabChange={setActiveTabId} 
        tabs={TEACHER_TABS} 
        onLogout={logout}
      />

      <div style={styles.mainWrapper}>
        <header style={styles.header}>
          <div style={styles.welcomeSection}>
            <span style={styles.roleTag}>PANEL DYDAKTYCZNY</span>
            <h1 style={styles.welcomeTitle}>
              Dzień dobry, <span style={styles.accentText}>{user?.email?.split('@')[0]}</span>
            </h1>
          </div>
          <button onClick={logout} style={styles.logoutBtn}>
            <span style={{ marginRight: '8px' }}>󰈆</span> Wyloguj się
          </button>
        </header>

        <main style={styles.contentArea}>
          <div style={styles.viewContainer}>
            {ActiveComponent ? (
              <div style={{ animation: 'fadeIn 0.5s ease' }}>
                <ActiveComponent />
              </div>
            ) : (
              <div style={styles.emptyInfo}>Wybierz moduł z menu bocznego, aby rozpocząć pracę.</div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

const styles = {
  dashboardContainer: {
    display: 'flex',
    minHeight: '100vh',
    backgroundColor: '#0a0a0c',
    color: '#fff',
    fontFamily: "'Inter', sans-serif",
    position: 'relative',
    overflow: 'hidden',
  },
  glowTop: {
    position: 'absolute',
    top: '-150px',
    right: '-50px',
    width: '500px',
    height: '500px',
    background: 'radial-gradient(circle, rgba(111, 66, 193, 0.06) 0%, rgba(0,0,0,0) 70%)',
    zIndex: 0,
  },
  mainWrapper: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    marginLeft: '240px', // Dopasowane do Twojego Sidebar
    zIndex: 1,
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '30px 50px',
    background: 'rgba(255, 255, 255, 0.01)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
  },
  welcomeSection: { display: 'flex', flexDirection: 'column', gap: '4px' },
  roleTag: {
    fontSize: '0.65rem',
    fontWeight: '800',
    color: '#a259ff',
    letterSpacing: '2px',
    textTransform: 'uppercase',
  },
  welcomeTitle: { margin: 0, fontSize: '1.4rem', fontWeight: '700', letterSpacing: '-0.5px' },
  accentText: { color: '#a259ff' },
  logoutBtn: {
    padding: '10px 20px',
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    color: 'rgba(255, 255, 255, 0.6)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '12px',
    cursor: 'pointer',
    fontSize: '0.85rem',
    fontWeight: '600',
    transition: 'all 0.3s ease',
  },
  contentArea: {
    flex: 1,
    padding: '40px 50px',
    overflowY: 'auto',
  },
  viewContainer: {
    maxWidth: '1300px',
    margin: '0 auto',
    width: '100%',
  },
  emptyInfo: {
    textAlign: 'center',
    padding: '100px',
    color: 'rgba(255, 255, 255, 0.2)',
    fontSize: '1.1rem'
  }
};

export default TeacherDashboard;