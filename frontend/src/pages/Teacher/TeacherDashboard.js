import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/Student/Sidebar';
import TeacherScheduleView from './TeacherScheduleView';
import TeacherStudentsView from './TeacherStudentsView';
import TeacherProfileView from './TeacherProfileView';

// Definicja zakładek dostępnych dla nauczyciela
const TEACHER_TABS = [
  { id: 'schedule', label: 'Plan zajęć', component: TeacherScheduleView },
  { id: 'manage_students', label: 'Zarządzaj uczniami', component: TeacherStudentsView }, // <-- NOWOŚĆ
  { id: 'profile', label: 'Mój profil', component: TeacherProfileView },
  // Tutaj w przyszłości dodasz:
  // { id: 'classes', label: 'Moje klasy', component: TeacherClassesView },
];

const TeacherDashboard = () => {
  const { logout } = useAuth();
  // Stan aktywnej zakładki - domyślnie 'schedule'
  const [activeTabId, setActiveTabId] = useState('schedule');

  // Znajdujemy komponent do wyrenderowania na podstawie ID
  const activeTab = TEACHER_TABS.find(tab => tab.id === activeTabId);
  const ActiveComponent = activeTab ? activeTab.component : null;

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* 1. Sidebar Nauczyciela */}
      <Sidebar 
        activeTab={activeTabId} 
        onTabChange={setActiveTabId} 
        tabs={TEACHER_TABS} 
      />

      {/* 2. Główna treść */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Górny pasek z wylogowaniem */}
        <header style={styles.header}>
          <span style={styles.roleTag}>PANEL NAUCZYCIELA</span>
          <button onClick={logout} style={styles.logoutBtn}>Wyloguj się</button>
        </header>

        <main style={{ flex: 1, overflowY: 'auto' }}>
          {ActiveComponent ? <ActiveComponent /> : <p>Wybierz zakładkę z menu.</p>}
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
    color: '#007bff',
    fontSize: '0.9em',
    letterSpacing: '1px',
  },
  logoutBtn: {
    padding: '8px 15px',
    backgroundColor: '#dc3545',
    color: '#white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  }
};

export default TeacherDashboard;