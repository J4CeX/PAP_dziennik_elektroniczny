import React from 'react';

const SubjectTable = ({ subject }) => {
  return (
    <div style={{ margin: '30px 0', border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
      <div style={{ 
        backgroundColor: '#f8f9fa', 
        padding: '12px 15px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        borderBottom: '1px solid #ddd' 
      }}>
        <h3 style={{ margin: 0, color: '#333' }}>{subject.name}</h3>
        <span style={{ 
          backgroundColor: '#007bff', 
          color: 'white', 
          padding: '4px 12px', 
          borderRadius: '20px', 
          fontSize: '0.9em',
          fontWeight: 'bold'
        }}>
          Średnia: {subject.average.toFixed(2)}
        </span>
      </div>
      
      <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white' }}>
        <thead>
          <tr style={{ backgroundColor: '#e9ecef' }}>
            <th style={styles.th}>Ocena</th>
            <th style={styles.th}>Waga</th>
            <th style={styles.th}>Nauczyciel</th>
            {/* Pole Data/Kategoria zostawiamy jako opcjonalne, zależnie od tego co wysyła backend */}
          </tr>
        </thead>
        <tbody>
          {(subject.grades || []).map((grade) => (
            <tr key={grade.id} style={styles.tr}>
              <td style={{ ...styles.td, fontWeight: 'bold', color: getGradeColor(grade.grade) }}>
                {grade.grade}
              </td>
              <td style={styles.td}>{grade.weight}</td>
              <td style={styles.td}>{grade.teacher}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Funkcja pomocnicza do kolorowania ocen
const getGradeColor = (value) => {
  if (value <= 2) return '#dc3545'; // Czerwony (niedostateczny/dopuszczający)
  if (value >= 5) return '#28a745'; // Zielony (bardzo dobry/celujący)
  return '#333'; // Standardowy
};

const styles = {
  th: {
    padding: '12px 15px',
    textAlign: 'left',
    fontSize: '0.85em',
    textTransform: 'uppercase',
    color: '#666',
  },
  td: {
    padding: '12px 15px',
    borderTop: '1px solid #eee',
  },
  tr: {
    transition: 'background-color 0.2s',
    '&:hover': {
      backgroundColor: '#f8f9fa'
    }
  }
};

export default SubjectTable;