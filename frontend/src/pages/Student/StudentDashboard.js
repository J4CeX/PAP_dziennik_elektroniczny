import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/Student/Sidebar';

import StudentGradesView from './StudentGradesView';
import CalendarView from './CalendarView';
import NotesView from './NotesView';
import AttendanceView from './AttendanceView';
import ScheduleView from './ScheduleView';
import StudentInfoView from './StudentInfoView';

const TABS = [
  { id: 'grades', label: 'Moje Oceny', component: StudentGradesView },
  { id: 'schedule', label: 'Plan Zajęć', component: ScheduleView },
  { id: 'attendance', label: 'Frekwencja', component: AttendanceView },
  { id: 'notes', label: 'Uwagi i Pochwały', component: NotesView },
  { id: 'calendar', label: 'Terminarz', component: CalendarView },
  { id: 'info', label: 'Profil Ucznia', component: StudentInfoView},
];

const StudentDashboard = () => {
  const [activeTabId, setActiveTabId] = useState('grades');
  const { logout, user } = useAuth();

  const activeTab = TABS.find(tab => tab.id === activeTabId);
  const ActiveComponent = activeTab ? activeTab.component : null;

  return (
    <div style={styles.dashboardContainer}>
      <div style={styles.glowTop}></div>
      <div style={styles.glowBottom}></div>

      <Sidebar 
        activeTab={activeTabId} 
        onTabChange={setActiveTabId} 
        tabs={TABS} 
        onLogout={logout}
      />

      <div style={styles.mainWrapper}>
        <header style={styles.header}>
          <div style={styles.welcomeSection}>
            <span style={styles.userRole}>PANEL UCZNIA</span>
            <h1 style={styles.welcomeTitle}>
              Witaj, <span style={styles.accentText}>{user?.email?.split('@')[0]}</span>
            </h1>
          </div>
          <button onClick={logout} style={styles.logoutBtn}>
            <span style={{ marginRight: '8px' }}>󰈆</span> Wyloguj
          </button>
        </header>

        <main style={styles.contentArea}>
          <div style={styles.tabContentCard}>
            {ActiveComponent ? (
              <div style={{ animation: 'fadeIn 0.5s ease' }}>
                <ActiveComponent />
              </div>
            ) : (
              <div style={styles.emptyState}>Wybierz moduł z menu bocznego</div>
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
    top: '-200px',
    right: '-100px',
    width: '600px',
    height: '600px',
    background: 'radial-gradient(circle, rgba(111, 66, 193, 0.08) 0%, rgba(0,0,0,0) 70%)',
    zIndex: 0,
  },
  glowBottom: {
    position: 'absolute',
    bottom: '-150px',
    left: '250px',
    width: '500px',
    height: '500px',
    background: 'radial-gradient(circle, rgba(0, 255, 242, 0.03) 0%, rgba(0,0,0,0) 70%)',
    zIndex: 0,
  },
  mainWrapper: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    marginLeft: '240px',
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
  userRole: {
    fontSize: '0.7rem',
    fontWeight: '800',
    color: '#a259ff',
    letterSpacing: '2px',
    textTransform: 'uppercase',
  },
  welcomeTitle: { margin: 0, fontSize: '1.5rem', fontWeight: '700', letterSpacing: '-0.5px' },
  accentText: { color: '#a259ff' },
  logoutBtn: {
    padding: '12px 24px',
    backgroundColor: 'rgba(220, 53, 69, 0.05)',
    color: '#ff4d4d',
    border: '1px solid rgba(220, 53, 69, 0.2)',
    borderRadius: '12px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '600',
    transition: 'all 0.3s ease',
  },
  contentArea: {
    flex: 1,
    padding: '40px 50px',
    overflowY: 'auto',
  },
  tabContentCard: {
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%',
  },
  emptyState: {
    textAlign: 'center',
    color: 'rgba(255, 255, 255, 0.2)',
    marginTop: '100px',
    fontSize: '1.2rem',
  }
};

export default StudentDashboard;