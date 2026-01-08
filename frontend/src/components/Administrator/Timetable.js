import React from 'react';

const Timetable = ({ subjects }) => {
  const days = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek'];
  const hours = ['8:00', '9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00'];
  
  const HOUR_HEIGHT = 100; // Definiujemy wysokość jednej godziny w pikselach

  const getSubjectForSlot = (day, hour) => {
    if (!subjects) return null;
    return subjects.find(s => {
      const dbDay = s.dayOfWeek ? s.dayOfWeek.toString().trim().toLowerCase() : "";
      const headerDay = day.toString().trim().toLowerCase();
      const dbStartTime = s.startTime ? s.startTime.substring(0, 2) : ""; // Pobieramy tylko godzinę (np. "08")
      const tableHour = hour.split(':')[0].padStart(2, '0'); // Normalizujemy godzinę z tabeli do "08"
      
      return dbDay === headerDay && dbStartTime === tableHour;
    });
  };

  // Funkcja obliczająca styl dla karty lekcji
  const getSubjectStyle = (sub) => {
    if (!sub.startTime || !sub.endTime) return styles.subjectCard;

    const [startH, startM] = sub.startTime.split(':').map(Number);
    const [endH, endM] = sub.endTime.split(':').map(Number);

    const startTotalMinutes = startH * 60 + startM;
    const endTotalMinutes = endH * 60 + endM;
    const durationMinutes = endTotalMinutes - startTotalMinutes;

    // Obliczamy wysokość: (minuty / 60) * wysokość_godziny
    const height = (durationMinutes / 60) * HOUR_HEIGHT;
    
    // Obliczamy przesunięcie w dół, jeśli lekcja nie zaczyna się równo o pełnej godzinie (np. 08:15)
    const topOffset = (startM / 60) * HOUR_HEIGHT;

    return {
      ...styles.subjectCard,
      height: `${height - 10}px`, // -10 dla marginesu
      marginTop: `${topOffset}px`,
      position: 'absolute',
      width: 'calc(100% - 10px)',
      zIndex: 10
    };
  };

  return (
    <div style={styles.container}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.timeCol}></th>
            {days.map(day => <th key={day} style={styles.headerCell}>{day}</th>)}
          </tr>
        </thead>
        <tbody>
          {hours.map(hour => (
            <tr key={hour} style={{ height: `${HOUR_HEIGHT}px` }}>
              <td style={styles.timeCell}>{hour}</td>
              {days.map(day => {
                const sub = getSubjectForSlot(day, hour);
                return (
                  <td key={day} style={styles.cell}>
                    {sub && (
                        <div style={styles.subjectCard}>
                            <div style={styles.subjectName}>{sub.lesson.name}</div>
                            <div style={styles.subjectInfo}>
                                {sub.teacher.degree} {sub.teacher.surname}
                            </div>
                            <div style={styles.subjectInfo}>sala {sub.classroom || '??'}</div>
                            <div style={styles.timeRange}>
                                {sub.startTime.substring(0,5)} - {sub.endTime.substring(0,5)}
                            </div>
                        </div>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  container: { overflowX: 'auto', marginTop: '20px', paddingBottom: '50px' },
  table: { width: '100%', borderCollapse: 'collapse', backgroundColor: '#fff', tableLayout: 'fixed' },
  headerCell: { border: '2px solid #000', padding: '15px', textAlign: 'center', fontWeight: 'bold' },
  timeCol: { width: '80px' },
  timeCell: { border: '2px solid #000', padding: '0', textAlign: 'center', fontWeight: 'bold', verticalAlign: 'top' },
  cell: { 
    border: '1px solid #000', 
    width: '18%', 
    padding: '5px', 
    verticalAlign: 'top', 
    position: 'relative' // Ważne dla pozycjonowania karty lekcji
  },
  subjectCard: { 
    backgroundColor: '#86a392', 
    borderRadius: '10px', 
    padding: '5px', 
    display: 'flex', 
    flexDirection: 'column', 
    justifyContent: 'center', 
    alignItems: 'center',
    textAlign: 'center',
    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
    overflow: 'hidden'
  },
  subjectName: { fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '2px' },
  subjectInfo: { fontSize: '0.75rem' },
  timeRange: { fontSize: '0.7rem', marginTop: '4px', opacity: 0.8 }
};

export default Timetable;