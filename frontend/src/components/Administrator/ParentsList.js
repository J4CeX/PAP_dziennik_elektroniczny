import React from 'react';

const ParentList = ({ parents, onDelete, onPasswordClick }) => {
  return (
    <div style={listStyles.wrapper}>
      <table style={listStyles.table}>
        <thead>
          <tr>
            <th style={listStyles.th}>ID</th>
            <th style={listStyles.th}>Dane Opiekuna</th>
            <th style={listStyles.th}>Poświadczenia</th>
            <th style={listStyles.th}>Wiek/Płeć</th>
            <th style={{...listStyles.th, textAlign: 'right'}}>Zarządzanie</th>
          </tr>
        </thead>
        <tbody>
          {parents.map((parent) => (
            <tr key={parent.id} style={listStyles.tr}>
              <td style={{...listStyles.td, color: 'rgba(255,255,255,0.3)', fontWeight: 'bold'}}>#{parent.id}</td>
              <td style={listStyles.td}>
                <div style={{color: '#fff', fontWeight: '600'}}>{parent.name} {parent.surname}</div>
                <div style={{fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)'}}>{parent.birthDate}</div>
              </td>

              <td style={listStyles.td}>
                <span style={listStyles.emailText}>{parent.user?.email || 'Brak konta'}</span>
              </td>

              <td style={listStyles.td}>
                <span style={listStyles.genderBadge}>
                  {parent.gender === 'Female' ? 'Kobieta' : 'Mężczyzna'}
                </span>
              </td>

              <td style={listStyles.td}>
                <div style={listStyles.actionGroup}>
                  <button
                    onClick={() => onPasswordClick(parent.user?.id)}
                    style={listStyles.passBtn}
                    title="Resetuj hasło"
                  >
                    🔑
                  </button>
                  <button
                    onClick={() => onDelete(parent.id)}
                    style={listStyles.delBtn}
                    title="Usuń rodzica"
                  >
                    ✕
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {parents.length === 0 && (
            <tr>
              <td colSpan="5" style={listStyles.emptyCell}>
                System nie wykrył zarejestrowanych opiekunów.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

const listStyles = {
  wrapper: {
    background: 'rgba(255,255,255,0.02)',
    borderRadius: '24px',
    border: '1px solid rgba(255,255,255,0.05)',
    overflow: 'hidden'
  },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left' },
  th: { 
    padding: '15px 20px', 
    color: 'rgba(255,255,255,0.3)', 
    fontSize: '0.75rem', 
    textTransform: 'uppercase', 
    letterSpacing: '1px',
    borderBottom: '1px solid rgba(255,255,255,0.05)'
  },
  tr: { borderBottom: '1px solid rgba(255,255,255,0.02)', transition: 'background 0.2s ease' },
  td: { padding: '18px 20px', fontSize: '0.9rem' },
  
  emailText: { color: '#a259ff', fontWeight: '500' },
  genderBadge: { 
    padding: '4px 10px', background: 'rgba(255,255,255,0.05)', 
    borderRadius: '8px', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' 
  },

  actionGroup: { display: 'flex', gap: '10px', justifyContent: 'flex-end' },
  passBtn: { 
    background: 'rgba(255, 193, 7, 0.05)', border: '1px solid rgba(255, 193, 7, 0.2)', 
    color: '#ffc107', width: '34px', height: '34px', borderRadius: '10px', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center'
  },
  delBtn: { 
    background: 'rgba(220, 53, 69, 0.1)', border: '1px solid rgba(220, 53, 69, 0.2)', 
    color: '#ff4d4d', width: '34px', height: '34px', borderRadius: '10px', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center'
  },
  emptyCell: { textAlign: 'center', padding: '40px', color: 'rgba(255,255,255,0.2)', fontSize: '0.9rem' }
};

export default ParentList;