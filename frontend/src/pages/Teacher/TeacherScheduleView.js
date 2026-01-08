import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { subjectService } from '../../services/api';
import Timetable from '../../components/Administrator/Timetable';

const TeacherScheduleView = () => {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Sprawdzamy, czy mamy ID nauczyciela w kontekście
    if (user && user.id && user.role === 'teacher') {
      setLoading(true);
      subjectService.getByTeacherId(user.id)
        .then(res => {
          setSubjects(res.data);
          setLoading(false);
        })
        .catch(err => {
          console.error("Błąd pobierania planu nauczyciela:", err);
          setError("Nie udało się załadować planu zajęć.");
          setLoading(false);
        });
    }
  }, [user]);

  if (loading) return <div style={{ padding: 20 }}>Ładowanie Twojego planu zajęć...</div>;
  if (error) return <div style={{ padding: 20, color: 'red' }}>{error}</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ marginBottom: '20px', color: '#333' }}>Mój Plan Zajęć</h2>
      
      {subjects.length > 0 ? (
        /* Używamy tego samego sprawdzonego komponentu co Administrator */
        <Timetable subjects={subjects} />
      ) : (
        <div style={styles.noData}>
          Obecnie nie masz przypisanych żadnych lekcji w planie zajęć.
        </div>
      )}
    </div>
  );
};

const styles = {
  noData: {
    padding: '40px',
    textAlign: 'center',
    border: '2px dashed #ccc',
    borderRadius: '10px',
    color: '#888',
    marginTop: '20px'
  }
};

export default TeacherScheduleView;