import React, { useState, useEffect } from 'react';
import { fetchStudentNotes } from '../../services/mockNotesApi';
import StudentNotesList from '../../components/Student/StudentNotesList';
import { useAuth } from '../../context/AuthContext'

const NotesView = () => {
  const { user } = useAuth(); // Pobieramy cały obiekt użytkownika
  const studentId = user?.id;  // Wyciągamy samo ID
  const [notesData, setNotesData] = useState([]); 
  const [isLoading, setIsLoading] = useState(true); 
  const [error, setError] = useState(null); 

  useEffect(() => {
    setIsLoading(true);
    setError(null);

    fetchStudentNotes(studentId)
      .then(data => {
        setNotesData(data);
      })
      .catch(err => {
        console.error("Błąd ładowania uwag:", err);
        setError("Wystąpił błąd podczas ładowania uwag.");
        setNotesData([]);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [studentId]); 

  // --- Logika Warunkowego Renderowania ---

  if (isLoading) {
    return (
      <div style={{ padding: '20px' }}>
        <h2>Uwagi</h2>
        <p>Ładowanie historii uwag...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '20px', color: 'red' }}>
        <h2>Błąd</h2>
        <p>Nie udało się załadować uwag: {error}</p>
      </div>
    );
  }
  
  return (
    <div style={{ padding: '20px' }}>
      <h1>Historia Uwag</h1>
      <p>Poniżej znajduje się lista wszystkich uwag pozytywnych i negatywnych zarejestrowanych przez nauczycieli.</p>
      
      {/* Przekazanie załadowanej tablicy danych do komponentu prezentacyjnego */}
      <StudentNotesList notes={notesData} />
    </div>
  );
};

export default NotesView;