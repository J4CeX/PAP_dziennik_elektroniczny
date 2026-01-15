import React, { useState } from 'react';

const StudentDetailsDrawer = ({ student, onClose, remarkInput, onRemarkChange, onAddRemark }) => {
  const [remarkType, setRemarkType] = useState('Negatywna');

  if (!student) return null;

  const getRemarkBgColor = (type) => {
    if (type === 'Positive') return '#d4edda'; 
    if (type === 'Negative') return '#f8d7da'; 
    return '#fff9e6'; 
  };

  const getRemarkBorderColor = (type) => {
    return type === 'Positive' ? '#28a745' : '#dc3545';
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
          <p style={styles.studentName}>
            👤 {student.firstName} {student.lastName}
          </p>
          <hr style={styles.separator} />
          <div style={styles.infoGrid}>
            <p><strong>ID:</strong> {student.id}</p>
            <p><strong>Email:</strong> <span style={{color: '#007bff'}}>{student.email}</span></p> 
            <p><strong>Klasa:</strong> {student.className}</p>
            <p><strong>Płeć:</strong> {student.gender === 'Male' ? 'Mężczyzna' : 'Kobieta'}</p>
            <p><strong>Data urodzenia:</strong> {student.birthDate}</p>
            <p><strong>Data rozpoczęcia:</strong> {student.admissionDate}</p>
          </div>
        </div>
        
        <h4 style={styles.sectionTitle}>Uwagi</h4>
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
            style={{...styles.toggleBtn, backgroundColor: remarkType === 'Pozytywna' ? '#28a745' : '#eee', color: remarkType === 'Positive' ? 'white' : 'black'}}
          >
            Pozytywna
          </button>
          <button 
            onClick={() => setRemarkType('Negatywna')}
            style={{...styles.toggleBtn, backgroundColor: remarkType === 'Negatywna' ? '#dc3545' : '#eee', color: remarkType === 'Negative' ? 'white' : 'black'}}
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
  toggleBtn: { flex: 1, padding: '8px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85em' },
  studentName: { 
    fontSize: '1.2rem', 
    fontWeight: 'bold', 
    margin: '0 0 10px 0', 
    color: '#333' 
  },
  separator: { 
    border: '0', 
    borderTop: '1px solid #eee', 
    margin: '10px 0' 
  },
  infoGrid: { 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '8px', 
    fontSize: '0.95rem', 
    color: '#555' 
  },
  sectionTitle: { 
    borderBottom: '2px solid #6f42c1', 
    paddingBottom: '5px', 
    display: 'inline-block', 
    marginBottom: '15px' 
  },
};

export default StudentDetailsDrawer;