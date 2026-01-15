import React from 'react';

const SubjectsSidebar = ({ subjects, expandedSubject, onToggleSubject, onClassClick, selectedClassId }) => (
  <div style={styles.sidebar}>
    <div style={styles.header}>
      <h2 style={styles.sidebarTitle}>Katalog Zajęć</h2>
      <span style={styles.subtitle}>{subjects.length} Przedmiotów</span>
    </div>

    <div style={styles.scrollArea}>
      {subjects.map(sub => {
        const isExpanded = expandedSubject === sub.id;
        
        return (
          <div key={sub.id} style={styles.subjectBox}>
            <div 
              onClick={() => onToggleSubject(sub.id)} 
              style={{
                ...styles.subjectHeader, 
                background: isExpanded ? 'rgba(162, 89, 255, 0.08)' : 'transparent',
                color: isExpanded ? '#a259ff' : 'rgba(255, 255, 255, 0.7)'
              }}
            >
              <span style={styles.subjectName}>{sub.name}</span>
              <span style={{
                ...styles.arrow,
                transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)'
              }}>›</span>
            </div>

            {isExpanded && (
              <div style={styles.classList}>
                {sub.classes.map(cls => {
                  const isSelected = selectedClassId === cls.id;

                  return (
                    <div 
                      key={`${sub.id}-${cls.id}`}
                      onClick={() => onClassClick(cls, sub.name)} 
                      style={{
                          ...styles.classItem, 
                          color: isSelected ? '#fff' : 'rgba(255, 255, 255, 0.4)',
                          background: isSelected ? 'rgba(255, 255, 255, 0.03)' : 'transparent'
                      }}
                    >
                      {isSelected && <div style={styles.activeIndicator} />}
                      Klasa {cls.number}{cls.sign}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  </div>
);

const styles = {
  sidebar: { 
    width: '300px', 
    borderRight: '1px solid rgba(255, 255, 255, 0.05)', 
    padding: '30px 15px', 
    backgroundColor: 'rgba(255, 255, 255, 0.01)',
    display: 'flex',
    flexDirection: 'column',
    height: 'auto'
  },
  header: {
    padding: '0 15px 25px 15px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    marginBottom: '20px'
  },
  sidebarTitle: { 
    fontSize: '0.8rem', 
    textTransform: 'uppercase', 
    letterSpacing: '2px', 
    color: 'rgba(255, 255, 255, 0.3)',
    margin: 0
  },
  subtitle: {
    fontSize: '0.7rem',
    color: 'rgba(255, 255, 255, 0.15)',
    fontWeight: '600'
  },
  scrollArea: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  subjectBox: { 
    borderRadius: '16px', 
    overflow: 'hidden', 
    transition: 'all 0.3s ease'
  },
  subjectHeader: { 
    padding: '16px 20px', 
    cursor: 'pointer', 
    fontWeight: '700', 
    display: 'flex', 
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '0.95rem',
    transition: 'all 0.2s ease'
  },
  subjectName: { letterSpacing: '-0.3px' },
  arrow: { 
    fontSize: '1.2rem', 
    fontWeight: '300', 
    transition: 'transform 0.3s ease',
    opacity: 0.5
  },
  classList: { 
    padding: '5px 0 10px 0',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px'
  },
  classItem: { 
    padding: '12px 20px 12px 40px', 
    cursor: 'pointer', 
    fontSize: '0.85rem',
    fontWeight: '500',
    position: 'relative',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center'
  },
  activeIndicator: {
    position: 'absolute',
    left: '20px',
    width: '4px',
    height: '4px',
    borderRadius: '50%',
    backgroundColor: '#a259ff',
    boxShadow: '0 0 10px #a259ff'
  }
};

export default SubjectsSidebar;