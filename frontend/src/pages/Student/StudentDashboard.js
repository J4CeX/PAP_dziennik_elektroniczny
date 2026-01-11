import React, { useState } from 'react';
import Sidebar from '../../components/Student/Sidebar';

import GradesView from './GradesView';
import CalendarView from './CalendarView';
import NotesView from './NotesView';
import AttendanceView from './AttendanceView';
import ScheduleView from './ScheduleView';
import StudentInfoView from './StudentInfoView';

const TABS = [
  { id: 'grades', label: 'Oceny', component: GradesView },
  { id: 'schedule', label: 'Plan Lekcji', component: ScheduleView },
  { id: 'attendance', label: 'Obecność', component: AttendanceView },
  { id: 'notes', label: 'Uwagi', component: NotesView },
  { id: 'calendar', label: 'Kalendarz', component: CalendarView },
  { id: 'info', label: 'Dane Studenta', component: StudentInfoView},
];

const StudentDashboard = () => {
  const [activeTabId, setActiveTabId] = useState('grades');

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
      />
      <div style={{ flex: 1, padding: '20px', marginLeft: '200px' }}>
        <h1>Panel Studenta</h1>
        {
          ActiveComponent ? <ActiveComponent /> : <p>Wybierz zakładkę.</p>
        }
      </div>
    </div>
  );
};

export default StudentDashboard;