import React from 'react';

const StudentsGradeTable = ({ 
  selectedClass, students, isEditMode, setIsEditMode, 
  newGrades, setNewGrades, gradeDetails, setGradeDetails, 
  onSaveGrades, onStudentClick, onOpenTestModal, upcomingTests, onRemoveTest 
}) => {
  const isToday = (dateString) => new Date().toDateString() === new Date(dateString).toDateString();

  if (!selectedClass) return (
    <div style={styles.emptyState}>
      <span style={{fontSize: '2rem', opacity: 0.2}}>󰄛</span>
      <p>Wybierz jednostkę lekcyjną z panelu bocznego.</p>
    </div>
  );

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.meta}>
          <h1 style={styles.title}>{selectedClass.subjectName}</h1>
          <span style={styles.badge}>Klasa {selectedClass.number}{selectedClass.sign}</span>
        </div>
        <div style={styles.actions}>
          <button onClick={onOpenTestModal} style={styles.btnSecondary}>📝 Terminarz</button>
          <button 
            onClick={() => setIsEditMode(!isEditMode)} 
            style={isEditMode ? styles.btnDanger : styles.btnSuccess}
          >
            {isEditMode ? 'Anuluj' : '➕ Dodaj Oceny'}
          </button>
        </div>
      </div>

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Uczeń</th>
              <th style={styles.th}>Ewidencja Ocen</th>
              {isEditMode && <th style={{...styles.th, width: '80px'}}>Nowa</th>}
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id} style={styles.tr}>
                <td onClick={() => onStudentClick(s)} style={styles.studentCell}>
                  {s.firstName} {s.lastName}
                </td>
                <td style={styles.td}>
                  <div style={styles.gradesWrapper}>
                    {(s.grades || []).map((v, i) => (
                      <span key={i} style={styles.gradeBox}>{v}</span>
                    ))}
                  </div>
                </td>
                {isEditMode && (
                  <td style={styles.td}>
                    <input 
                      type="text" style={styles.smallInput} 
                      value={newGrades[s.id] || ''}
                      onChange={(e) => setNewGrades({...newGrades, [s.id]: e.target.value})}
                      autoFocus
                    />
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={styles.testSection}>
        <div style={styles.testGrid}>
          {upcomingTests?.map(test => (
            <div key={test.id} style={{
              ...styles.testCard, 
              borderColor: isToday(test.testDate) ? '#a259ff' : 'rgba(255,255,255,0.05)',
              background: isToday(test.testDate) ? 'rgba(162, 89, 255, 0.05)' : 'rgba(255,255,255,0.02)'
            }}>
              <div style={styles.testMeta}>
                <span style={{...styles.testDate, color: isToday(test.testDate) ? '#a259ff' : 'rgba(255,255,255,0.3)'}}>
                  {isToday(test.testDate) ? "DZISIAJ" : test.testDate}
                </span>
                <button onClick={() => onRemoveTest(test.id)} style={styles.delBtn}>✕</button>
              </div>
              <div style={styles.testTitle}>{test.name}</div>
            </div>
          ))}
        </div>
      </div>

      {isEditMode && (
        <div style={styles.formFooter}>
          <div style={styles.formRow}>
            <input type="text" placeholder="Kategoria" value={gradeDetails.category} onChange={e => setGradeDetails({...gradeDetails, category: e.target.value})} style={styles.input} />
            <input type="text" placeholder="Opis" value={gradeDetails.description} onChange={e => setGradeDetails({...gradeDetails, description: e.target.value})} style={styles.input} />
            <input type="number" placeholder="Waga" value={gradeDetails.weight} onChange={e => setGradeDetails({...gradeDetails, weight: e.target.value})} style={styles.smallInput} />
            <button onClick={onSaveGrades} style={styles.btnSave}>Zatwierdź Oceny</button>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { animation: 'fadeIn 0.4s ease' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '30px' },
  meta: { display: 'flex', flexDirection: 'column', gap: '8px' },
  title: { fontSize: '1.8rem', fontWeight: '800', margin: 0, letterSpacing: '-1px' },
  badge: { fontSize: '0.7rem', color: '#a259ff', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px' },
  actions: { display: 'flex', gap: '12px' },
  
  btnSuccess: { background: 'rgba(0, 255, 242, 0.1)', color: '#00fff2', border: '1px solid rgba(0, 255, 242, 0.2)', padding: '10px 20px', borderRadius: '12px', cursor: 'pointer', fontWeight: '700', fontSize: '0.85rem' },
  btnDanger: { background: 'rgba(255, 77, 79, 0.1)', color: '#ff4d4f', border: '1px solid rgba(255, 77, 79, 0.2)', padding: '10px 20px', borderRadius: '12px', cursor: 'pointer', fontWeight: '700', fontSize: '0.85rem' },
  btnSecondary: { background: 'rgba(255, 255, 255, 0.05)', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.1)', padding: '10px 20px', borderRadius: '12px', cursor: 'pointer', fontWeight: '700', fontSize: '0.85rem' },

  tableWrapper: { background: 'rgba(255,255,255,0.02)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { padding: '15px 25px', textAlign: 'left', fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid rgba(255,255,255,0.05)' },
  td: { padding: '12px 25px', borderBottom: '1px solid rgba(255,255,255,0.02)' },
  tr: { transition: 'background 0.2s' },
  studentCell: { color: '#fff', fontWeight: '600', cursor: 'pointer', padding: '12px 25px' },
  
  gradesWrapper: { display: 'flex', gap: '6px', flexWrap: 'wrap' },
  gradeBox: { background: 'rgba(255,255,255,0.05)', color: '#fff', padding: '4px 10px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: '700', border: '1px solid rgba(255,255,255,0.1)' },
  
  smallInput: { width: '50px', padding: '10px', background: 'rgba(0,0,0,0.3)', border: '1px solid #a259ff', borderRadius: '8px', color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  input: { padding: '10px 15px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: '#fff', fontSize: '0.9rem' },
  
  testSection: { marginTop: '25px' },
  testGrid: { display: 'flex', gap: '12px', flexWrap: 'wrap' },
  testCard: { padding: '15px 20px', borderRadius: '16px', minWidth: '180px', border: '1px solid', display: 'flex', flexDirection: 'column', gap: '4px' },
  testMeta: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  testDate: { fontSize: '0.65rem', fontWeight: '800', letterSpacing: '0.5px' },
  testTitle: { fontSize: '0.95rem', fontWeight: '600', color: '#fff' },
  delBtn: { background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.2)', cursor: 'pointer', fontSize: '12px' },

  formFooter: { marginTop: '25px', padding: '20px', background: 'rgba(162, 89, 255, 0.03)', borderRadius: '20px', border: '1px solid rgba(162, 89, 255, 0.1)' },
  formRow: { display: 'flex', gap: '15px', alignItems: 'center' },
  btnSave: { flex: 1, padding: '12px', background: '#a259ff', color: '#fff', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: '800' },
  emptyState: { textAlign: 'center', marginTop: '120px', color: 'rgba(255,255,255,0.2)', display: 'flex', flexDirection: 'column', gap: '10px' }
};

export default StudentsGradeTable;