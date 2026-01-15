import React from 'react';

const AttendanceHistory = ({ history }) => {
  if (!history || history.length === 0) {
    return (
      <div style={historyStyles.emptyBox}>
        Brak zarejestrowanych nieobecności.
      </div>
    );
  }

  return (
    <div style={historyStyles.container}>
      <h2 style={historyStyles.sectionTitle}>Rejestr nieobecności</h2>
      <div style={historyStyles.list}>
        {history.map((item) => (
          <div key={item.id} style={historyStyles.row}>
            <div style={historyStyles.meta}>
              <span style={historyStyles.date}>{item.date}</span>
              <h3 style={historyStyles.subject}>{item.subjectName}</h3>
            </div>
            <div style={historyStyles.status}>
              <span style={historyStyles.statusLabel}>NIEOBECNY</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const historyStyles = {
  container: { marginTop: '40px' },
  sectionTitle: { 
    fontSize: '0.9rem', 
    color: 'rgba(255, 255, 255, 0.3)', 
    textTransform: 'uppercase', 
    letterSpacing: '2px', 
    marginBottom: '20px' 
  },
  list: { 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '12px' 
  },
  row: {
    background: 'rgba(255, 255, 255, 0.02)',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    padding: '20px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    transition: 'background 0.3s'
  },
  meta: { display: 'flex', flexDirection: 'column', gap: '4px' },
  date: { 
    fontSize: '0.8rem', 
    color: 'rgba(255, 255, 255, 0.2)',
    fontWeight: '500' 
  },
  subject: { 
    margin: 0, 
    fontSize: '1rem', 
    color: '#fff', 
    fontWeight: '600' 
  },
  statusLabel: {
    fontSize: '0.65rem',
    fontWeight: '700',
    color: '#FF4B4B',
    letterSpacing: '1px',
    opacity: 0.9
  },
  emptyBox: {
    padding: '40px',
    textAlign: 'center',
    background: 'rgba(255, 255, 255, 0.01)',
    borderRadius: '16px',
    color: 'rgba(255, 255, 255, 0.2)',
    fontSize: '0.9rem',
    border: '1px solid rgba(255, 255, 255, 0.03)'
  }
};

export default AttendanceHistory;