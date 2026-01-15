import React, { useState, useEffect } from 'react';
import { testService } from '../../services/api'; 
import EventsGroup from '../../components/Student/EventsGroup';
import { useAuth } from '../../context/AuthContext';

const CalendarView = ({ overrideGroupId }) => {
  const { user } = useAuth(); 
  const [eventsData, setEventsData] = useState([]); 
  const [isLoading, setIsLoading] = useState(true); 
  const [error, setError] = useState(null); 
  
  const groupEventsByTime = (events) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const groups = { past: [], today: [], upcoming: [], future: [] };

    events.forEach(event => {
      const eventDate = new Date(event.date);
      eventDate.setHours(0, 0, 0, 0); 
      const diff = Math.round((eventDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

      if (diff < 0) groups.past.push(event);
      else if (diff === 0) groups.today.push(event);
      else if (diff > 0 && diff <= 7) groups.upcoming.push(event);
      else groups.future.push(event);
    });
    return groups;
  };

  useEffect(() => {
    const effectiveGroupId = overrideGroupId || user?.groupId;

    if (effectiveGroupId) {
      setIsLoading(true);
      testService.getByGroupId(effectiveGroupId)
        .then(res => {
          const formatted = res.data.map(test => ({
            id: test.id,
            title: test.name,
            date: test.testDate, 
            subject: test.lesson?.name || "Przedmiot",
            type: "Sprawdzian" 
          }));
          setEventsData(formatted);
          setError(null);
        })
        .catch(() => setError("Błąd synchronizacji terminów."))
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, [user?.groupId, overrideGroupId]); 

  const grouped = groupEventsByTime(eventsData);

  if (isLoading) return <div style={styles.loader}>Skanowanie terminarza...</div>;
  if (error) return <div style={styles.error}>{error}</div>;

  return (
    <div style={styles.container}>
      <div style={styles.statsHeader}>
        <div style={styles.statBox}>
          <span style={styles.statLabel}>Najbliższe terminy</span>
          <span style={styles.statValue}>{grouped.today.length + grouped.upcoming.length}</span>
        </div>
        <div style={styles.statBox}>
          <span style={styles.statLabel}>Suma w semestrze</span>
          <span style={styles.statValue}>{eventsData.length}</span>
        </div>
      </div>

      <div style={styles.eventsList}>
        <EventsGroup title="Dzisiaj" events={grouped.today} highlight />
        <EventsGroup title="Najbliższy tydzień" events={grouped.upcoming} />
        <EventsGroup title="Dalsze plany" events={grouped.future} />
        <EventsGroup title="Zarchiwizowane" events={grouped.past} />
        
        {eventsData.length === 0 && (
          <div style={styles.emptyInfo}>Brak zaplanowanych wydarzeń w kalendarzu.</div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: { animation: 'fadeIn 0.5s ease', maxWidth: '1200px' },
  loader: { padding: '100px', textAlign: 'center', color: 'rgba(255,255,255,0.2)', letterSpacing: '2px', fontSize: '0.9rem' },
  error: { color: '#ff4d4f', padding: '20px', textAlign: 'center', background: 'rgba(255,77,79,0.05)', borderRadius: '12px' },
  statsHeader: { display: 'flex', gap: '20px', marginBottom: '40px' },
  statBox: { 
    flex: 1,
    background: 'rgba(255, 255, 255, 0.02)',
    borderRadius: '16px',
    padding: '20px 24px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  statLabel: { fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '1.2px', fontWeight: '700' },
  statValue: { fontSize: '2.2rem', fontWeight: '700', color: '#fff' },
  eventsList: { display: 'flex', flexDirection: 'column', gap: '32px' },
  emptyInfo: { 
    padding: '40px', 
    textAlign: 'center', 
    color: 'rgba(255,255,255,0.2)', 
    background: 'rgba(255,255,255,0.01)', 
    borderRadius: '16px', 
    border: '1px solid rgba(255,255,255,0.03)',
    fontSize: '0.9rem'
  }
};

export default CalendarView;