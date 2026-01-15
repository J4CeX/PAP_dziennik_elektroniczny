import React from 'react';

const getField = (obj, ...keys) => {
  for (const k of keys) if (obj[k] !== undefined) return obj[k];
  return '';
};

const StudentsList = ({ groups, onDelete, onPasswordClick, onDeleteGroup, onMoveClick }) => {
  return (
    <div style={styles.mainWrapper}>
      {groups.map(({ className, tutor, students }) => (
        <section key={className} style={styles.glassSection}>
          {/* HEADER SEKCJI */}
          <div style={styles.header}>
            <div style={styles.headerTitleGroup}>
              <h3 style={styles.classTitle}>Klasa {className}</h3>
              <span style={styles.tutorLabel}>
                <span style={styles.tutorIcon}>󰔟</span> {tutor}
              </span>
            </div>
            <button 
                onClick={() => onDeleteGroup(className)}
                style={styles.deleteGroupBtn}
              >
                Usuń Moduł Klasy
              </button>
          </div>

          {/* TABELA UCZNIÓW */}
          <div style={{ overflowX: 'auto' }}>
            {students && students.length > 0 ? (
              <table style={styles.table}>
                <thead>
                  <tr style={styles.tableHeaderRow}>
                    <th style={styles.th}>ID</th>
                    <th style={styles.th}>Imię i Nazwisko</th>
                    <th style={styles.th}>Poświadczenia (Email)</th>
                    <th style={{...styles.th, textAlign: 'right'}}>Zarządzanie</th> 
                  </tr>
                </thead>
                <tbody>
                  {students.map((s) => {
                    const studentId = getField(s, 'id', 'studentId', 'student_id');
                    const userId = s.user?.id; 
                    const fullName = `${getField(s, 'firstName', 'first_name', 'name')} ${getField(s, 'lastName', 'last_name', 'surname')}`;

                    return (
                      <tr key={studentId} style={styles.tr}>
                        <td style={{...styles.td, color: 'rgba(255,255,255,0.4)', fontWeight: 'bold'}}>
                          #{studentId}
                        </td>
                        <td style={{...styles.td, color: '#fff', fontWeight: '500'}}>
                          {fullName}
                        </td>
                        
                        <td style={styles.td}>
                          {s.user?.email ? (
                            <span style={styles.emailBadge}>{s.user.email}</span>
                          ) : (
                            <span style={styles.noAccount}>Brak konta</span>
                          )}
                        </td>

                        <td style={{...styles.td, textAlign: 'right'}}>
                          <div style={styles.actionGroup}>
                            <button 
                              onClick={() => onMoveClick(studentId)}
                              style={styles.actionBtnMove}
                              title="Przenieś ucznia (Migracja)"
                            >
                              ⇄
                            </button>
                            <button 
                              onClick={() => onPasswordClick(userId)}
                              style={{
                                ...styles.actionBtnPass,
                                opacity: userId ? 1 : 0.3,
                                cursor: userId ? 'pointer' : 'not-allowed'
                              }}
                              title="Zmień hasło"
                              disabled={!userId} 
                            >
                              🔑
                            </button>
                            <button 
                              onClick={() => onDelete(studentId)}
                              style={styles.actionBtnDelete}
                              title="Usuń z systemu"
                            >
                              ✕
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <div style={styles.emptyContainer}>
                <span style={styles.emptyIcon}>󰅟</span>
                <p style={styles.emptyMessage}>Brak zarejestrowanych uczniów w tej jednostce.</p>
              </div>
            )}
          </div>
        </section>
      ))}
    </div>
  );
};

const styles = {
  mainWrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '25px',
    animation: 'fadeIn 0.5s ease'
  },
  glassSection: { 
    background: 'rgba(255, 255, 255, 0.02)', 
    borderRadius: '20px', 
    padding: '24px', 
    border: '1px solid rgba(255, 255, 255, 0.05)',
    transition: 'transform 0.3s ease'
  },
  header: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: '20px',
    paddingBottom: '15px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
  },
  headerTitleGroup: { display: 'flex', flexDirection: 'column', gap: '4px' },
  classTitle: { margin: 0, color: '#fff', fontSize: '1.4rem', letterSpacing: '-0.5px' },
  tutorLabel: { color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px' },
  tutorIcon: { color: '#6f42c1' },
  
  deleteGroupBtn: {
    padding: '8px 16px',
    backgroundColor: 'transparent',
    color: '#ff4d4f',
    border: '1px solid rgba(255, 77, 79, 0.2)',
    borderRadius: '10px',
    cursor: 'pointer',
    fontSize: '0.75rem',
    fontWeight: '600',
    transition: 'all 0.2s',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  },

  table: { width: '100%', borderCollapse: 'collapse' },
  tableHeaderRow: { textAlign: 'left' },
  th: { 
    padding: '12px 15px', 
    color: 'rgba(255,255,255,0.3)', 
    fontWeight: '700', 
    fontSize: '0.7rem', 
    textTransform: 'uppercase', 
    letterSpacing: '1px' 
  },
  tr: { 
    borderBottom: '1px solid rgba(255,255,255,0.02)',
    transition: 'background 0.2s ease',
    cursor: 'default'
  },
  td: { padding: '16px 15px', fontSize: '0.9rem' },
  
  emailBadge: {
    background: 'rgba(111, 66, 193, 0.1)',
    color: '#a259ff',
    padding: '4px 10px',
    borderRadius: '8px',
    fontSize: '0.85rem',
    border: '1px solid rgba(111, 66, 193, 0.2)'
  },
  noAccount: { color: 'rgba(255,255,255,0.2)', fontSize: '0.8rem', fontStyle: 'italic' },

  actionGroup: { display: 'flex', gap: '10px', justifyContent: 'flex-end' },
  
  actionBtnMove: {
    background: 'rgba(0, 255, 242, 0.05)',
    border: '1px solid rgba(0, 255, 242, 0.2)',
    color: '#00fff2',
    width: '34px', height: '34px',
    borderRadius: '10px',
    cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '1.2rem', // Rozmiar dla symbolu ⇄
    transition: 'all 0.2s ease'
  },
  
  actionBtnPass: {
    background: 'rgba(255, 193, 7, 0.05)',
    border: '1px solid rgba(255, 193, 7, 0.2)',
    color: '#ffc107',
    width: '34px', height: '34px',
    borderRadius: '10px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '1rem', // Rozmiar dla klucza 🔑
    transition: 'all 0.2s ease'
  },
  
  actionBtnDelete: {
    background: 'rgba(255, 77, 79, 0.1)',
    border: '1px solid rgba(255, 77, 79, 0.2)',
    color: '#ff4d4f',
    width: '34px', height: '34px',
    borderRadius: '10px',
    cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '1rem', // Rozmiar dla X
    fontWeight: 'bold',
    transition: 'all 0.2s ease'
  },

  emptyContainer: { 
    textAlign: 'center', 
    padding: '40px 0', 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center', 
    gap: '10px' 
  },
  emptyIcon: { fontSize: '2rem', color: 'rgba(255,255,255,0.1)' },
  emptyMessage: { color: 'rgba(255,255,255,0.2)', fontSize: '0.9rem' },
};

export default StudentsList;