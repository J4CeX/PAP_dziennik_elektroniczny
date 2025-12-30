import React, { useState, useEffect } from 'react';
import { fetchStudentEvents } from '../../services/mockCalendarApi';
import EventsGroup from '../../components/Student/EventsGroup';
import { useAuth } from '../../context/AuthContext'

// --- FUNKCJE POMOCNICZE DO OBLICZEŃ CZASOWYCH ---

// Wymaga, aby daty były w formacie 'YYYY-MM-DD'
const dateDiffInDays = (date1, date2) => {
    const ONE_DAY = 1000 * 60 * 60 * 24;
    const diffTime = date2.getTime() - date1.getTime();
    return Math.round(diffTime / ONE_DAY);
};

// Funkcja, która sortuje i grupuje wszystkie zdarzenia
const groupEventsByTime = (events) => {
    // Ustawiamy dzisiejszą datę na początek dnia, aby uniknąć problemów z czasem
    const today = new Date();
    // const today = new Date(); // W prawdziwej aplikacji użyjemy aktualnej daty
    today.setHours(0, 0, 0, 0);

    // Data "za 7 dni" (wyłącznie)
    const sevenDaysLater = new Date(today);
    sevenDaysLater.setDate(today.getDate() + 7);

    const groups = {
        past: [],
        today: [],
        upcoming: [], // Najbliższe 7 dni
        future: [], // Późniejsze
    };

    events.forEach(event => {
        const eventDate = new Date(event.date);
        eventDate.setHours(0, 0, 0, 0); // Reset godzin, by porównywać tylko dni
        const diffDays = dateDiffInDays(today, eventDate);

        if (diffDays < 0) {
            groups.past.push(event);
        } else if (diffDays === 0) {
            groups.today.push(event);
        } else if (diffDays > 0 && eventDate < sevenDaysLater) {
            groups.upcoming.push(event);
        } else {
            groups.future.push(event);
        }
    });

    // Sortowanie (Przeszłe: od najnowszego, Przyszłe: od najbliższego)
    groups.past.sort((a, b) => new Date(b.date) - new Date(a.date));
    groups.upcoming.sort((a, b) => new Date(a.date) - new Date(b.date));
    groups.future.sort((a, b) => new Date(a.date) - new Date(b.date));

    return groups;
};

// --- GŁÓWNY KOMPONENT WIDOKU ---

const CalendarView = () => {
  const { user } = useAuth(); // Pobieramy cały obiekt użytkownika
  const studentId = user?.id;  // Wyciągamy samo ID
  const [eventsData, setEventsData] = useState([]); 
  const [isLoading, setIsLoading] = useState(true); 
  const [error, setError] = useState(null); 
  
  // Dane są przetwarzane po załadowaniu
  const groupedEvents = groupEventsByTime(eventsData);

  useEffect(() => {
    setIsLoading(true);
    setError(null);

    fetchStudentEvents(studentId)
      .then(data => {
        setEventsData(data);
      })
      .catch(err => {
        console.error("Błąd ładowania kalendarza:", err);
        setError("Wystąpił błąd podczas ładowania wydarzeń.");
        setEventsData([]);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [studentId]); 

  // --- Logika Warunkowego Renderowania ---

  if (isLoading) {
    return (<div style={{ padding: '20px' }}><h2>Kalendarz</h2><p>Ładowanie wydarzeń...</p></div>);
  }
  if (error) {
    return (<div style={{ padding: '20px', color: 'red' }}><h2>Błąd</h2><p>Nie udało się załadować wydarzeń: {error}</p></div>);
  }
  
  return (
    <div style={{ padding: '20px' }}>
      <h1>Zapowiedziane Wydarzenia</h1>
      <p>Poniżej lista sprawdzianów, kartkówek i egzaminów pogrupowana chronologicznie.</p>
      
      {/* 1. Dzisiejsze */}
      <EventsGroup 
        title="DZIŚ" 
        events={groupedEvents.today} 
      />
      
      {/* 2. Nadchodzące (7 dni) */}
      <EventsGroup 
        title="Nadchodzące (7 dni)" 
        events={groupedEvents.upcoming} 
      />
      
      {/* 3. Przyszłe (Pozostałe) */}
      <EventsGroup 
        title="Przyszłe (Dalszy Plan)" 
        events={groupedEvents.future} 
      />
      
      {/* 4. Przeszłe (Dla wglądu) */}
      <EventsGroup 
        title="Przeszłe Wydarzenia" 
        events={groupedEvents.past} 
      />
    </div>
  );
};

export default CalendarView;