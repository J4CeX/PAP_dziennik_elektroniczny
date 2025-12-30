import React, { useState, useEffect } from 'react';
import ScheduleGrid from '../../components/Teacher/ScheduleGrid';
import { fetchTeacherSchedule } from '../../services/mockTeacherScheduleApi';
import { useAuth } from '../../context/AuthContext';
import LessonJournalPanel from '../../components/Teacher/LessonJournalPanel';

const TeacherScheduleView = () => {
  const { user } = useAuth();
  
  // Stan przechowujący lekcje pobrane z API
  const [lessons, setLessons] = useState([]);
  // Stan przesunięcia tygodnia (0 = bieżący)
  const [weekOffset, setWeekOffset] = useState(0);
  // Stan wybranej komórki/lekcji do wyświetlenia panelu pod spodem
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [topics, setTopics] = useState({});

  // Pobieranie danych z API po zamontowaniu komponentu lub zmianie użytkownika
  useEffect(() => {
    setIsLoading(true);
    fetchTeacherSchedule(user.id)
      .then(data => {
        setLessons(data);
      })
      .catch(err => console.error("Błąd pobierania planu:", err))
      .finally(() => setIsLoading(false));
  }, [user.id]);

  // Funkcja obliczająca zakres dat dla nagłówka (Poniedziałek - Piątek)
  const getWeekRange = (offset) => {
    const now = new Date();
    const dayOfWeek = now.getDay();
    const diffToMonday = (dayOfWeek === 0 ? -6 : 1 - dayOfWeek);
    
    const monday = new Date(now);
    monday.setDate(now.getDate() + diffToMonday + (offset * 7));
    
    const friday = new Date(monday);
    friday.setDate(monday.getDate() + 4);

    const formatDate = (date) => `${date.getDate()}.${date.getMonth() + 1}`;

    return `${formatDate(monday)} - ${formatDate(friday)}`;
  };

  // Obsługa kliknięcia w komórkę siatki
  const handleLessonClick = (day, hour, lesson) => {
    if (lesson) {
      // Jeśli w komórce są zajęcia, zapisujemy ich dane
      setSelectedLesson({ ...lesson, day, hour, isEmpty: false });
    } else {
      // Jeśli komórka jest pusta
      setSelectedLesson({ day, hour, isEmpty: true });
    }
  };

  if (isLoading) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Ładowanie planu zajęć...</div>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Plan zajęć</h1>
      
      {/* Nawigacja tygodniami */}
      <div style={styles.weekPicker}>
        <button 
          onClick={() => setWeekOffset(prev => prev - 1)} 
          style={styles.arrowBtn}
          title="Poprzedni tydzień"
        >
          &lt;
        </button>
        
        <span style={styles.weekLabel}>
          Tydzień {getWeekRange(weekOffset)}
        </span>
        
        <button 
          onClick={() => setWeekOffset(prev => prev + 1)} 
          style={styles.arrowBtn}
          title="Następny tydzień"
        >
          &gt;
        </button>
      </div>

      {/* Przycisk resetu do bieżącego tygodnia */}
      {weekOffset !== 0 && (
        <div style={{ textAlign: 'center', marginBottom: '15px' }}>
          <button onClick={() => setWeekOffset(0)} style={styles.todayBtn}>
            Wróć do dzisiaj
          </button>
        </div>
      )}

      {/* Główna siatka planu */}
      <ScheduleGrid 
        lessons={lessons} 
        onLessonClick={handleLessonClick} 
      />

      {/* Panel dolny: Szczegóły wybranej lekcji */}
    {selectedLesson && (
      <div style={styles.detailsPanel}>
        <div style={styles.detailsHeader}>
          <h3 style={{ margin: 0 }}>
            Dziennik zajęć: {selectedLesson.day}, godz. {selectedLesson.hour}
          </h3>
          <button onClick={() => setSelectedLesson(null)} style={styles.closeBtn}>&times;</button>
        </div>
        
        <div style={styles.detailsBody}>
          {selectedLesson.isEmpty ? (
            <p style={{ color: '#666', fontStyle: 'italic' }}>Brak zajęć.</p>
          ) : (
            <LessonJournalPanel 
              classId={1} 
              lessonId={selectedLesson.id}
              subjectName={selectedLesson.subjectName}
              // KLUCZOWE: Przekazujemy aktualnie zapisany temat z mapy tematów
              initialTopic={topics[selectedLesson.id]} 
              onSaveSuccess={(newTopic, id) => {
                setTopics(prev => ({ ...prev, [id]: newTopic }));
                // Nie zamykamy panelu automatycznie, by nauczyciel widział zmiany
              }} 
            />
          )}
        </div>
      </div>
    )}
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  title: {
    textAlign: 'center',
    marginBottom: '30px',
    color: '#333'
  },
  weekPicker: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '25px',
    marginBottom: '20px',
  },
  weekLabel: {
    fontSize: '1.4em',
    fontWeight: 'bold',
    minWidth: '220px',
    textAlign: 'center'
  },
  arrowBtn: {
    background: '#f8f9fa',
    border: '1px solid #ccc',
    borderRadius: '50%',
    width: '45px',
    height: '45px',
    fontSize: '1.2em',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    transition: 'all 0.2s',
    outline: 'none'
  },
  todayBtn: {
    padding: '6px 15px',
    backgroundColor: '#fff',
    border: '1px solid #007bff',
    color: '#007bff',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '0.9em'
  },
  detailsPanel: {
    marginTop: '30px',
    backgroundColor: '#fff',
    border: '1px solid #ddd',
    borderRadius: '10px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    overflow: 'hidden',
    animation: 'slideUp 0.3s ease-out'
  },
  detailsHeader: {
    padding: '15px 20px',
    backgroundColor: '#f8f9fa',
    borderBottom: '1px solid #eee',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  detailsBody: {
    padding: '20px'
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    fontSize: '24px',
    cursor: 'pointer',
    color: '#888'
  },
  placeholderAction: {
    marginTop: '15px',
    padding: '10px',
    backgroundColor: '#e7f3ff',
    borderRadius: '6px',
    color: '#0056b3',
    border: '1px dashed #007bff'
  }
};

export default TeacherScheduleView;