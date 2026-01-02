import React, { useState, useEffect } from 'react';
import { studentService } from '../../services/api'; // ZMIANA: Prawdziwe API
import AllSubjectsGrades from './AllSubjectsGrades';
import { useAuth } from '../../context/AuthContext';

const GradesView = () => {
  const { user } = useAuth();
  const studentId = user?.id;
  const [gradesData, setGradesData] = useState(null); 
  const [isLoading, setIsLoading] = useState(true); 
  const [error, setError] = useState(null); 

  useEffect(() => {
    if (!studentId) return;

    setIsLoading(true);
    setError(null);

    // ZMIANA: Wywołanie prawdziwego serwisu
    studentService.getGrades(studentId)
      .then(response => {
        // Axios przechowuje dane w polu .data
        setGradesData(response.data);
      })
      .catch(err => {
        console.error("Błąd ładowania ocen:", err);
        setError("Brak ocen lub problem z połączeniem z serwerem.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [studentId]); 

  if (isLoading) return <div style={{ padding: '20px' }}><h2>Ładowanie ocen...</h2></div>;
  if (error) return <div style={{ padding: '20px', color: 'red' }}><h2>Błąd: {error}</h2></div>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Twoje Oceny</h1>
      {gradesData && gradesData.subjects && gradesData.subjects.length > 0 ? (
        <AllSubjectsGrades subjects={gradesData.subjects} />
      ) : (
        <p>Nie masz jeszcze żadnych wystawionych ocen.</p>
      )}
    </div>
  );
};

export default GradesView;