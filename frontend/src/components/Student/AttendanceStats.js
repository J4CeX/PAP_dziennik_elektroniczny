import React from 'react';

const AttendanceStats = ({ stats }) => {
  const { totalClasses, presences, absences } = stats;
  const percentage = totalClasses > 0 ? ((presences / totalClasses) * 100).toFixed(2) : 0;

  const cardStyle = {
    padding: '20px',
    borderRadius: '12px',
    textAlign: 'center',
    flex: 1,
    margin: '10px',
    backgroundColor: '#fff',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
  };

  return (
    <div style={{ marginBottom: '30px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
        <div style={{ ...cardStyle, borderTop: '5px solid #28a745', backgroundColor: '#fafffa' }}>
          <h3 style={{ color: '#555' }}>Frekwencja</h3>
          <p style={{ fontSize: '2.5em', fontWeight: 'bold', color: '#28a745', margin: '10px 0' }}>{percentage}%</p>
          <small>Łącznie {totalClasses} zajęć</small>
        </div>

        <div style={{ ...cardStyle, borderTop: '5px solid #dc3545', backgroundColor: '#fffafa' }}>
          <h3 style={{ color: '#555' }}>Nieobecności</h3>
          <p style={{ fontSize: '2.5em', fontWeight: 'bold', color: '#dc3545', margin: '10px 0' }}>{absences}</p>
          <small>Liczba opuszczonych godzin</small>
        </div>

        <div style={{ ...cardStyle, borderTop: '5px solid #007bff', backgroundColor: '#f0f7ff' }}>
          <h3 style={{ color: '#555' }}>Obecności</h3>
          <p style={{ fontSize: '2.5em', fontWeight: 'bold', color: '#007bff', margin: '10px 0' }}>{presences}</p>
          <small>Liczba zaliczonych godzin</small>
        </div>
      </div>
    </div>
  );
};

export default AttendanceStats;