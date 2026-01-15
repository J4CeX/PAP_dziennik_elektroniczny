import React, { useState, useEffect } from 'react';
import StudentNotesList from '../../components/Student/StudentNotesList';
import { useAuth } from '../../context/AuthContext'
import { remarkService } from '../../services/api';

const NotesView = () => {
  const { user } = useAuth();
  const studentId = user?.id;  
  const [notesData, setNotesData] = useState([]); 
  const [isLoading, setIsLoading] = useState(true); 
  const [error, setError] = useState(null); 

  useEffect(() => {
    setIsLoading(true);
    remarkService.getStudentRemarks(studentId)
      .then(response => setNotesData(response.data))
      .catch(err => setError("System nie mógł pobrać rejestru uwag."))
      .finally(() => setIsLoading(false));
  }, [studentId]); 

  if (isLoading) return <div style={styles.loader}>Pobieranie rejestru zachowań...</div>;
  if (error) return <div style={styles.error}>{error}</div>;
  
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Dziennik Zachowań</h1>
        <p style={styles.subtitle}>Kompletna historia uwag ucznia.</p>
      </header>
      
      <div style={styles.content}>
        <StudentNotesList notes={notesData} />
      </div>
    </div>
  );
};

const styles = {
  container: { animation: 'fadeIn 0.5s ease' },
  header: { marginBottom: '40px' },
  title: { fontSize: '2.5rem', fontWeight: '800', color: '#fff', letterSpacing: '-1.5px', margin: 0 },
  subtitle: { color: 'rgba(255,255,255,0.4)', marginTop: '8px', fontSize: '0.95rem' },
  loader: { padding: '100px', textAlign: 'center', color: 'rgba(255,255,255,0.3)', letterSpacing: '2px' },
  error: { color: '#ff4d4f', textAlign: 'center', padding: '40px', background: 'rgba(255,77,79,0.05)', borderRadius: '20px' },
  content: { maxWidth: '900px' }
};

export default NotesView;