import React from 'react';

const getField = (obj, ...keys) => {
  for (const k of keys) if (obj[k] !== undefined) return obj[k];
  return '';
};

const StudentsList = ({ groups, onDelete, onPasswordClick, onDeleteGroup, onMoveClick}) => {
  return (
    <div>
      {groups.map(({ className, tutor, students }) => (
        <section key={className} style={styles.section}>
          <div style={styles.header}>
            <h3 style={styles.classTitle}>Klasa {className}</h3>
            <span style={styles.tutorLabel}>Wychowawca: <strong>{tutor}</strong></span>
            <button 
                onClick={() => onDeleteGroup(className)}
                style={styles.deleteGroupBtn}
                title="Usuń pustą klasę"
              >
                Usuń Klasę
              </button>
          </div>

          <div style={{ overflowX: 'auto' }}>
            {students && students.length > 0 ? (
              <table style={styles.table}>
                <thead>
                  <tr style={styles.tableHeader}>
                    <th style={styles.th}>ID</th>
                    <th style={styles.th}>Imię</th>
                    <th style={styles.th}>Nazwisko</th>
                    <th style={styles.th}>Email (Login)</th>
                    <th style={{...styles.th, textAlign: 'right'}}>Akcje</th> 
                  </tr>
                </thead>
                <tbody>
                  {students.map((s) => {
                    const studentId = getField(s, 'id', 'studentId', 'student_id');
                    const userId = s.user?.id; 

                    return (
                      <tr key={studentId} style={styles.tr}>
                        <td style={styles.td}>{studentId}</td>
                        <td style={styles.td}>{getField(s, 'firstName', 'first_name', 'name')}</td>
                        <td style={styles.td}>{getField(s, 'lastName', 'last_name', 'surname')}</td>
                        
                        <td style={{...styles.td, color: '#007bff', fontWeight: '500'}}>
                          {s.user?.email || <span style={{color: '#ccc'}}>Brak konta</span>}
                        </td>

                        <td style={{...styles.td, textAlign: 'right'}}>
                          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                            <button 
                              onClick={() => onMoveClick(studentId)}
                              style={styles.moveBtn}
                              title="Przenieś do innej klasy"
                            >
                              🔄
                            </button>
                            <button 
                              onClick={() => onPasswordClick(userId)}
                              style={styles.passwordBtn}
                              title="Zmień hasło"
                              disabled={!userId} 
                            >
                              🔑
                            </button>

                            <button 
                              onClick={() => onDelete(studentId)}
                              style={styles.deleteBtn}
                            >
                              Usuń
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <p style={styles.emptyMessage}>Brak uczniów przypisanych do tej klasy.</p>
            )}
          </div>
        </section>
      ))}
    </div>
  );
};

const styles = {
  section: { 
    marginBottom: 32, 
    backgroundColor: '#fff', 
    borderRadius: '8px', 
    padding: '16px', 
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)' 
  },
  header: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    borderBottom: '2px solid #f0f0f0', 
    paddingBottom: '8px', 
    marginBottom: '12px' 
  },
  classTitle: { margin: 0, color: '#333' },
  tutorLabel: { color: '#666', fontSize: '0.9rem' },
  table: { width: '100%', borderCollapse: 'collapse' },
  tableHeader: { textAlign: 'left', backgroundColor: '#fafafa' },
  th: { padding: '12px 8px', color: '#888', fontWeight: '600', fontSize: '0.85rem', textTransform: 'uppercase' },
  tr: { borderBottom: '1px solid #f0f0f0' },
  td: { padding: '12px 8px', color: '#444' },
  emptyMessage: { color: '#999', fontStyle: 'italic', padding: '10px 0' },
  passwordBtn: {
    padding: '4px 8px',
    backgroundColor: '#ffc107',
    color: '#000',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    opacity: (props) => props.disabled ? 0.5 : 1
  },
  deleteBtn: {
    padding: '4px 8px',
    backgroundColor: '#ff4d4f',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.8rem'
  },
  deleteGroupBtn: {
    padding: '5px 10px',
    backgroundColor: '#fff',
    color: '#dc3545',
    border: '1px solid #dc3545',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    transition: 'all 0.2s'
  },
  moveBtn: {
    padding: '4px 8px',
    backgroundColor: '#17a2b8',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem'
  },
};

export default StudentsList;