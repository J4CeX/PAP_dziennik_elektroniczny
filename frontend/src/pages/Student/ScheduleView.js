import React, { useState, useEffect } from 'react';
import { fetchStudentSchedule } from '../../services/mockScheduleApi';
import WeeklyScheduleTable from '../../components/Student/WeeklyScheduleTable';
import { useAuth } from '../../context/AuthContext'


const ScheduleView = () => {
  const { user } = useAuth(); // Pobieramy cały obiekt użytkownika
  const studentId = user?.id;  // Wyciągamy samo ID
  const [scheduleData, setScheduleData] = useState([]); 
  const [isLoading, setIsLoading] = useState(true); 
  const [error, setError] = useState(null); 

  useEffect(() => {
    setIsLoading(true);
    setError(null);

    fetchStudentSchedule(studentId)
      .then(data => {
        // W przeciwieństwie do GradesView, API zwraca tu tablicę, a nie obiekt.
        setScheduleData(data);
      })
      .catch(err => {
        console.error("Błąd ładowania planu:", err);
        setError("Wystąpił błąd podczas ładowania planu lekcji.");
        setScheduleData([]);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [studentId]); 

  // --- Logika Warunkowego Renderowania ---

  if (isLoading) {
    return (
      <div style={{ padding: '20px' }}>
        <h2>📅 Plan Lekcji</h2>
        <p>Ładowanie planu tygodniowego...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '20px', color: 'red' }}>
        <h2>Błąd</h2>
        <p>Nie udało się załadować planu: {error}</p>
      </div>
    );
  }

  if (scheduleData.length === 0) {
    return (
      <div style={{ padding: '20px' }}>
        <h2>📅 Plan Lekcji</h2>
        <p>Brak przypisanego planu lekcji dla tego studenta.</p>
      </div>
    );
  }
  
  // Jeśli dane są załadowane
  return (
    <div style={{ padding: '20px' }}>
      <h1>Tygodniowy Plan Lekcji</h1>
      
      {/* Przekazanie załadowanej tablicy danych do komponentu prezentacyjnego */}
      <WeeklyScheduleTable schedule={scheduleData} />
    </div>
  );
};

export default ScheduleView;