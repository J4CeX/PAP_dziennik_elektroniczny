import React from 'react';

// Funkcja pomocnicza do obliczania procentu frekwencji
const calculateAttendancePercentage = (presences, totalClasses) => {
  if (totalClasses === 0) return 0;
  // Obliczamy frekwencję jako (obecności / całkowita liczba lekcji) * 100
  return ((presences / totalClasses) * 100).toFixed(2);
};

const AttendanceStats = ({ stats }) => {
  const { totalClasses, presences, absences, lateArrivals, excusedAbsences } = stats;
  
  // Obliczenie procentu
  const percentage = calculateAttendancePercentage(presences, totalClasses);

  // Style dla kafelków statystycznych
  const statCardStyle = {
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    textAlign: 'center',
    flex: 1,
    margin: '10px',
    backgroundColor: '#fff',
  };

  return (
    <div style={{ marginBottom: '30px' }}>
      <h2>Podsumowanie Frekwencji</h2>
      <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
        
        {/* Kafelka: Procent Frekwencji */}
        <div style={{ ...statCardStyle, backgroundColor: '#e6ffe6' }}>
          <h3>Frekwencja (%)</h3>
          <p style={{ fontSize: '2em', fontWeight: 'bold', color: '#28a745' }}>{percentage}%</p>
          <small>Na łącznie {totalClasses} lekcji</small>
        </div>

        {/* Kafelka: Nieobecności */}
        <div style={{ ...statCardStyle, backgroundColor: '#ffe6e6' }}>
          <h3>Nieobecności</h3>
          <p style={{ fontSize: '2em', fontWeight: 'bold', color: '#dc3545' }}>{absences}</p>
          <small>Usprawiedliwione: {excusedAbsences}</small>
        </div>
        
        {/* Kafelka: Spóźnienia */}
        <div style={{ ...statCardStyle, backgroundColor: '#fff9e6' }}>
          <h3>Spóźnienia</h3>
          <p style={{ fontSize: '2em', fontWeight: 'bold', color: '#ffc107' }}>{lateArrivals}</p>
        </div>
        
        {/* Kafelka: Obecności */}
        <div style={statCardStyle}>
          <h3>Obecności</h3>
          <p style={{ fontSize: '2em', fontWeight: 'bold', color: '#007bff' }}>{presences}</p>
        </div>
      </div>
    </div>
  );
};

export default AttendanceStats;