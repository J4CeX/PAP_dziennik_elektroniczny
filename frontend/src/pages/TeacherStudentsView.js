import React, { useState, useEffect } from 'react';
import { fetchTeacherSubjects } from '../services/mockTeacherClassesApi';
import { useAuth } from '../context/AuthContext';

const TeacherStudentsView = () => {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [expandedSubject, setExpandedSubject] = useState(null); // Przechowuje ID rozwiniętego przedmiotu
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchTeacherSubjects(user.id)
      .then(data => setSubjects(data))
      .finally(() => setIsLoading(false));
  }, [user.id]);

  const toggleSubject = (id) => {
    // Jeśli klikniemy w już rozwinięty, to go zwijamy (null), w przeciwnym razie ustawiamy nowy ID
    setExpandedSubject(expandedSubject === id ? null : id);
  };

  if (isLoading) return <div style={{ padding: '20px' }}>Ładowanie przedmiotów...</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>👨‍🏫 Zarządzaj uczniami</h1>
      <p>Wybierz przedmiot, a następnie klasę, aby zarządzać ocenami i frekwencją.</p>

      <div style={styles.container}>
        {subjects.map(subject => (
          <div key={subject.id} style={styles.subjectCard}>
            {/* Nagłówek przedmiotu */}
            <div 
              style={styles.subjectHeader} 
              onClick={() => toggleSubject(subject.id)}
            >
              <span style={styles.subjectName}>📘 {subject.name}</span>
              <span>{expandedSubject === subject.id ? '▲' : '▼'}</span>
            </div>

            {/* Rozwijana lista klas */}
            {expandedSubject === subject.id && (
              <div style={styles.classList}>
                {subject.classes.map(cls => (
                  <div 
                    key={cls.id} 
                    style={styles.classItem}
                    onClick={() => alert(`Wybrano klasę ${cls.sign}. Tu wkrótce pojawi się lista uczniów.`)}
                  >
                    <span>Klasa <strong>{cls.sign}</strong></span>
                    <span style={styles.studentBadge}>{cls.studentCount} uczniów</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: { marginTop: '20px' },
  subjectCard: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    marginBottom: '10px',
    backgroundColor: '#fff',
    overflow: 'hidden'
  },
  subjectHeader: {
    padding: '15px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    cursor: 'pointer',
    backgroundColor: '#f8f9fa',
    fontWeight: 'bold'
  },
  subjectName: { fontSize: '1.1em' },
  classList: {
    padding: '10px 20px',
    backgroundColor: '#fff',
    borderTop: '1px solid #eee'
  },
  classItem: {
    padding: '12px',
    borderBottom: '1px solid #f0f0f0',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    cursor: 'pointer',
    transition: 'background 0.2s',
    ':hover': { backgroundColor: '#f0f7ff' } // Uwaga: w inline styles :hover nie działa tak prosto, ale to tylko poglądowe
  },
  studentBadge: {
    backgroundColor: '#e7f3ff',
    color: '#007bff',
    padding: '4px 8px',
    borderRadius: '12px',
    fontSize: '0.85em'
  }
};

export default TeacherStudentsView;