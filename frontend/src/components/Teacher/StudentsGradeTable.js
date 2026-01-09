import React from 'react';

const StudentsGradeTable = ({ 
  selectedClass, students, isEditMode, setIsEditMode, 
  newGrades, setNewGrades, gradeDetails, setGradeDetails, 
  onSaveGrades, onStudentClick, onOpenTestModal
}) => {
  if (!selectedClass) return (
    <div style={styles.emptyState}>
      <h2>Witaj w panelu zarządzania</h2>
      <p>Wybierz przedmiot i klasę z menu po lewej stronie.</p>
    </div>
  );

  return (
    <div>
      <div style={styles.contentHeader}>
        <div>
          <h1 style={{margin: 0}}>{selectedClass.subjectName}</h1>
          <p style={{color: '#666'}}>Zarządzanie ocenami: Klasa {selectedClass.number + selectedClass.sign}</p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={onOpenTestModal} style={styles.testBtn}>
            📝 Zaplanuj sprawdzian
          </button>
          
          <button onClick={() => setIsEditMode(!isEditMode)} style={isEditMode ? styles.cancelBtn : styles.addBtn}>
            {isEditMode ? 'Anuluj' : '➕ Dodaj ocenę wszystkim'}
          </button>
        </div>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Uczeń</th>
            <th style={styles.th}>Oceny</th>
            {isEditMode && <th style={styles.th}>Nowa ocena</th>}
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id} style={styles.tr}>
              <td onClick={() => onStudentClick(s)} style={styles.studentLink}>👤 {s.firstName} {s.lastName}</td>
              <td style={styles.td}>
                <div style={styles.gradesContainer}>
                  {(s.grades || []).map((gradeValue, index) => (
                    <span key={index} style={styles.gradeBadge}>
                      {gradeValue}
                    </span>
                  ))}
                </div>
              </td>
              {isEditMode && (
                <td style={styles.td}>
                  <input 
                    type="text" style={styles.input} 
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
        <div style={styles.formFooter}>
          <div style={styles.formRow}>
            <input type="text" placeholder="Kategoria" value={gradeDetails.category} onChange={e => setGradeDetails({...gradeDetails, category: e.target.value})} />
            <input type="text" placeholder="Opis" value={gradeDetails.description} onChange={e => setGradeDetails({...gradeDetails, description: e.target.value})} />
            <input type="number" placeholder="Waga" value={gradeDetails.weight} onChange={e => setGradeDetails({...gradeDetails, weight: e.target.value})} />
          </div>
          <button onClick={onSaveGrades} style={styles.saveBtn}>Zapisz oceny</button>
        </div>
      )}
    </div>
  );
};

const styles = {
  contentHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '20px' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { padding: '12px', borderBottom: '2px solid #ddd', textAlign: 'left', backgroundColor: '#fafafa' },
  td: { padding: '12px', borderBottom: '1px solid #eee' },
  studentLink: { padding: '12px', color: '#007bff', cursor: 'pointer', fontWeight: '500', borderBottom: '1px solid #eee' },
  gradesContainer: { display: 'flex', gap: '5px' },
  badge: { backgroundColor: '#f0f4f8', padding: '2px 8px', borderRadius: '4px', fontSize: '0.9em' },
  input: { width: '40px', padding: '5px', textAlign: 'center', border: '1px solid #007bff' },
  addBtn: { backgroundColor: '#28a745', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '4px', cursor: 'pointer' },
  cancelBtn: { backgroundColor: '#6c757d', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '4px', cursor: 'pointer' },
  formFooter: { marginTop: '20px', padding: '20px', backgroundColor: '#f0f7ff', borderRadius: '8px' },
  formRow: { display: 'flex', gap: '10px', marginBottom: '10px' },
  saveBtn: { width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  emptyState: { textAlign: 'center', marginTop: '100px', color: '#888' },
  testBtn: { 
    backgroundColor: '#6f42c1', 
    color: 'white', 
    border: 'none', 
    padding: '10px 15px', 
    borderRadius: '4px', 
    cursor: 'pointer',
    fontWeight: '500' 
  },
};

export default StudentsGradeTable;