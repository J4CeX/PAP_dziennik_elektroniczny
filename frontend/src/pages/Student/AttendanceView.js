import React, { useState, useEffect } from 'react';
import { fetchStudentAttendance } from '../../services/mockAttendanceApi';
import AttendanceStats from '../../components/Student/AttendanceStats';
import AttendanceHistory from '../../components/Student/AttendanceHistory';
import { useAuth } from '../../context/AuthContext'

const AttendanceView = () => {
  const { user } = useAuth(); // Pobieramy cały obiekt użytkownika
  const studentId = user?.id;  // Wyciągamy samo ID
  // Stan przechowuje cały obiekt danych z API
  const [attendanceData, setAttendanceData] = useState(null); 
  const [isLoading, setIsLoading] = useState(true); 
  const [error, setError] = useState(null); 

  useEffect(() => {
    setIsLoading(true);
    setError(null);

    fetchStudentAttendance(studentId)
      .then(data => {
        if (data.stats && data.history) {
            setAttendanceData(data);
        } else {
             // Jeśli dane są puste, ustawiamy pusty obiekt
             setAttendanceData({ stats: { totalClasses: 0, presences: 0, absences: 0, lateArrivals: 0, excusedAbsences: 0 }, history: [] });
        }
      })
      .catch(err => {
        console.error("Błąd ładowania obecności:", err);
        setError("Wystąpił błąd podczas ładowania danych obecności.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [studentId]); 

  // --- Logika Warunkowego Renderowania ---

  if (isLoading) {
    return (
      <div style={{ padding: '20px' }}>
        <h2>Obecność</h2>
        <p>Ładowanie danych obecności...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '20px', color: 'red' }}>
        <h2>Błąd</h2>
        <p>Nie udało się załadować danych: {error}</p>
      </div>
    );
  }
  
  // Jeśli dane są załadowane i poprawne
  if (!attendanceData || attendanceData.stats.totalClasses === 0) {
      return (
        <div style={{ padding: '20px' }}>
            <h2>Obecność</h2>
            <p>Brak danych o odbytych lekcjach.</p>
        </div>
      );
  }
  
  return (
    <div style={{ padding: '20px' }}>
      <h1>Obecność Studenta</h1>
      
      {/* 1. Statystyki: Wyświetlanie sum i procentów */}
      <AttendanceStats stats={attendanceData.stats} />
      
      {/* 2. Historia: Wyświetlanie szczegółowej listy zdarzeń */}
      <AttendanceHistory history={attendanceData.history} />
    </div>
  );
};

export default AttendanceView;