import React from 'react';

const days = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek'];
const hours = ['8:00', '9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00'];

const ScheduleGrid = ({ onLessonClick }) => {
  return (
    <div style={styles.gridContainer}>
      {/* Pusty narożnik */}
      <div style={styles.headerCell}></div>
      
      {/* Nagłówki dni */}
      {days.map(day => (
        <div key={day} style={styles.headerCell}>{day}</div>
      ))}

      {/* Wiersze godzin */}
      {hours.map(hour => (
        <React.Fragment key={hour}>
          <div style={styles.hourCell}>{hour}</div>
          {days.map(day => (
            <div 
              key={`${day}-${hour}`} 
              style={styles.gridCell}
              onClick={() => onLessonClick(day, hour)}
            >
            </div>
          ))}
        </React.Fragment>
      ))}
    </div>
  );
};

const styles = {
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: '80px repeat(5, 1fr)', // Godziny + 5 dni
    border: '2px solid #000',
    backgroundColor: '#fff',
  },
  headerCell: {
    padding: '10px',
    textAlign: 'center',
    fontWeight: 'bold',
    borderBottom: '2px solid #000',
    borderRight: '1px solid #000',
  },
  hourCell: {
    padding: '20px 10px',
    textAlign: 'right',
    fontWeight: 'bold',
    borderRight: '2px solid #000',
    borderBottom: '1px solid #000',
  },
  gridCell: {
    borderRight: '1px solid #000',
    borderBottom: '1px solid #000',
    position: 'relative',
    minHeight: '80px',
    cursor: 'pointer',
  },
  lessonBox: {
    backgroundColor: '#8eb3a2', // Kolor z Twojego projektu
    margin: '5px',
    padding: '8px',
    borderRadius: '4px',
    fontSize: '0.9em',
    textAlign: 'center',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  }
};

export default ScheduleGrid;