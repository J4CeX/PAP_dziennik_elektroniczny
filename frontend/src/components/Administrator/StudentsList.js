import React from 'react';

const getField = (obj, ...keys) => {
  for (const k of keys) if (obj[k] !== undefined) return obj[k];
  return '';
};

const StudentsList = ({ groups, onDelete }) => {
  return (
    <div>
      {groups.map(({ className, tutor, students }) => (
        <section key={className} style={styles.section}>
          <div style={styles.header}>
            <h3 style={styles.classTitle}>Klasa {className}</h3>
            <span style={styles.tutorLabel}>Wychowawca: <strong>{tutor}</strong></span>
          </div>

          <div style={{ overflowX: 'auto' }}>
            {students && students.length > 0 ? (
              <table style={styles.table}>
                <thead>
                  <tr style={styles.tableHeader}>
                    <th style={styles.th}>ID</th>
                    <th style={styles.th}>Imię</th>
                    <th style={styles.th}>Nazwisko</th>
                    <th style={styles.th}>Data urodzenia</th>
                    <th style={styles.th}>Akcje</th> 
                  </tr>
                </thead>
                <tbody>
                  {students.map((s) => (
                    <tr key={getField(s, 'id', 'studentId', 'student_id')} style={styles.tr}>
                      <td style={styles.td}>{getField(s, 'id', 'studentId', 'student_id')}</td>
                      <td style={styles.td}>{getField(s, 'firstName', 'first_name', 'name')}</td>
                      <td style={styles.td}>{getField(s, 'lastName', 'last_name', 'surname')}</td>
                      <td style={styles.td}>{getField(s, 'birthDate', 'dateOfBirth', 'date_of_birth') || '-'}</td>
                      <td style={styles.td}>
                        <button 
                          onClick={() => onDelete(getField(s, 'id', 'studentId', 'student_id'))}
                          style={styles.deleteBtn}
                        >
                          Usuń
                        </button>
                      </td>
                    </tr>
                  ))}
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
  deleteBtn: {
    padding: '4px 8px',
    backgroundColor: '#ff4d4f',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.8rem'
  }
};

export default StudentsList;