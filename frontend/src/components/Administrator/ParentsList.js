import React from 'react';

const ParentList = ({ parents, onDelete, onPasswordClick }) => {
  return (
    <div style={listStyles.container}>
      <table style={listStyles.table}>
        <thead>
          <tr style={listStyles.headerRow}>
            <th>ID</th>
            <th>Imię i Nazwisko</th>
            <th>Email</th>
            <th>Płeć</th>
            <th>Data urodzenia</th>
            <th>Akcje</th>
          </tr>
        </thead>
        <tbody>
          {parents.map((parent) => (
            <tr key={parent.id} style={listStyles.row}>
              <td>{parent.id}</td>
              <td><strong>{parent.name} {parent.surname}</strong></td>

              <td>{parent.user?.email || 'Brak maila'}</td>

              <td>{parent.gender === 'Female' ? 'Kobieta' : 'Mężczyzna'}</td>

              <td>{parent.birthDate}</td>

              <td style={listStyles.actions}>
                <button
                  onClick={() => onPasswordClick(parent.user?.id)}
                  style={listStyles.passBtn}
                >
                  Hasło
                </button>
                <button
                  onClick={() => onDelete(parent.id)}
                  style={listStyles.delBtn}
                >
                  Usuń
                </button>
              </td>
            </tr>
          ))}
          {parents.length === 0 && (
            <tr>
              <td colSpan="6" style={{ textAlign: 'center', padding: '20px' }}>
                Brak zarejestrowanych rodziców.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

const listStyles = {
  container: { marginTop: '20px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left' },
  headerRow: { backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' },
  row: { borderBottom: '1px solid #eee' },
  actions: { display: 'flex', gap: '8px', padding: '10px' },
  passBtn: { padding: '5px 10px', backgroundColor: '#ffc107', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' },
  delBtn: { padding: '5px 10px', backgroundColor: '#dc3545', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }
};

export default ParentList;