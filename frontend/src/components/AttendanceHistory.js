import React from 'react';

// Funkcja do zwracania odpowiedniego stylu w zależności od typu zdarzenia
const getStyleByType = (type) => {
    switch (type) {
        case 'ABSENCE':
            return { color: '#dc3545', fontWeight: 'bold' };
        case 'LATE':
            return { color: '#ffc107', fontWeight: 'bold' };
        default:
            return {};
    }
};

const AttendanceHistory = ({ history }) => {
  if (!history || history.length === 0) {
    return <p>Brak zarejestrowanych nieobecności lub spóźnień.</p>;
  }

  return (
    <div style={{ marginTop: '30px' }}>
      <h2>Historia Nieobecności i Spóźnień</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f8f9fa' }}>
            <th style={styles.th}>Data</th>
            <th style={styles.th}>Przedmiot</th>
            <th style={styles.th}>Typ Zdarzenia</th>
            <th style={styles.th}>Status</th>
            <th style={styles.th}>Notatki</th>
          </tr>
        </thead>
        <tbody>
          {history.map((item) => (
            <tr key={item.id} style={styles.tr}>
              <td style={styles.td}>{item.date}</td>
              <td style={styles.td}>{item.subjectName}</td>
              <td style={{ ...styles.td, ...getStyleByType(item.type) }}>
                {item.type === 'ABSENCE' ? 'Nieobecność' : 'Spóźnienie'}
              </td>
              <td style={styles.td}>
                {/* Logika wyświetlania statusu */}
                {item.type === 'ABSENCE' 
                    ? (item.isExcused ? 'Usprawiedliwiona' : 'Nieusprawiedliwiona') 
                    : '—'}
              </td>
              <td style={styles.td}>{item.notes || 'Brak'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
    th: {
        padding: '12px 10px',
        textAlign: 'left',
    },
    td: {
        padding: '10px',
        borderTop: '1px solid #eee',
    },
    tr: {
        ':nth-child(even)': {
            backgroundColor: '#f2f2f2'
        }
    }
};

export default AttendanceHistory;