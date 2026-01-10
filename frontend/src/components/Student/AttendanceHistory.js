import React from 'react';

const AttendanceHistory = ({ history }) => {
  if (!history || history.length === 0) {
    return <p style={{ color: '#666' }}>Brak zarejestrowanych nieobecności.</p>;
  }

  return (
    <div style={{ marginTop: '30px' }}>
      <h2>Szczegółowa lista nieobecności</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
        <thead>
          <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
            <th style={styles.th}>Data</th>
            <th style={styles.th}>Przedmiot</th>
            <th style={styles.th}>Status</th>
          </tr>
        </thead>
        <tbody>
          {history.map((item) => (
            <tr key={item.id} style={styles.tr}>
              <td style={styles.td}>{item.date}</td>
              <td style={styles.td}>{item.subjectName}</td>
              <td style={{ ...styles.td, color: '#dc3545', fontWeight: 'bold' }}>Nieobecny</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
    th: { padding: '12px', textAlign: 'left' },
    td: { padding: '12px', borderBottom: '1px solid #eee' },
    tr: { transition: 'background-color 0.2s' }
};

export default AttendanceHistory;