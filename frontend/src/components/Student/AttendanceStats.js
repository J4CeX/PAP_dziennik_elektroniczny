import React from 'react';

const AttendanceStats = ({ stats }) => {
  const { totalClasses = 0, presences = 0, absences = 0 } = stats || {};
  const percentage = totalClasses > 0 ? ((presences / totalClasses) * 100).toFixed(1) : 0;

  return (
    <div style={statsStyles.container}>
      <div style={statsStyles.grid}>
        
        <div style={statsStyles.statBox}>
          <span style={{ ...statsStyles.label, color: '#8899A6' }}>Skuteczność ogólna</span>
          <span style={statsStyles.value}>{percentage}%</span>
          <span style={statsStyles.subLabel}>z {totalClasses} zajęć</span>
        </div>

        <div style={statsStyles.statBox}>
          <span style={{ ...statsStyles.label, color: '#FF4B4B' }}>Nieobecności</span>
          <span style={statsStyles.value}>{absences}</span>
          <span style={statsStyles.subLabel}>opuszczone godziny</span>
        </div>

        <div style={statsStyles.statBox}>
          <span style={{ ...statsStyles.label, color: '#8899A6' }}>Obecności</span>
          <span style={statsStyles.value}>{presences}</span>
          <span style={statsStyles.subLabel}>zaliczone godziny</span>
        </div>

      </div>
    </div>
  );
};

const statsStyles = {
  container: { marginBottom: '40px' },
  grid: { 
    display: 'flex', 
    gap: '24px', 
    flexWrap: 'wrap' 
  },
  statBox: {
    flex: 1,
    minWidth: '180px',
    background: 'rgba(255, 255, 255, 0.02)',
    borderRadius: '16px',
    padding: '24px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  label: { 
    fontSize: '0.65rem', 
    fontWeight: '700', 
    textTransform: 'uppercase', 
    letterSpacing: '1.2px',
    opacity: 0.8
  },
  value: { 
    fontSize: '2.2rem', 
    fontWeight: '700', 
    color: '#fff',
    letterSpacing: '-1px'
  },
  subLabel: { 
    fontSize: '0.75rem', 
    color: 'rgba(255, 255, 255, 0.2)',
    fontWeight: '400'
  }
};

export default AttendanceStats;