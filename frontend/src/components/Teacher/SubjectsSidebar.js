import React from 'react';

const SubjectsSidebar = ({ subjects, expandedSubject, onToggleSubject, onClassClick, selectedClassId }) => (
  <div style={styles.sidebar}>
    <h2 style={styles.sidebarTitle}>Moje Przedmioty</h2>
    {subjects.map(sub => (
      <div key={sub.id} style={styles.subjectBox}>
        <div 
          onClick={() => onToggleSubject(sub.id)} 
          style={{...styles.subjectHeader, backgroundColor: expandedSubject === sub.id ? '#e7f3ff' : '#f8f9fa'}}
        >
          <span>{expandedSubject === sub.id ? '📂' : '📁'} {sub.name}</span>
        </div>
        {expandedSubject === sub.id && (
          <div style={styles.classList}>
            {sub.classes.map(cls => {
              const isActuallySelected = selectedClassId === cls.id && expandedSubject === sub.id;

              return (
                <div 
                  key={`${sub.id}-${cls.id}`}
                  onClick={() => onClassClick(cls, sub.name)} 
                  style={{
                      ...styles.classItem, 
                      backgroundColor: isActuallySelected ? '#007bff' : 'transparent',
                      color: isActuallySelected ? 'white' : 'black'
                  }}
                >
                  Klasa {cls.number + cls.sign}
                </div>
              );
            })}
          </div>
        )}
      </div>
    ))}
  </div>
);

const styles = {
  sidebar: { width: '280px', borderRight: '1px solid #eee', padding: '20px', backgroundColor: '#fcfcfc' },
  sidebarTitle: { fontSize: '1.2em', marginBottom: '20px', color: '#333' },
  subjectBox: { marginBottom: '8px', borderRadius: '6px', overflow: 'hidden', border: '1px solid #eee' },
  subjectHeader: { padding: '12px 15px', cursor: 'pointer', fontWeight: 'bold', display: 'flex', justifyContent: 'space-between' },
  classList: { backgroundColor: '#fff' },
  classItem: { padding: '10px 30px', cursor: 'pointer', borderBottom: '1px solid #f9f9f9', fontSize: '0.95em' },
};

export default SubjectsSidebar;