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
        .then(res => setAttendanceData(res.data))
        .catch(err => {
          console.error(err);
          setError("Błąd pobierania frekwencji.");
        })
        .finally(() => setIsLoading(false));
    }
  }, [user]);

  if (isLoading) return <div style={{ padding: '20px' }}>Ładowanie frekwencji...</div>;
  if (error) return <div style={{ padding: '20px', color: 'red' }}>{error}</div>;
  if (!attendanceData || !attendanceData.stats) {
  return (
    <div style={{ padding: '20px' }}>
      <h2>Obecność</h2>
      <p>Brak zarejestrowanych danych o obecności.</p>
    </div>
  );
}
  
  return (
    <div style={{ padding: '20px' }}>
      <h1>Raport Frekwencji</h1>
      <AttendanceStats stats={attendanceData.stats} />
      <AttendanceHistory history={attendanceData.history} />
    </div>
  );
};

export default AttendanceView;