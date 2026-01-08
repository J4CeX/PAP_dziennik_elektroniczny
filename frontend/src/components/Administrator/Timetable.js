import React from 'react';

const Timetable = ({ subjects }) => {
  const days = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek'];
  const hours = ['8:00', '9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00'];

  // Funkcja pomocnicza do znalezienia lekcji dla danej godziny i dnia
  const getSubjectForSlot = (day, hour) => {
    return subjects.find(s => {
      // Zakładamy, że startTime jest w formacie "HH:mm:ss" lub "HH:mm"
      const sTime = s.startTime.substring(0, 5); 
      // Dopasowanie godziny (np. "08:00" == "8:00" po korekcji)
      const formattedHour = hour.length === 4 ? `0${hour}` : hour;
      return s.dayOfWeek === day && sTime === formattedHour;
    });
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
            <tr key={hour}>
              <td style={styles.timeCell}>{hour}</td>
              {days.map(day => {
                const sub = getSubjectForSlot(day, hour);
                return (
                  <td key={day} style={styles.cell}>
                    {sub && (
                      <div style={styles.subjectCard}>
                        <div style={styles.subjectName}>{sub.lesson.name}</div>
                        <div style={styles.subjectInfo}>
                          {sub.group.groupNumber}{sub.group.groupSign} sala {sub.classroom || '??'}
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
  container: { overflowX: 'auto', marginTop: '20px' },
  table: { width: '100%', borderCollapse: 'collapse', backgroundColor: '#fff' },
  headerCell: { border: '2px solid #000', padding: '15px', textAlign: 'center', fontWeight: 'bold', width: '18%' },
  timeCol: { width: '80px' },
  timeCell: { border: '2px solid #000', padding: '15px', textAlign: 'center', fontWeight: 'bold' },
  cell: { border: '1px solid #000', height: '80px', width: '18%', padding: '5px', verticalAlign: 'top' },
  subjectCard: { 
    backgroundColor: '#86a392', 
    borderRadius: '10px', 
    padding: '10px', 
    height: '90%', 
    display: 'flex', 
    flexDirection: 'column', 
    justifyContent: 'center', 
    alignItems: 'center',
    textAlign: 'center'
  },
  subjectName: { fontWeight: 'bold', fontSize: '1rem', marginBottom: '4px' },
  subjectInfo: { fontSize: '0.8rem' }
};

export default Timetable;