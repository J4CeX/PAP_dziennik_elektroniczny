import React, { useState, useEffect } from 'react';
import { teacherService } from '../../services/api';

const TeachersPanel = () => {
  const [teachers, setTeachers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadTeachers();
  }, []);

  const loadTeachers = () => {
    setIsLoading(true);
    teacherService.getAll()
      .then(response => {
        setTeachers(response.data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Błąd pobierania nauczycieli:", err);
        setIsLoading(false);
      });
  };

  if (isLoading) return <p>Ładowanie listy nauczycieli...</p>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3>Zarządzanie Nauczycielami</h3>
        <button style={styles.addBtn}>+ Dodaj Nauczyciela</button>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Imię i Nazwisko</th>
            <th style={styles.th}>Stopień/Tytuł</th>
            <th style={styles.th}>Płeć</th>
            <th style={styles.th}>Data urodzenia</th>
            <th style={styles.th}>Akcje</th>
          </tr>
        </thead>
        <tbody>
          {teachers.map(t => (
            <tr key={t.id} style={styles.tr}>
              <td style={styles.td}>{t.id}</td>
              <td style={styles.td}><strong>{t.name} {t.surname}</strong></td>
              <td style={styles.td}><span style={styles.degreeBadge}>{t.degree}</span></td>
              <td style={styles.td}>{t.gender}</td>
              <td style={styles.td}>{t.birthDate}</td>
              <td style={styles.td}>
                <button style={styles.editBtn}>Edytuj</button>
                <button style={styles.deleteBtn}>Usuń</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  container: { backgroundColor: '#fff', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  addBtn: { padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', padding: '12px', borderBottom: '2px solid #eee', color: '#666' },
  td: { padding: '12px', borderBottom: '1px solid #eee' },
  tr: { hover: { backgroundColor: '#f9f9f9' } },
  degreeBadge: { backgroundColor: '#e9ecef', padding: '4px 8px', borderRadius: '4px', fontSize: '0.85em' },
  editBtn: { marginRight: '5px', padding: '5px 10px', backgroundColor: '#ffc107', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  deleteBtn: { padding: '5px 10px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }
};

export default TeachersPanel;