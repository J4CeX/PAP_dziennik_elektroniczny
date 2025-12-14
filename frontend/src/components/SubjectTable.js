import React from 'react';

// Prosty komponent do wyświetlania pojedynczej tabeli ocen
const SubjectTable = ({ subject }) => {
  return (
    <div style={{ margin: '20px 0', border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden' }}>
      <h3 style={{ 
        backgroundColor: '#f8f9fa', 
        padding: '10px 15px', 
        margin: 0, 
        borderBottom: '1px solid #ddd' 
      }}>
        {subject.name}
      </h3>
      
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#e9ecef' }}>
            <th style={styles.th}>Ocena</th>
            <th style={styles.th}>Waga</th>
            <th style={styles.th}>Kategoria</th>
            <th style={styles.th}>Data</th>
          </tr>
        </thead>
        <tbody>
          {subject.grades.map((grade) => (
            <tr key={grade.id} style={styles.tr}>
              <td style={styles.td}>{grade.value}</td>
              <td style={styles.td}>{grade.weight}</td>
              <td style={styles.td}>{grade.category}</td>
              <td style={styles.td}>{grade.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Podstawowe style dla tabeli
const styles = {
    th: {
        padding: '10px',
        textAlign: 'left',
    },
    td: {
        padding: '10px',
        borderTop: '1px solid #eee',
    },
    tr: {
        // Styl dla wierszy, aby były naprzemiennie kolorowane
        ':nth-child(even)': {
            backgroundColor: '#f2f2f2'
        }
    }
};

export default SubjectTable;