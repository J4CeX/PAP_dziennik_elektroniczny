import React, { useState } from 'react';
import ScheduleGrid from '../../components/Student/ScheduleGrid';

const TeacherScheduleView = () => {
  // weekOffset: 0 to obecny tydzień, -1 to poprzedni, 1 to następny
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedLesson, setSelectedLesson] = useState(null);

  // Funkcja pomocnicza do obliczania dat poniedziałku i piątku dla danego offsetu
  const getWeekRange = (offset) => {
    // 1. Tworzymy punkt odniesienia (dzisiaj)
    const now = new Date();
    
    // 2. Znajdujemy poniedziałek bieżącego tygodnia
    const dayOfWeek = now.getDay(); // 0 (Nd) do 6 (Sb)
    const diffToMonday = (dayOfWeek === 0 ? -6 : 1 - dayOfWeek);
    
    // 3. Obliczamy datę poniedziałku dla wybranego offsetu
    const monday = new Date(now);
    monday.setDate(now.getDate() + diffToMonday + (offset * 7));
    
    // 4. Obliczamy datę piątku (zawsze 4 dni po poniedziałku)
    // Tworzymy nową kopię obiektu, żeby nie modyfikować poniedziałku!
    const friday = new Date(monday);
    friday.setDate(monday.getDate() + 4);

    const formatDate = (date) => {
      return `${date.getDate()}.${date.getMonth() + 1}`;
    };

    return `${formatDate(monday)} - ${formatDate(friday)}`;
  };

  const handleLessonClick = (day, hour) => {
    setSelectedLesson({ day, hour });
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ textAlign: 'center' }}>Plan zajęć</h1>
      
      <div style={styles.weekPicker}>
        {/* Przycisk wstecz */}
        <button 
          onClick={() => setWeekOffset(prev => prev - 1)} 
          style={styles.arrowBtn}
        >
          &lt;
        </button>
        
        <span style={styles.weekLabel}>
          Tydzień {getWeekRange(weekOffset)}
        </span>
        
        {/* Przycisk dalej */}
        <button 
          onClick={() => setWeekOffset(prev => prev + 1)} 
          style={styles.arrowBtn}
        >
          &gt;
        </button>
      </div>

      {/* Przycisk powrotu do dzisiaj (opcjonalnie, ale bardzo wygodne) */}
      {weekOffset !== 0 && (
        <div style={{ textAlign: 'center', marginBottom: '10px' }}>
          <button onClick={() => setWeekOffset(0)} style={styles.todayBtn}>Wróć do dzisiaj</button>
        </div>
      )}

      <ScheduleGrid onLessonClick={handleLessonClick} />

      {selectedLesson && (
        <div style={styles.detailsPanel}>
          <h3>Szczegóły zajęć: {selectedLesson.day} {selectedLesson.hour}</h3>
          <p>Widok dla tygodnia z offsetem: {weekOffset}</p>
          <button onClick={() => setSelectedLesson(null)}>Zamknij panel</button>
        </div>
      )}
    </div>
  );
};

const styles = {
  weekPicker: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '20px',
    marginBottom: '20px',
    fontSize: '1.4em'
  },
  arrowBtn: {
    background: '#eee',
    border: '1px solid #ccc',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'background 0.2s'
  },
  weekLabel: {
    fontWeight: 'bold',
    minWidth: '200px',
    textAlign: 'center'
  },
  todayBtn: {
    padding: '5px 10px',
    cursor: 'pointer',
    backgroundColor: '#fff',
    border: '1px solid #007bff',
    color: '#007bff',
    borderRadius: '4px'
  },
  detailsPanel: {
    marginTop: '30px',
    padding: '20px',
    backgroundColor: '#f8f9fa',
    border: '1px solid #dee2e6',
    borderRadius: '8px'
  }
};

export default TeacherScheduleView;