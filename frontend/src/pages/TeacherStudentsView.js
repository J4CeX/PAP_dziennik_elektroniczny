import React, { useState, useEffect } from 'react';
import { fetchTeacherSubjects, fetchClassStudents, saveMultipleGrades } from '../services/mockTeacherClassesApi';
import { useAuth } from '../context/AuthContext';

const TeacherStudentsView = () => {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [expandedSubject, setExpandedSubject] = useState(null);
  const [selectedClass, setSelectedClass] = useState(null); // Obiekt { id, sign, subjectName }
  const [students, setStudents] = useState([]);
  
  // Tryb dodawania ocen
  const [isEditMode, setIsEditMode] = useState(false);
  const [newGrades, setNewGrades] = useState({}); // Mapa { studentId: value }
  const [gradeDetails, setGradeDetails] = useState({ description: '', weight: 1, category: '' });

  useEffect(() => {
    fetchTeacherSubjects(user.id).then(setSubjects);
  }, [user.id]);

  const handleClassClick = (cls, subjectName) => {
    setSelectedClass({ ...cls, subjectName });
    fetchClassStudents(cls.id).then(setStudents);
    setIsEditMode(false);
    setNewGrades({});
  };

  const handleSave = async () => {
    if (!gradeDetails.description || !gradeDetails.category) {
      alert("Proszę uzupełnić opis i kategorię oceny!");
      return;
    }

    const toSave = Object.entries(newGrades)
      .filter(([_, value]) => value !== '')
      .map(([studentId, value]) => ({
        studentId,
        value,
        ...gradeDetails,
        date: new Date().toISOString().split('T')[0]
      }));

    if (toSave.length === 0) {
      alert("Nie wpisano żadnych ocen.");
      return;
    }

    await saveMultipleGrades(toSave);
    alert("Oceny zostały zapisane!");
    setIsEditMode(false);
    // Odświeżamy listę uczniów (w realnej apce pobralibyśmy nowe dane)
    fetchClassStudents(selectedClass.id).then(setStudents);
  };

  return (
    <div style={styles.page}>
      {/* LEWA KOLUMNA: Lista przedmiotów i klas */}
      <div style={styles.sidebar}>
        <h2>Przedmioty</h2>
        {subjects.map(sub => (
          <div key={sub.id} style={styles.subjectBox}>
            <div onClick={() => setExpandedSubject(expandedSubject === sub.id ? null : sub.id)} style={styles.subjectHeader}>
              {sub.name}
            </div>
            {expandedSubject === sub.id && (
              <div style={styles.classList}>
                {sub.classes.map(cls => (
                  <div key={cls.id} onClick={() => handleClassClick(cls, sub.name)} style={styles.classItem}>
                    Klasa {cls.sign}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* PRAWA KOLUMNA: Lista uczniów i oceny */}
      <div style={styles.mainContent}>
        {selectedClass ? (
          <div>
            <div style={styles.contentHeader}>
              <h2>{selectedClass.subjectName} - Klasa {selectedClass.sign}</h2>
              <button 
                onClick={() => setIsEditMode(!isEditMode)} 
                style={isEditMode ? styles.cancelBtn : styles.addBtn}
              >
                {isEditMode ? 'Anuluj' : 'Dodaj ocenę wszystkim'}
              </button>
            </div>

            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Uczeń</th>
                  <th>Oceny</th>
                  {isEditMode && <th>Nowa ocena</th>}
                </tr>
              </thead>
              <tbody>
                {students.map(s => (
                  <tr key={s.id}>
                    <td>{s.firstName} {s.lastName}</td>
                    <td>
                      <div style={styles.gradesContainer}>
                        {s.grades.map(g => (
                          <span key={g.id} title={g.category} style={styles.gradeBadge}>{g.value}</span>
                        ))}
                      </div>
                    </td>
                    {isEditMode && (
                      <td>
                        <input 
                          type="text" 
                          style={styles.smallInput} 
                          placeholder="np. 5"
                          value={newGrades[s.id] || ''}
                          onChange={(e) => setNewGrades({...newGrades, [s.id]: e.target.value})}
                        />
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>

            {isEditMode && (
              <div style={styles.editFooter}>
                <h3>Szczegóły nowej oceny</h3>
                <div style={styles.inputGroup}>
                  <input type="text" placeholder="Opis (np. Sprawdzian dział 1)" value={gradeDetails.description} onChange={e => setGradeDetails({...gradeDetails, description: e.target.value})} />
                  <input type="number" placeholder="Waga" value={gradeDetails.weight} onChange={e => setGradeDetails({...gradeDetails, weight: e.target.value})} />
                  <input type="text" placeholder="Kategoria (np. Sprawdzian)" value={gradeDetails.category} onChange={e => setGradeDetails({...gradeDetails, category: e.target.value})} />
                </div>
                <button onClick={handleSave} style={styles.saveBtn}>Zapisz wszystkie oceny</button>
              </div>
            )}
          </div>
        ) : (
          <div style={styles.emptyState}>Wybierz klasę z menu po lewej, aby zarządzać ocenami.</div>
        )}
      </div>
    </div>
  );
};

const styles = {
  page: { display: 'flex', gap: '20px', padding: '20px' },
  sidebar: { width: '250px', borderRight: '1px solid #ddd', paddingRight: '20px' },
  mainContent: { flex: 1 },
  subjectBox: { marginBottom: '10px', border: '1px solid #eee' },
  subjectHeader: { padding: '10px', backgroundColor: '#f0f0f0', cursor: 'pointer', fontWeight: 'bold' },
  classList: { padding: '5px' },
  classItem: { padding: '8px', cursor: 'pointer', borderBottom: '1px solid #eee' },
  contentHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  table: { width: '100%', borderCollapse: 'collapse' },
  gradeBadge: { padding: '4px 8px', backgroundColor: '#e7f3ff', marginRight: '5px', borderRadius: '4px', border: '1px solid #b3d7ff' },
  addBtn: { padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  cancelBtn: { padding: '10px 20px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  saveBtn: { marginTop: '15px', padding: '12px 30px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  smallInput: { width: '50px', padding: '5px', textAlign: 'center' },
  editFooter: { marginTop: '30px', padding: '20px', backgroundColor: '#f8f9fa', border: '1px solid #007bff', borderRadius: '8px' },
  inputGroup: { display: 'flex', gap: '10px', marginTop: '10px' },
  emptyState: { textAlign: 'center', marginTop: '50px', color: '#888' },
  gradesContainer: { display: 'flex', flexWrap: 'wrap', gap: '5px' }
};

export default TeacherStudentsView;