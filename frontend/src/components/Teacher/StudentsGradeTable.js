import React from 'react';

const StudentsGradeTable = ({ 
  selectedClass, 
  students, 
  isEditMode, 
  setIsEditMode, 
  newGrades, 
  setNewGrades, 
  gradeDetails, 
  setGradeDetails, 
  onSaveGrades, 
  onStudentClick, 
  onOpenTestModal,
  upcomingTests,
  onRemoveTest
}) => {
  const isToday = (dateString) => {
      const today = new Date();
      const testDate = new Date(dateString);
      return today.toDateString() === testDate.toDateString();
    };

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
          <p style={{color: '#666'}}>Zarządzanie klasą: {selectedClass.number + selectedClass.sign}</p>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>

          <button onClick={onOpenTestModal} style={styles.testBtn}>
            📝 Zaplanuj sprawdzian
          </button>
          
          <button 
            onClick={() => setIsEditMode(!isEditMode)} 
            style={isEditMode ? styles.cancelBtn : styles.addBtn}
          >
            {isEditMode ? 'Anuluj oceny' : '➕ Dodaj oceny'}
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
              <td onClick={() => onStudentClick(s)} style={styles.studentLink}>
                👤 {s.firstName} {s.lastName}
              </td>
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
      
      <div style={styles.testSection}>
        <h3 style={styles.testHeader}>📅 Zaplanowane sprawdziany dla tej klasy</h3>
        {upcomingTests && upcomingTests.length > 0 ? (
          <div style={styles.testGrid}>
            {upcomingTests.map(test => (
              <div 
                key={test.id} 
                style={{
                  ...styles.testCard, 
                  backgroundColor: isToday(test.testDate) ? '#e9dffc' : '#f8f4ff', // Punkt 3: Ciemniejszy fiolet na dziś
                  borderColor: isToday(test.testDate) ? '#6f42c1' : '#e1d5f5'
                }}
              >
                {/* Punkt 1: Przycisk X */}
                <button 
                  onClick={() => onRemoveTest(test.id)} 
                  style={styles.deleteTestBtn}
                  title="Usuń sprawdzian"
                >
                  ×
                </button>

                <div style={styles.testDate}>
                  {isToday(test.testDate) ? "DZISIAJ" : new Date(test.testDate).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long' })}
                </div>
                <div style={styles.testTitle}>{test.name}</div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: '#888', fontStyle: 'italic' }}>Brak zaplanowanych sprawdzianów w najbliższym czasie.</p>
        )}
      </div>

      {isEditMode && (
        <div style={styles.formFooter}>
          <h4 style={{marginTop: 0, marginBottom: '15px'}}>Szczegóły nowej oceny</h4>
          <div style={styles.formRow}>
            <input type="text" placeholder="Kategoria" value={gradeDetails.category} onChange={e => setGradeDetails({...gradeDetails, category: e.target.value})} />
            <input type="text" placeholder="Opis" value={gradeDetails.description} onChange={e => setGradeDetails({...gradeDetails, description: e.target.value})} />
            <input type="number" placeholder="Waga" value={gradeDetails.weight} onChange={e => setGradeDetails({...gradeDetails, weight: e.target.value})} />
          </div>
          <button onClick={onSaveGrades} style={styles.saveBtn}>Zapisz oceny dla wszystkich</button>
        </div>
      )}
    </div>
  );
};

const styles = {
  contentHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '20px', alignItems: 'center' },
  table: { width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' },
  th: { padding: '15px', borderBottom: '2px solid #eee', textAlign: 'left', backgroundColor: '#fcfcfc', color: '#444', fontWeight: 'bold' },
  td: { padding: '12px 15px', borderBottom: '1px solid #eee' },
  studentLink: { padding: '12px 15px', color: '#007bff', cursor: 'pointer', fontWeight: '500', borderBottom: '1px solid #eee', transition: '0.2s' },
  gradesContainer: { display: 'flex', gap: '5px', flexWrap: 'wrap' },
  gradeBadge: { backgroundColor: '#f0f4f8', padding: '3px 10px', borderRadius: '6px', fontSize: '0.9em', border: '1px solid #d1d9e0', fontWeight: 'bold' },
  input: { width: '45px', padding: '6px', textAlign: 'center', border: '2px solid #007bff', borderRadius: '4px' },
  addBtn: { backgroundColor: '#28a745', color: 'white', border: 'none', padding: '10px 18px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
  cancelBtn: { backgroundColor: '#6c757d', color: 'white', border: 'none', padding: '10px 18px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
  testBtn: { backgroundColor: '#6f42c1', color: 'white', border: 'none', padding: '10px 18px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
  attendanceBtn: { backgroundColor: '#17a2b8', color: 'white', border: 'none', padding: '10px 18px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
  attendanceBar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#e1f5fe', padding: '15px 20px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #b3e5fc' },
  dateInput: { padding: '8px', borderRadius: '5px', border: '1px solid #81d4fa', outline: 'none' },
  saveAttendanceBtn: { backgroundColor: '#0288d1', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
  checkbox: { width: '20px', height: '20px', cursor: 'pointer' },
  formFooter: { marginTop: '25px', padding: '20px', backgroundColor: '#f0f7ff', borderRadius: '10px', border: '1px solid #cce5ff' },
  formRow: { display: 'flex', gap: '12px', marginBottom: '15px' },
  saveBtn: { width: '100%', padding: '12px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem' },
  emptyState: { textAlign: 'center', marginTop: '100px', color: '#888' },
  testSection: {
    marginTop: '30px',
    padding: '20px',
    backgroundColor: '#fff',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
  },
  testHeader:{
    marginTop: 0,
    marginBottom: '15px',
    fontSize: '1.1rem',
    color: '#333',
    borderBottom: '2px solid #6f42c1',
    display: 'inline-block',
    paddingBottom: '5px'
  },
  testGrid:{
    display: 'flex',
    gap: '15px',
    flexWrap: 'wrap'
  },
  testCard: {
    position: 'relative',
    border: '1px solid #e1d5f5',
    borderRadius: '8px',
    padding: '12px 15px',
    minWidth: '200px',
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
    transition: 'all 0.2s'
  },
  deleteTestBtn: {
    position: 'absolute',
    top: '5px',
    right: '8px',
    border: 'none',
    background: 'transparent',
    color: '#6f42c1',
    fontSize: '18px',
    cursor: 'pointer',
    fontWeight: 'bold',
    padding: '0 5px'
  },
  testDate: {
    fontSize: '0.85rem',
    fontWeight: 'bold',
    color: '#6f42c1',
    textTransform: 'uppercase'
  },
  testTitle: {
    fontSize: '1rem',
    fontWeight: '500',
    color: '#333'
  }
};

export default StudentsGradeTable;