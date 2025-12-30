import React, { useState } from 'react';
import Sidebar from '../../components/Student/Sidebar';

// Importujemy wszystkie widoki
import GradesView from './GradesView';
import CalendarView from './CalendarView';
import NotesView from './NotesView';
import AttendanceView from './AttendanceView';
import ScheduleView from './ScheduleView';
import StudentInfoView from './StudentInfoView';

// Definicja wszystkich zakładek
const TABS = [
  { id: 'grades', label: 'Oceny', component: GradesView },
  { id: 'schedule', label: 'Plan Lekcji', component: ScheduleView },
  { id: 'attendance', label: 'Obecność', component: AttendanceView },
  { id: 'notes', label: 'Uwagi', component: NotesView },
  { id: 'calendar', label: 'Kalendarz', component: CalendarView },
  { id: 'info', label: 'Dane Studenta', component: StudentInfoView},
];

const StudentDashboard = () => {
  // 1. Definicja stanu: Domyślnie aktywną zakładką są Oceny
  const [activeTabId, setActiveTabId] = useState('grades');

  // Funkcja do pobierania komponentu na podstawie aktywnego ID
  const getActiveComponent = () => {
    // Znajdujemy aktywną zakładkę w tablicy TABS
    const activeTab = TABS.find(tab => tab.id === activeTabId);
    
    // Zwracamy komponent dla tej zakładki
    return activeTab ? activeTab.component : null;
  };
  
  const ActiveComponent = getActiveComponent(); // Przypisanie komponentu do zmiennej

  return (
    <div style={{ display: 'flex' }}>
      {/* 2. Nawigacja */}
      <Sidebar 
        activeTab={activeTabId} 
        onTabChange={setActiveTabId} // Użycie wbudowanej funkcji do zmiany stanu
        tabs={TABS} 
      />

      {/* 3. Główna zawartość */}
      <div style={{ flex: 1, padding: '20px' }}>
        <h1>Panel Studenta</h1>
        {
          // Warunkowe renderowanie aktywnego komponentu
          ActiveComponent ? <ActiveComponent /> : <p>Wybierz zakładkę.</p>
        }
      </div>
    </div>
  );
};

export default StudentDashboard;