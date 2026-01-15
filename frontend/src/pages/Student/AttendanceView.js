import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import AttendanceStats from '../../components/Student/AttendanceStats';
import AttendanceHistory from '../../components/Student/AttendanceHistory';
import { attendanceService } from '../../services/api';

const AttendanceView = () => {
  const { user } = useAuth();
  const [attendanceData, setAttendanceData] = useState(null); 
  const [isLoading, setIsLoading] = useState(true); 
  const [error, setError] = useState(null); 

  useEffect(() => {
    if (user?.id) {
      setIsLoading(true);
      attendanceService.getByStudentId(user.id)
        .then(res => {
          setAttendanceData(res.data);
        })
        .catch(err => {
          console.error(err);
          setError("Błąd pobierania raportu frekwencji.");
        })
        .finally(() => setIsLoading(false));
    }
  }, [user?.id]);

  if (isLoading) return <div style={styles.statusText}>Inicjalizacja modułu frekwencji...</div>;
  
  if (error) return <div style={styles.errorText}>{error}</div>;

  const hasStats = attendanceData && attendanceData.stats;
  const hasHistory = attendanceData && Array.isArray(attendanceData.history);

  if (!hasStats) {
    return (
      <div style={styles.container}>
        <h1 style={styles.title}>Raport Frekwencji</h1>
        <div style={styles.glassInfo}>
          <span style={{fontSize: '2rem'}}>empty_data</span>
          <p>Brak zarejestrowanych danych o obecności w systemie.</p>
        </div>
      </div>
    );
  }
  
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Raport Frekwencji</h1>
        <p style={styles.subtitle}>Analiza aktywności i obecności na zajęciach</p>
      </header>

      <div style={styles.content}>
        <AttendanceStats stats={attendanceData.stats} />
        
        <div style={styles.historyWrapper}>
          <h2 style={styles.sectionTitle}>Szczegółowa lista zdarzeń</h2>
          <AttendanceHistory history={attendanceData.history || []} />
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { 
    animation: 'fadeIn 0.5s ease',
    padding: '20px' 
  },
  header: { marginBottom: '40px' },
  title: { 
    fontSize: '2.5rem', 
    fontWeight: '800', 
    margin: 0, 
    color: '#fff', 
    letterSpacing: '-1px' 
  },
  subtitle: { 
    fontSize: '0.9rem', 
    color: 'rgba(255,255,255,0.4)', 
    marginTop: '5px' 
  },
  statusText: { 
    padding: '100px', 
    textAlign: 'center', 
    color: 'rgba(255,255,255,0.4)', 
    letterSpacing: '2px' 
  },
  errorText: { 
    padding: '40px', 
    textAlign: 'center', 
    color: '#ff4d4f', 
    background: 'rgba(255,77,79,0.1)', 
    borderRadius: '16px' 
  },
  glassInfo: { 
    background: 'rgba(255,255,255,0.02)', 
    border: '1px dashed rgba(255,255,255,0.1)', 
    padding: '60px', 
    borderRadius: '24px', 
    textAlign: 'center', 
    color: 'rgba(255,255,255,0.3)',
    marginTop: '40px'
  },
  content: { display: 'flex', flexDirection: 'column', gap: '30px' },
  historyWrapper: { marginTop: '20px' },
  sectionTitle: { 
    fontSize: '1.2rem', 
    fontWeight: '700', 
    marginBottom: '20px', 
    color: 'rgba(255,255,255,0.8)' 
  }
};

export default AttendanceView;