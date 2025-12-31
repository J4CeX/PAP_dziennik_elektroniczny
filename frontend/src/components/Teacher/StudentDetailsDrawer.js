import React from 'react';

const StudentDetailsDrawer = ({ student, onClose, remarkInput, onRemarkChange, onAddRemark }) => {
  if (!student) return null;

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
            {/* Usuwamy lub komentujemy frekwencję, jeśli nie masz jej jeszcze w bazie */}
            {student.attendance && (
                <p>Frekwencja: <span style={{color: '#28a745'}}>{student.attendance}</span></p>
            )}
            </div>

            <h4 style={{borderBottom: '1px solid #eee', paddingBottom: '5px'}}>Uwagi</h4>
            <div style={styles.remarksList}>
            {/* ZMIANA: Twoja baza/kontroler używa 'description' zamiast 'text' */}
            {(student.remarks || []).length > 0 ? (
                student.remarks.map(r => (
                <div key={r.id} style={styles.remarkItem}>
                    <small style={{color: '#888'}}>{r.date}</small>
                    {/* r.type może informować czy uwaga jest pozytywna/negatywna */}
                    <div style={{fontWeight: '500'}}>[{r.type}]</div> 
                    <div>{r.description}</div> 
                </div>
                ))
            ) : (
                <p style={{fontSize: '0.9em', color: '#999'}}>Brak uwag dla tego ucznia.</p>
            )}
            </div>

        <textarea 
          style={styles.textarea} 
          value={remarkInput} 
          onChange={(e) => onRemarkChange(e.target.value)} 
          placeholder="Wpisz nową uwagę..."
        />
        <button onClick={onAddRemark} style={styles.actionBtn}>Dodaj uwagę</button>
      </div>
    </div>
  );
};

const styles = {
  drawer: { position: 'fixed', right: 0, top: '60px', width: '350px', height: 'calc(100vh - 60px)', backgroundColor: 'white', boxShadow: '-5px 0 15px rgba(0,0,0,0.1)', zIndex: 1000 },
  drawerHeader: { padding: '20px', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', backgroundColor: '#f8f9fa' },
  closeBtn: { fontSize: '24px', background: 'none', border: 'none', cursor: 'pointer' },
  drawerBody: { padding: '20px' },
  card: { padding: '15px', backgroundColor: '#fff', border: '1px solid #eee', borderRadius: '8px', marginBottom: '20px' },
  remarksList: { maxHeight: '200px', overflowY: 'auto', marginBottom: '15px' },
  remarkItem: { padding: '8px', backgroundColor: '#fff9e6', borderLeft: '4px solid #ffc107', marginBottom: '5px', fontSize: '0.9em' },
  textarea: { width: '100%', height: '80px', padding: '10px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ddd' },
  actionBtn: { width: '100%', marginTop: '10px', padding: '10px', backgroundColor: '#6f42c1', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }
};

export default StudentDetailsDrawer;