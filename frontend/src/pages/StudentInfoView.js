import React, { useState, useEffect } from 'react';
import { fetchStudentInfo } from '../services/mockStudentInfoApi';
import { useAuth } from '../context/AuthContext';
import { studentService } from '../services/api';

// Prosty komponent do wyświetlania pojedynczego pola
const InfoItem = ({ label, value }) => (
    <div style={{ marginBottom: '10px', borderBottom: '1px dotted #eee', paddingBottom: '5px' }}>
        <strong style={{ display: 'inline-block', width: '200px', color: '#555' }}>{label}:</strong>
        <span style={{ fontWeight: 'bold', color: '#333' }}>{value}</span>
    </div>
);

const StudentInfoView = () => {
  const { user } = useAuth(); // Pobieramy cały obiekt użytkownika
  const studentId = user?.id;  // Wyciągamy samo ID
  const [infoData, setInfoData] = useState(null); 
  const [isLoading, setIsLoading] = useState(true); 
  const [error, setError] = useState(null); 

  useEffect(() => {
    setIsLoading(true);
    setError(null);

    studentService
      .getById(studentId) // studentService już wie, że ma się odwołać do /api/students/{id}
      .then((response) => {
        setInfoData(response.data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Błąd ładowania danych personalnych:", err);
        setError("Wystąpił błąd podczas ładowania danych personalnych.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [studentId]); 

  // --- Logika Warunkowego Renderowania ---

  if (isLoading) {
    return (<div style={{ padding: '20px' }}><h2>👤 Dane Studenta</h2><p>Ładowanie informacji...</p></div>);
  }
  if (error) {
    return (<div style={{ padding: '20px', color: 'red' }}><h2>Błąd</h2><p>{error}</p></div>);
  }
  
  if (!infoData) {
      return (<div style={{ padding: '20px' }}><h2>👤 Dane Studenta</h2><p>Brak danych do wyświetlenia.</p></div>);
  }

  // Jeśli dane są załadowane, używamy komponentu InfoItem do ich prezentacji
  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
      <h1>Dane Personalne</h1>
      <p>Podstawowe informacje identyfikujące studenta w systemie.</p>
      
      <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', backgroundColor: '#f9f9f9' }}>
        <InfoItem label="ID Studenta" value={infoData.id} />
        <InfoItem label="Imię" value={infoData.name} />
        <InfoItem label="Nazwisko" value={infoData.surname} />
        <InfoItem label="Płeć" value={infoData.gender} />
        <InfoItem label="Data Urodzenia" value={infoData.birthDate} />
        <InfoItem label="Rozpoczęcie Nauki" value={infoData.admissionDate} />
        <InfoItem label="ID Grupy/Klasy" value={infoData.groupId} />
      </div>
    </div>
  );
};

export default StudentInfoView;