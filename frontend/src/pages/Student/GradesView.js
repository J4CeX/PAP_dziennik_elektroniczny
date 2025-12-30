import React, { useState, useEffect } from 'react';
import { fetchStudentGrades } from '../../services/mockGradesApi';
import AllSubjectsGrades from './AllSubjectsGrades';
import { useAuth } from '../../context/AuthContext';

// Stałe ID studenta, na razie 'zaszyte' w komponencie (tymczasowo)
// const CURRENT_STUDENT_ID = 1; 

const GradesView = () => {
  const { user } = useAuth(); // Pobieramy cały obiekt użytkownika
  const studentId = user?.id;  // Wyciągamy samo ID
  // 1. Stan do przechowywania załadowanych danych
  const [gradesData, setGradesData] = useState(null); 
  // 2. Stan do śledzenia statusu ładowania (aby pokazać spinner)
  const [isLoading, setIsLoading] = useState(true); 
  // 3. Stan do śledzenia błędów
  const [error, setError] = useState(null); 

  // Używamy haka useEffect, aby pobrać dane po załadowaniu komponentu
  useEffect(() => {
    // Ustawienie stanu ładowania na true przed rozpoczęciem
    setIsLoading(true);
    setError(null);

    // Wywołanie asynchronicznej funkcji pobierania danych
    fetchStudentGrades(studentId)
      .then(data => {
        // Jeśli mock API zwróci błąd, ustawiamy stan błędu
        if (data.error) {
          setError(data.error);
          setGradesData(null);
        } else {
          // Jeśli sukces, ustawiamy dane
          setGradesData(data);
        }
      })
      .catch(err => {
        // Obsługa błędów sieciowych lub nieoczekiwanych
        setError("Wystąpił błąd podczas ładowania danych.");
        setGradesData(null);
      })
      .finally(() => {
        // Zawsze ustawiamy stan ładowania na false, niezależnie od wyniku
        setIsLoading(false);
      });
  }, [studentId]); 

  // --- Logika Warunkowego Renderowania ---

  if (isLoading) {
    return (
      <div style={{ padding: '20px' }}>
        <h2>Oceny</h2>
        <p>Ładowanie danych ocen... Proszę czekać.</p>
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

  // Jeśli dane są załadowane i nie ma błędu
  return (
    <div style={{ padding: '20px' }}>
      <h1>Oceny Studenta</h1>
      <p>Poniżej znajdują się Twoje oceny dla wszystkich przypisanych przedmiotów.</p>
      
      {/* Renderowanie komponentu, który zajmie się wyświetleniem tabel */}
      <AllSubjectsGrades subjects={gradesData.subjects} />
    </div>
  );
};

export default GradesView;