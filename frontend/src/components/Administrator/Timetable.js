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
      height: `${height}px`,
      top: `${topOffset}px`,
      position: 'absolute',
      width: '100%',
      left: '0',
      zIndex: 10,
      borderRadius: '0px', // Ostre rogi zgodnie z życzeniem
      backgroundColor: '#4a2d8a', // Jednolity, głęboki fiolet (modernistyczny)
      border: '0.5px solid rgba(255,255,255,0.15)', // Delikatny kontur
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
              <td style={styles.timeCell}>
                <span style={styles.hourText}>{hour}</span>
              </td>
              {days.map(day => {
                const sub = getSubjectForSlot(day, hour);
                return (
                  <td key={day} style={styles.cell}>
                    {sub && (
                      <div style={getSubjectStyle(sub)}>
                        {user?.role === 'admin' && (
                          <button 
                            onClick={(e) => { e.stopPropagation(); onDeleteSubject(sub.id, sub.lesson.name); }}
                            style={styles.deleteBtn}
                          >×</button>
                        )}
                        {user?.role === 'teacher' && (
                          <button 
                            onClick={(e) => { e.stopPropagation(); onAttendanceClick(sub); }} 
                            style={styles.attendanceBtn}
                          >✓</button>
                        )}
                        
                        <div style={styles.subjectContent}>
                          <span style={styles.subjectName}>{sub.lesson.name}</span>
                          <div style={styles.subjectDetails}>
                            <span style={styles.roomLabel}>Sala {sub.classroom || '??'}</span>
                            <span style={styles.timeLabel}>
                              {sub.startTime.substring(0,5)} - {sub.endTime.substring(0,5)}
                            </span>
                          </div>
                          <div style={styles.personInfo}>
                            {user?.role === 'teacher' ? (
                              `Klasa: ${sub.group.groupNumber}${sub.group.groupSign}`
                            ) : (
                              `${sub.teacher.degree} ${sub.teacher.surname}`
                            )}
                          </div>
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
  table: { 
    width: '100%', 
    borderCollapse: 'collapse', 
    tableLayout: 'fixed',
    border: '1px solid rgba(255, 255, 255, 0.05)'
  },
  headerCell: { 
    padding: '20px', 
    color: 'rgba(255,255,255,0.4)', 
    fontSize: '0.7rem', 
    textTransform: 'uppercase', 
    letterSpacing: '2px',
    textAlign: 'center',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    background: 'rgba(255, 255, 255, 0.02)'
  },
  timeCol: { width: '70px' },
  timeCell: { 
    textAlign: 'center',
    verticalAlign: 'top', 
    paddingTop: '10px', 
    border: '1px solid rgba(255, 255, 255, 0.05)',
    background: 'rgba(255, 255, 255, 0.02)'
  },
  hourText: { color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem', fontWeight: '600' },
  cell: { 
    position: 'relative', 
    border: '1px solid rgba(255, 255, 255, 0.05)',
    padding: 0
  },
  subjectCard: { 
    display: 'flex', 
    flexDirection: 'column', 
    padding: '10px', 
    color: 'white', 
    boxSizing: 'border-box',
    overflow: 'hidden'
  },
  subjectContent: { display: 'flex', flexDirection: 'column', gap: '2px', height: '100%' },
  subjectName: { fontWeight: '700', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.5px' },
  subjectDetails: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' },
  roomLabel: { fontSize: '0.7rem', opacity: 0.7 },
  timeLabel: { fontSize: '0.7rem', fontWeight: 'bold' },
  personInfo: { fontSize: '0.7rem', opacity: 0.6, marginTop: '2px' },
  
  deleteBtn: {
    position: 'absolute', top: '5px', right: '5px',
    background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white',
    width: '18px', height: '18px', cursor: 'pointer', fontSize: '10px',
    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 11
  },
  attendanceBtn: {
    position: 'absolute', top: '5px', right: '5px',
    background: '#fff', border: 'none', color: '#000',
    width: '20px', height: '20px', cursor: 'pointer', fontSize: '11px', 
    fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 11
  }
};

export default Timetable;