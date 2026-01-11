import React, { useState, useEffect } from 'react';
import { testService } from '../../services/api'; 
import EventsGroup from '../../components/Student/EventsGroup';
import { useAuth } from '../../context/AuthContext';

const dateDiffInDays = (date1, date2) => {
    const ONE_DAY = 1000 * 60 * 60 * 24;
    const diffTime = date2.getTime() - date1.getTime();
    return Math.round(diffTime / ONE_DAY);
};

const groupEventsByTime = (events) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const sevenDaysLater = new Date(today);
    sevenDaysLater.setDate(today.getDate() + 7);

    const groups = {
        past: [],
        today: [],
        upcoming: [], 
        future: [], 
    };

    events.forEach(event => {
        const eventDate = new Date(event.date);
        eventDate.setHours(0, 0, 0, 0); 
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

    groups.past.sort((a, b) => new Date(b.date) - new Date(a.date));
    groups.upcoming.sort((a, b) => new Date(a.date) - new Date(b.date));
    groups.future.sort((a, b) => new Date(a.date) - new Date(b.date));

    return groups;
};

const CalendarView = () => {
  const { user } = useAuth(); 
  const [eventsData, setEventsData] = useState([]); 
  const [isLoading, setIsLoading] = useState(true); 
  const [error, setError] = useState(null); 
  
  useEffect(() => {
    if (user && user.groupId) {
      setIsLoading(true);
      testService.getByGroupId(user.groupId)
        .then(res => {
          const formattedEvents = res.data.map(test => ({
            id: test.id,
            title: test.name,
            date: test.testDate, 
            subject: test.subject?.lesson?.name || "Przedmiot",
            type: "Sprawdzian" 
          }));
          console.log(  "Pobrane wydarzenia (sprawdziany):", formattedEvents);
          setEventsData(formattedEvents);
        })
        .catch(err => {
          console.error("Błąd ładowania sprawdzianów:", err);
          setError("Nie udało się pobrać sprawdzianów z bazy.");
        })
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
      if (user?.role === 'student') {
        setError("Twoje konto nie jest przypisane do żadnej klasy.");
      }
    }
  }, [user]); 

  const groupedEvents = groupEventsByTime(eventsData);
  console.log("Zgrupowane wydarzenia:", groupedEvents);

  if (isLoading) return <div style={{ padding: '20px' }}><h2>Kalendarz</h2><p>Ładowanie wydarzeń z bazy...</p></div>;
  if (error) return <div style={{ padding: '20px', color: 'red' }}><h2>Błąd</h2><p>{error}</p></div>;
  
  return (
    <div style={{ padding: '20px' }}>
      <h1>Mój Kalendarz Sprawdzianów</h1>
      
      <EventsGroup title="DZIŚ" events={groupedEvents.today} />
      <EventsGroup title="Nadchodzące (7 dni)" events={groupedEvents.upcoming} />
      <EventsGroup title="Przyszłe (Dalszy Plan)" events={groupedEvents.future} />
      <EventsGroup title="Przeszłe Wydarzenia" events={groupedEvents.past} />
      
      {eventsData.length === 0 && (
        <p style={{ textAlign: 'center', marginTop: '40px', color: '#888' }}>
          Brak zaplanowanych sprawdzianów. Ciesz się wolnym czasem!
        </p>
      )}
    </div>
  );
};

export default CalendarView;