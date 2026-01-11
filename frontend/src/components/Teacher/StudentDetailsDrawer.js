import React, { useState } from 'react';

const StudentDetailsDrawer = ({ student, onClose, remarkInput, onRemarkChange, onAddRemark }) => {
  const [remarkType, setRemarkType] = useState('Negatywna');

  if (!student) return null;

  const getRemarkBgColor = (type) => {
    if (type === 'Pozytywna') return '#d4edda'; 
    if (type === 'Negatywna') return '#f8d7da'; 
    return '#fff9e6'; 
  };

  const getRemarkBorderColor = (type) => {
    return type === 'Pozytywna' ? '#28a745' : '#dc3545';
  };

  const handleAddClick = () => {
    onAddRemark(remarkType); 
  };

  return (
    <div style={styles.drawer}>
      <div style={styles.drawerHeader}>
        <h3 style={{margin: 0}}>Szczegóły Ucznia</h3>
        <button onClick={onClose} style={styles.closeBtn}>&times;</button>
      </div>
      <div style={styles.drawerBody}>
        <div style={styles.card}>
          <p><strong>{student.firstName} {student.lastName}</strong></p>
          <p>Data urodzenia: {student.birthDate || 'Brak danych'}</p>
        </div>
        
        <h4 style={{borderBottom: '1px solid #eee', paddingBottom: '5px'}}>Uwagi</h4>
        <div style={styles.remarksList}>
          {(student.remarks || []).length > 0 ? (
            student.remarks.map(r => (
              <div key={r.id} style={{
                ...styles.remarkItem, 
                backgroundColor: getRemarkBgColor(r.type),
                borderLeft: `4px solid ${getRemarkBorderColor(r.type)}`
              }}>
                <small style={{color: '#555', fontWeight: 'bold'}}>{r.date}</small>
                <div>{r.description}</div> 
              </div>
            ))
          ) : (
            <p style={{fontSize: '0.9em', color: '#999'}}>Brak uwag dla tego ucznia.</p>
          )}
        </div>

        <div style={styles.toggleContainer}>
          <button 
            onClick={() => setRemarkType('Pozytywna')}
            style={{...styles.toggleBtn, backgroundColor: remarkType === 'Pozytywna' ? '#28a745' : '#eee', color: remarkType === 'Pozytywna' ? 'white' : 'black'}}
          >
            Pozytywna
          </button>
          <button 
            onClick={() => setRemarkType('Negatywna')}
            style={{...styles.toggleBtn, backgroundColor: remarkType === 'Negatywna' ? '#dc3545' : '#eee', color: remarkType === 'Negatywna' ? 'white' : 'black'}}
          >
            Negatywna
          </button>
        </div>

        <textarea 
          style={styles.textarea} 
          value={remarkInput} 
          onChange={(e) => onRemarkChange(e.target.value)} 
          placeholder="Wpisz treść uwagi..."
        />
        <button onClick={handleAddClick} style={styles.actionBtn}>Dodaj uwagę</button>
      </div>
    </div>
  );
};

const styles = {
  drawer: { 
    position: 'fixed', 
    right: 0, 
    top: '60px', 
    width: '350px', 
    height: 'calc(100vh - 60px)', 
    backgroundColor: 'white', 
    boxShadow: '-5px 0 15px rgba(0,0,0,0.1)', 
    zIndex: 1000,
    display: 'flex',
    flexDirection: 'column' 
  },
  drawerHeader: { 
    padding: '20px', 
    display: 'flex', 
    justifyContent: 'space-between', 
    borderBottom: '1px solid #eee', 
    backgroundColor: '#f8f9fa',
    flexShrink: 0 
  },
  drawerBody: { 
    padding: '20px',
    flex: 1,               
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column'
  },
  remarksList: { 
    marginBottom: '15px' 
  },
  card: { padding: '15px', backgroundColor: '#fff', border: '1px solid #eee', borderRadius: '8px', marginBottom: '20px' },
  remarkItem: { padding: '8px', marginBottom: '8px', fontSize: '0.9em', borderRadius: '4px' },
  textarea: { width: '100%', height: '80px', padding: '10px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ddd', flexShrink: 0 },
  actionBtn: { width: '100%', marginTop: '10px', padding: '10px', backgroundColor: '#6f42c1', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', flexShrink: 0 },
  toggleContainer: { display: 'flex', gap: '5px', marginBottom: '10px', flexShrink: 0 },
  toggleBtn: { flex: 1, padding: '8px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85em' }
};

export default StudentDetailsDrawer;