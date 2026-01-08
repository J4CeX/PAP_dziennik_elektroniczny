import React from 'react';

const Timetable = ({ subjects }) => {
  const days = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek'];
  const hours = ['8:00', '9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00'];
  
  const HOUR_HEIGHT = 100; // Wysokość jednej godziny w pikselach (musi pasować do stylu wiersza)

  const getSubjectForSlot = (day, hour) => {
    if (!subjects) return null;
    return subjects.find(s => {
      const dbDay = s.dayOfWeek ? s.dayOfWeek.toString().trim().toLowerCase() : "";
      const headerDay = day.toString().trim().toLowerCase();
      
      // Wyciągamy samą godzinę rozpoczęcia (np. z "08:15" bierzemy "08")
      const dbStartHour = s.startTime ? s.startTime.substring(0, 2) : "";
      const tableHour = hour.split(':')[0].padStart(2, '0');
      
      return dbDay === headerDay && dbStartHour === tableHour;
    });
  };

  // Dynamiczne obliczanie wysokości i marginesu górnego karty lekcji
  const getSubjectStyle = (sub) => {
    if (!sub.startTime || !sub.endTime) return styles.subjectCard;

    const [startH, startM] = sub.startTime.split(':').map(Number);
    const [endH, endM] = sub.endTime.split(':').map(Number);

    const startTotalMinutes = startH * 60 + startM;
    const endTotalMinutes = endH * 60 + endM;
    const durationMinutes = endTotalMinutes - startTotalMinutes;

    // Obliczamy wysokość: stosunek minut do godziny * HOUR_HEIGHT
    const height = (durationMinutes / 60) * HOUR_HEIGHT;
    
    // Obliczamy przesunięcie (np. jeśli lekcja zaczyna się o 8:15, przesuwamy o 25% wysokości godziny)
    const topOffset = (startM / 60) * HOUR_HEIGHT;

    return {
      ...styles.subjectCard,
      height: `${height - 10}px`, // -10px dla marginesów wewnętrznych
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
                      <div style={getSubjectStyle(sub)}>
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
  container: { overflowX: 'auto', marginTop: '20px', paddingBottom: '60px' },
  table: { width: '100%', borderCollapse: 'collapse', backgroundColor: '#fff', tableLayout: 'fixed' },
  headerCell: { border: '2px solid #000', padding: '15px', textAlign: 'center', fontWeight: 'bold' },
  timeCol: { width: '80px' },
  timeCell: { 
    border: '2px solid #000', 
    padding: '5px', 
    textAlign: 'center', 
    fontWeight: 'bold', 
    verticalAlign: 'top',
    backgroundColor: '#fafafa'
  },
  cell: { 
    border: '1px solid #000', 
    width: '18%', 
    padding: '5px', 
    verticalAlign: 'top', 
    position: 'relative' // Kluczowe dla pozycjonowania absolutnego lekcji
  },
  subjectCard: { 
    backgroundColor: '#86a392', 
    borderRadius: '10px', 
    padding: '8px', 
    display: 'flex', 
    flexDirection: 'column', 
    justifyContent: 'center', 
    alignItems: 'center',
    textAlign: 'center',
    boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
    color: 'white',
    overflow: 'hidden'
  },
  subjectName: { fontWeight: 'bold', fontSize: '0.95rem', marginBottom: '2px' },
  subjectInfo: { fontSize: '0.8rem', lineHeight: '1.2' },
  timeRange: { fontSize: '0.75rem', marginTop: '5px', fontWeight: 'bold', opacity: 0.9 }
};

export default Timetable;