import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import AttendanceStats from '../../components/Student/AttendanceStats';
import AttendanceHistory from '../../components/Student/AttendanceHistory';
import { attendanceService } from '../../services/api';

const AttendanceView = ({ overrideStudentId }) => {
  const { user } = useAuth();
  const [attendanceData, setAttendanceData] = useState(null); 
  const [isLoading, setIsLoading] = useState(true); 
  const [error, setError] = useState(null); 

  useEffect(() => {
    const effectiveStudentId = overrideStudentId || user?.id;

    if (effectiveStudentId) {
      setIsLoading(true);
      attendanceService.getByStudentId(effectiveStudentId)
        .then(res => {
          setAttendanceData(res.data);
          setError(null);
        })
        .catch(err => {
          console.error(err);
          setError("Błąd pobierania raportu frekwencji.");
        })
        .finally(() => setIsLoading(false));
    }
  }, [user?.id, overrideStudentId]); 

  if (isLoading) return <div style={styles.statusText}>Weryfikacja rejestrów obecności...</div>;
  
  if (error) return <div style={styles.errorText}>{error}</div>;

  const hasStats = attendanceData && attendanceData.stats;

  if (!hasStats) {
    return (
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>Raport Frekwencji</h1>
        </header>
        <div style={styles.glassInfo}>
          Brak zarejestrowanych danych o obecności dla tego profilu.
        </div>
      </div>
    );
  }
  
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Raport Frekwencji</h1>
        <p style={styles.subtitle}>Szczegółowa analiza aktywności i obecności na zajęciach</p>
      </header>

      <div style={styles.content}>
        <AttendanceStats stats={attendanceData.stats} />
        
        <div style={styles.historyWrapper}>
          <AttendanceHistory history={attendanceData.history || []} />
        </div>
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
    margin: 0, 
    color: '#fff', 
    letterSpacing: '-1.5px' 
  },
  subtitle: { 
    fontSize: '0.9rem', 
    color: 'rgba(255,255,255,0.4)', 
    marginTop: '6px' 
  },
  statusText: { 
    padding: '100px', 
    textAlign: 'center', 
    color: 'rgba(255,255,255,0.3)', 
    letterSpacing: '2px',
    fontSize: '0.9rem'
  },
  errorText: { 
    padding: '30px', 
    textAlign: 'center', 
    color: '#ff4d4f', 
    background: 'rgba(255,77,79,0.05)', 
    borderRadius: '16px',
    border: '1px solid rgba(255,77,79,0.1)'
  },
  glassInfo: { 
    padding: '50px', 
    borderRadius: '20px', 
    textAlign: 'center', 
    color: 'rgba(255,255,255,0.2)',
    background: 'rgba(255,255,255,0.01)',
    border: '1px dashed rgba(255,255,255,0.1)',
    fontSize: '0.95rem'
  },
  content: { display: 'flex', flexDirection: 'column', gap: '20px' },
  historyWrapper: { marginTop: '10px' }
};

export default AttendanceView;