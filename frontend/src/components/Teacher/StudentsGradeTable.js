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
  isAttendanceMode,
  setIsAttendanceMode,
  attendanceData,
  setAttendanceData,
  attendanceDate,
  setAttendanceDate,
  onSaveAttendance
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
          <p style={{color: '#666'}}>Zarządzanie klasą: {selectedClass.number + selectedClass.sign}</p>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button 
            onClick={() => setIsAttendanceMode(!isAttendanceMode)} 
            style={isAttendanceMode ? styles.cancelBtn : styles.attendanceBtn}
          >
            {isAttendanceMode ? 'Anuluj obecność' : '✅ Sprawdź obecność'}
          </button>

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

      {/* Pasek narzędzi obecności */}
      {isAttendanceMode && (
        <div style={styles.attendanceBar}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <label style={{ fontWeight: 'bold' }}>Data zajęć:</label>
            <input 
              type="date" 
              style={styles.dateInput}
              value={attendanceDate}
              onChange={(e) => setAttendanceDate(e.target.value)}
            />
            <span style={{ color: '#666', fontSize: '0.9em' }}>
              (Zaznacz uczniów obecnych na lekcji)
            </span>
          </div>
          <button onClick={onSaveAttendance} style={styles.saveAttendanceBtn}>
            Zapisz listę obecności
          </button>
        </div>
      )}

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Uczeń</th>
            <th style={styles.th}>Oceny</th>
            {isAttendanceMode && <th style={{...styles.th, textAlign: 'center'}}>Obecność</th>}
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

              {/* Kolumna Checkboxa Obecności */}
              {isAttendanceMode && (
                <td style={{...styles.td, textAlign: 'center'}}>
                  <input 
                    type="checkbox"
                    style={styles.checkbox}
                    checked={attendanceData[s.id] || false}
                    onChange={(e) => setAttendanceData({
                      ...attendanceData, 
                      [s.id]: e.target.checked
                    })}
                  />
                </td>
              )}

              {/* Kolumna Wpisywania Ocen */}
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
  emptyState: { textAlign: 'center', marginTop: '100px', color: '#888' }
};

export default StudentsGradeTable;