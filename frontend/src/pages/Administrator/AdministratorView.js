import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/Student/Sidebar';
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
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar activeTab={activeTabId} onTabChange={setActiveTabId} tabs={ADMIN_TABS} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', marginLeft: '200px' }}>
        <header style={styles.header}>
          <span style={styles.roleTag}>PANEL ADMINISTRATORA</span>
          <button onClick={logout} style={styles.logoutBtn}>Wyloguj się</button>
        </header>

        <main style={{ flex: 1, overflowY: 'auto'}}>
          <div style={{ padding: 20 }}>
            <h1>Panel Administratora</h1>
            {ActiveComponent ? <ActiveComponent /> : <p>Wybierz zakładkę z menu.</p>}
          </div>
        </main>
      </div>
    </div>
  );
};

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 20px',
    backgroundColor: '#fff',
    borderBottom: '1px solid #ddd',
  },
  roleTag: {
    fontWeight: 'bold',
    color: '#6f42c1',
    fontSize: '0.9em',
    letterSpacing: '1px',
  },
  logoutBtn: {
    padding: '8px 15px',
    backgroundColor: '#dc3545',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  }
};

export default AdministratorView;
