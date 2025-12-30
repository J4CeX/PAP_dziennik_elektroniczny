import React from 'react';

const days = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek'];
const hours = ['8:00', '9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00'];

const ScheduleGrid = ({ lessons, onLessonClick }) => {
  
  // Funkcja pomocnicza do znalezienia lekcji dla danej komórki
  const findLesson = (day, hour) => {
    return lessons.find(l => l.dayOfWeek === day && l.startTime === hour);
  };

  return (
    <div style={styles.gridContainer}>
      <div style={styles.headerCell}></div>
      {days.map(day => (
        <div key={day} style={styles.headerCell}>{day}</div>
      ))}

      {hours.map(hour => (
        <React.Fragment key={hour}>
          <div style={styles.hourCell}>{hour}</div>
          {days.map(day => {
            const lesson = findLesson(day, hour);
            return (
              <div 
                key={`${day}-${hour}`} 
                style={styles.gridCell}
                onClick={() => onLessonClick(day, hour, lesson)}
              >
                {lesson && (
                  <div style={styles.lessonBox}>
                    <strong>{lesson.subjectName}</strong>
                    <div style={{fontSize: '0.85em', marginTop: '4px'}}>
                        {lesson.className}  sala {lesson.room}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </React.Fragment>
      ))}
    </div>
  );
};

// ... style pozostają te same co w Twoim pliku ...
const styles = {
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: '80px repeat(5, 1fr)',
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
    transition: 'background-color 0.2s',
    ':hover': { backgroundColor: '#f9f9f9' }
  },
  lessonBox: {
    backgroundColor: '#8eb3a2',
    margin: '5px',
    padding: '8px',
    borderRadius: '4px',
    fontSize: '0.9em',
    textAlign: 'center',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    height: 'calc(100% - 26px)', // Dopasowanie do wysokości komórki
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center'
  }
};

export default ScheduleGrid;