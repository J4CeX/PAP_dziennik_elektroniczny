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
  { id: 'grades', label: 'Oceny', component: StudentGradesView },
  { id: 'schedule', label: 'Plan Lekcji', component: ScheduleView },
  { id: 'attendance', label: 'Obecność', component: AttendanceView },
  { id: 'notes', label: 'Uwagi', component: NotesView },
  { id: 'calendar', label: 'Kalendarz', component: CalendarView },
  { id: 'info', label: 'Dane Studenta', component: StudentInfoView},
];

const StudentDashboard = () => {
  const [activeTabId, setActiveTabId] = useState('grades');
  const { logout } = useAuth();

  const getActiveComponent = () => {
    const activeTab = TABS.find(tab => tab.id === activeTabId);
    
    return activeTab ? activeTab.component : null;
  };
  
  const ActiveComponent = getActiveComponent(); 

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar 
        activeTab={activeTabId} 
        onTabChange={setActiveTabId} 
        tabs={TABS} 
        onLogout={logout}
      />
      <div style={{ flex: 1, padding: '20px', marginLeft: '200px' }}>
        <div style={styles.headerRow}>
          <h1>Panel Studenta</h1>
          <button onClick={logout} style={styles.logoutTopBtn}>Wyloguj się</button>
        </div>
        {
          ActiveComponent ? <ActiveComponent /> : <p>Wybierz zakładkę.</p>
        }
      </div>
    </div>
  );
};

const styles = {
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px'
  },
  logoutTopBtn: {
    padding: '8px 16px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold'
  }
};

export default StudentDashboard;