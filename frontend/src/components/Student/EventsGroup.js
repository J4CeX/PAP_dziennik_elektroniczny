import React from 'react';

const EventsGroup = ({ title, events, highlight }) => {
  if (!events || events.length === 0) return null;

  return (
    <div style={styles.groupContainer}>
      <h3 style={styles.groupTitle}>{title}</h3>
      <div style={styles.list}>
        {events.map((event) => (
          <div key={event.id} style={styles.row}>
            <div style={styles.left}>
              <span style={{ 
                ...styles.typeLabel, 
                color: highlight ? '#00fff2' : 'rgba(255,255,255,0.3)' 
              }}>
                {event.type}
              </span>
              <h4 style={styles.subjectName}>{event.subject}</h4>
              <p style={styles.testTitle}>{event.title}</p>
            </div>
            <div style={{ 
              ...styles.dateBadge, 
              borderColor: highlight ? 'rgba(0, 255, 242, 0.3)' : 'rgba(255, 255, 255, 0.05)',
              color: highlight ? '#00fff2' : 'rgba(255, 255, 255, 0.4)'
            }}>
              {event.date}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  groupContainer: { display: 'flex', flexDirection: 'column', gap: '12px' },
  groupTitle: { 
    fontSize: '0.75rem', 
    color: 'rgba(255,255,255,0.2)', 
    textTransform: 'uppercase', 
    letterSpacing: '2px',
    marginLeft: '4px'
  },
  list: { display: 'flex', flexDirection: 'column', gap: '8px' },
  row: {
    background: 'rgba(255, 255, 255, 0.02)',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    padding: '16px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    transition: 'background 0.3s'
  },
  left: { display: 'flex', flexDirection: 'column', gap: '2px' },
  typeLabel: { fontSize: '0.6rem', fontWeight: '800', letterSpacing: '1px' },
  subjectName: { margin: 0, fontSize: '1rem', color: '#fff', fontWeight: '600' },
  testTitle: { margin: 0, fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', fontWeight: '400' },
  dateBadge: { 
    padding: '6px 14px', 
    borderRadius: '10px', 
    fontSize: '0.85rem', 
    fontWeight: '700', 
    border: '1px solid',
    background: 'rgba(255, 255, 255, 0.01)'
  }
};

export default EventsGroup;