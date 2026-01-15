import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/Student/Sidebar'; // Pamiętaj o odświeżeniu stylu Sidebar!
import StudentsPanel from './StudentsPanel';
import TeachersPanel from './TeachersPanel';
import LessonsPanel from './LessonsPanel';
import AdminProfileView from './AdminProfileView';
import ParentsPanel from './ParentsPanel';

const ADMIN_TABS = [
  { id: 'overview', label: 'Mój Profil', component: AdminProfileView },
  { id: 'students', label: 'Uczniowie', component: StudentsPanel },
  { id: 'teachers', label: 'Nauczyciele', component: TeachersPanel },
  { id: 'parents', label: 'Rodzice', component: ParentsPanel },
  { id: 'lessons', label: 'Lekcje', component: LessonsPanel },
];

const AdministratorView = () => {
  const { logout } = useAuth();
  const [activeTabId, setActiveTabId] = useState('overview');

  const activeTab = ADMIN_TABS.find(tab => tab.id === activeTabId);
  const ActiveComponent = activeTab ? activeTab.component : null;

  return (
    <div style={styles.dashboardWrapper}>
      {/* Elementy dekoracyjne tła (Gradient Blobs) */}
      <div style={styles.blobTop}></div>
      <div style={styles.blobBottom}></div>

      {/* Sidebar - musisz w nim ustawić przezroczyste tło */}
      <Sidebar 
        activeTab={activeTabId} 
        onTabChange={setActiveTabId} 
        tabs={ADMIN_TABS} 
        darkTheme={true} // Przekaż prop do sidebaru, by wiedział że ma być ciemny
      />

      <div style={styles.mainContent}>
        <header style={styles.header}>
          <div style={styles.headerTitleGroup}>
            <span style={styles.roleTag}>SYSTEM ZARZĄDZANIA</span>
            <h2 style={styles.mainTitle}>Panel Administratora</h2>
          </div>
          <button onClick={logout} style={styles.logoutBtn}>
            <span style={{ marginRight: '8px' }}>󰈆</span> Wyloguj sesję
          </button>
        </header>

        <main style={styles.scrollArea}>
          <div style={styles.contentContainer}>
            {ActiveComponent ? (
              <div style={styles.glassContainer}>
                <ActiveComponent />
              </div>
            ) : (
              <p style={styles.emptyState}>Wybierz moduł z menu bocznego.</p>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

const styles = {
  dashboardWrapper: {
    display: 'flex',
    minHeight: '100vh',
    backgroundColor: '#0a0a0c', // Głęboka czerń
    color: '#fff',
    fontFamily: "'Inter', sans-serif",
    position: 'relative',
    overflow: 'hidden',
  },
  blobTop: {
    position: 'absolute',
    top: '-150px',
    right: '-100px',
    width: '500px',
    height: '500px',
    background: 'radial-gradient(circle, rgba(111, 66, 193, 0.1) 0%, rgba(0,0,0,0) 70%)',
    zIndex: 0,
  },
  blobBottom: {
    position: 'absolute',
    bottom: '-100px',
    left: '250px',
    width: '400px',
    height: '400px',
    background: 'radial-gradient(circle, rgba(162, 89, 255, 0.05) 0%, rgba(0,0,0,0) 70%)',
    zIndex: 0,
  },
  mainContent: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    marginLeft: '200px', // Dopasuj do szerokości Sidebar
    zIndex: 1,
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 40px',
    background: 'rgba(255, 255, 255, 0.02)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
  },
  headerTitleGroup: { display: 'flex', flexDirection: 'column' },
  roleTag: {
    fontSize: '0.7rem',
    fontWeight: '800',
    color: '#6f42c1',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    marginBottom: '4px',
  },
  mainTitle: { margin: 0, fontSize: '1.25rem', fontWeight: '600' },
  logoutBtn: {
    padding: '10px 20px',
    backgroundColor: 'rgba(220, 53, 69, 0.1)',
    color: '#ff4d4d',
    border: '1px solid rgba(220, 53, 69, 0.2)',
    borderRadius: '12px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    outline: 'none',
  },
  scrollArea: {
    flex: 1,
    overflowY: 'auto',
    padding: '30px 40px',
    backgroundColor: '#0a0a0c'
  },
  contentContainer: {
    maxWidth: '1400px',
    margin: '0 auto',
    width: '100%',
  },
  glassContainer: {
    background: 'rgba(255, 255, 255, 0.03)',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    padding: '30px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
    minHeight: '70vh',
  },
  emptyState: {
    textAlign: 'center',
    color: 'rgba(255, 255, 255, 0.3)',
    marginTop: '100px',
    fontSize: '1.1rem',
  },
  
};

export default AdministratorView;