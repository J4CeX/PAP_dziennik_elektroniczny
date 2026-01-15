import React from 'react';
import { useAuth } from '../../context/AuthContext';

const Timetable = ({ subjects, onDeleteSubject, onAttendanceClick, weekDates }) => {
  const { user } = useAuth(); 
  const days = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek'];
  const hours = ['8:00', '9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00'];
  
  const HOUR_HEIGHT = 100;

  const getSubjectForSlot = (day, hour) => {
    if (!subjects) return null;
    return subjects.find(s => {
      const dbDay = s.dayOfWeek ? s.dayOfWeek.toString().trim().toLowerCase() : "";
      const headerDay = day.toString().trim().toLowerCase();
      const dbStartHour = s.startTime ? s.startTime.substring(0, 2) : "";
      const tableHour = hour.split(':')[0].padStart(2, '0');
      
      return dbDay === headerDay && dbStartHour === tableHour;
    });
  };

  const getSubjectStyle = (sub) => {
    if (!sub.startTime || !sub.endTime) return styles.subjectCard;
    const [startH, startM] = sub.startTime.split(':').map(Number);
    const [endH, endM] = sub.endTime.split(':').map(Number);
    const startTotalMinutes = startH * 60 + startM;
    const endTotalMinutes = endH * 60 + endM;
    const durationMinutes = endTotalMinutes - startTotalMinutes;
    const height = (durationMinutes / 60) * HOUR_HEIGHT;
    const topOffset = (startM / 60) * HOUR_HEIGHT;

    return {
      ...styles.subjectCard,
      height: `${height - 10}px`,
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
            {days.map((day, index) => {
              const dateObj = weekDates && weekDates[index];
              let formattedDate = null;
              
              if (dateObj instanceof Date && !isNaN(dateObj)) {
                formattedDate = dateObj.toLocaleDateString('pl-PL');
              } else if (typeof dateObj === 'string') {
                formattedDate = new Date(dateObj).toLocaleDateString('pl-PL');
              }

              return (
                <th key={day} style={styles.headerCell}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span>{day}</span>
                    {formattedDate && (
                      <span style={styles.dateSubtitle}>{formattedDate}</span>
                    )}
                  </div>
                </th>
              );
            })}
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
                        {user?.role === 'admin' && (
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              onDeleteSubject(sub.id, sub.lesson.name);
                            }}
                            style={styles.deleteBtn}
                          >
                            ×
                          </button>
                        )}
                        {user?.role === 'teacher' && (
                          <button 
                            onClick={(e) => { e.stopPropagation(); onAttendanceClick(sub); }} 
                            style={styles.attendanceSmallBtn}
                            title="Sprawdź obecność"
                          >
                            ✅
                          </button>
                        )}
                        <div style={styles.subjectName}>{sub.lesson.name}</div>
                        <div style={styles.subjectInfo}>
                          {user?.role === 'teacher' ? (
                            <span style={{ fontWeight: 'bold' }}>
                              Klasa: {sub.group.groupNumber}{sub.group.groupSign}
                            </span>
                          ) : (
                            <span>{sub.teacher.degree} {sub.teacher.surname}</span>
                          )}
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
  headerCell: { 
    border: '2px solid #000', 
    padding: '12px 5px',
    textAlign: 'center', 
    fontWeight: 'bold',
    backgroundColor: '#f8f9fa' 
  },
  dateSubtitle: { 
    fontSize: '0.75rem',
    fontWeight: 'normal', 
    marginTop: '4px', 
    color: '#666'
  },
  timeCol: { width: '80px' },
  timeCell: { border: '2px solid #000', padding: '5px', textAlign: 'center', fontWeight: 'bold', verticalAlign: 'top', backgroundColor: '#fafafa' },
  cell: { border: '1px solid #000', width: '18%', padding: '5px', verticalAlign: 'top', position: 'relative' },
  subjectCard: { backgroundColor: '#86a392', borderRadius: '10px', padding: '8px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', boxShadow: '0 2px 6px rgba(0,0,0,0.15)', color: 'white', overflow: 'hidden' },
  subjectName: { fontWeight: 'bold', fontSize: '0.95rem', marginBottom: '2px' },
  subjectInfo: { fontSize: '0.8rem', lineHeight: '1.2' },
  timeRange: { fontSize: '0.75rem', marginTop: '5px', fontWeight: 'bold', opacity: 0.9 },
  deleteBtn: {
    position: 'absolute',
    top: '2px',
    right: '5px',
    background: 'rgba(255,255,255,0.2)',
    border: 'none',
    color: 'white',
    borderRadius: '50%',
    width: '20px',
    height: '20px',
    cursor: 'pointer',
    fontSize: '16px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontWeight: 'bold',
    zIndex: 100,
    transition: 'background 0.2s'
  },
  attendanceSmallBtn: {
  position: 'absolute',
  top: '2px',
  right: '5px',
  background: 'white',
  border: 'none',
  borderRadius: '50%',
  width: '22px',
  height: '22px',
  cursor: 'pointer',
  fontSize: '12px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
  zIndex: 100
  }
};

export default Timetable;