import React, { useState, useEffect } from 'react';
import StudentNotesList from '../../components/Student/StudentNotesList';
import { useAuth } from '../../context/AuthContext'
import { remarkService } from '../../services/api';

const NotesView = ({ overrideStudentId }) => {
  const { user } = useAuth();
  const [notesData, setNotesData] = useState([]); 
  const [isLoading, setIsLoading] = useState(true); 
  const [error, setError] = useState(null); 

  useEffect(() => {
    const effectiveStudentId = overrideStudentId || user?.id;

    if (effectiveStudentId) {
      setIsLoading(true);
      remarkService.getStudentRemarks(effectiveStudentId)
        .then(response => {
          setNotesData(response.data);
          setError(null);
        })
        .catch(err => {
          console.error(err);
          setError("System nie mógł pobrać rejestru zachowań.");
        })
        .finally(() => setIsLoading(false));
    }
  }, [user?.id, overrideStudentId]); 

  if (isLoading) return <div style={styles.loader}>Synchronizacja dziennika zachowań...</div>;
  if (error) return <div style={styles.error}>{error}</div>;
  
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Dziennik Zachowań</h1>
        <p style={styles.subtitle}>Kompletna historia interakcji dydaktycznych i wychowawczych.</p>
      </header>
      
      <div style={styles.content}>
        <StudentNotesList notes={notesData} />
      </div>
    </div>
  );
};

const styles = {
  container: { 
    animation: 'fadeIn 0.5s ease',
    maxWidth: '1200px'
  },
  header: { marginBottom: '35px' },
  title: { 
    fontSize: '2.2rem', 
    fontWeight: '800', 
    color: '#fff', 
    letterSpacing: '-1.5px', 
    margin: 0 
  },
  subtitle: { 
    color: 'rgba(255,255,255,0.4)', 
    marginTop: '6px', 
    fontSize: '0.9rem' 
  },
  loader: { 
    padding: '100px', 
    textAlign: 'center', 
    color: 'rgba(255,255,255,0.3)', 
    letterSpacing: '2px',
    fontSize: '0.9rem'
  },
  error: { 
    color: '#ff4d4f', 
    textAlign: 'center', 
    padding: '30px', 
    background: 'rgba(255,77,79,0.05)', 
    borderRadius: '16px',
    border: '1px solid rgba(255,77,79,0.1)'
  },
  content: { 
    width: '100%' 
  }
};

export default NotesView;