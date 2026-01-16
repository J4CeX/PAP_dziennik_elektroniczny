import React, { useState } from 'react';

const StudentDetailsDrawer = ({ student, onClose, remarkInput, onRemarkChange, onAddRemark }) => {
  const [remarkType, setRemarkType] = useState('Negatywna');

  if (!student) return null;

  const getTypeTheme = (type) => {
    const isPos = type === 'Positive' || type === 'Pozytywna';
    return {
      color: isPos ? '#00fff2' : '#ff4d4f',
      label: isPos ? 'WPIS POZYTYWNY' : 'WPIS NEGATYWNY'
    };
  };

  const handleAddClick = () => {
    onAddRemark(remarkType); 
  };

  return (
    <div style={styles.drawer}>
      <div style={styles.drawerHeader}>
        <h3 style={styles.headerTitle}>Karta Profilowa</h3>
        <button onClick={onClose} style={styles.closeBtn}>✕</button>
      </div>

      <div style={styles.drawerBody}>
        {/* WIZYTÓWKA UCZNIA */}
        <div style={styles.profileCard}>
          <div style={styles.avatarSection}>
             <div style={styles.avatar}>{student.firstName?.[0]}{student.lastName?.[0]}</div>
             <h2 style={styles.studentName}>{student.firstName} {student.lastName}</h2>
             <span style={styles.classBadge}>Klasa {student.className}</span>
          </div>
          
          <div style={styles.infoList}>
            <div style={styles.infoItem}><span style={styles.label}>IDENTYFIKATOR</span><span style={styles.val}>#{student.id}</span></div>
            <div style={styles.infoItem}><span style={styles.label}>ADRES E-MAIL</span><span style={styles.val}>{student.email}</span></div>
            <div style={styles.infoItem}><span style={styles.label}>PŁEĆ</span><span style={styles.val}>{student.gender === 'Male' ? 'Mężczyzna' : 'Kobieta'}</span></div>
            <div style={styles.infoItem}><span style={styles.label}>URODZONY</span><span style={styles.val}>{student.birthDate}</span></div>
          </div>
        </div>
        
        <h4 style={styles.sectionTitle}>REJESTR UWAG</h4>
        <div style={styles.remarksList}>
          {(student.remarks || []).length > 0 ? (
            student.remarks.map(r => {
              const theme = getTypeTheme(r.type);
              return (
                <div key={r.id} style={{ ...styles.remarkItem, borderLeft: `3px solid ${theme.color}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ ...styles.remarkType, color: theme.color }}>{theme.label}</span>
                    <span style={styles.remarkDate}>{r.date}</span>
                  </div>
                  <div style={styles.remarkDesc}>{r.description}</div> 
                </div>
              );
            })
          ) : (
            <div style={styles.emptyRemarks}>Brak wpisów w historii zachowania.</div>
          )}
        </div>

        <div style={styles.addRemarkSection}>
          <div style={styles.toggleContainer}>
            <button 
              onClick={() => setRemarkType('Pozytywna')}
              style={{...styles.toggleBtn, 
                background: remarkType === 'Pozytywna' ? 'rgba(0, 255, 242, 0.1)' : 'transparent', 
                color: remarkType === 'Pozytywna' ? '#00fff2' : 'rgba(255,255,255,0.3)',
                borderColor: remarkType === 'Pozytywna' ? '#00fff2' : 'rgba(255,255,255,0.1)'
              }}
            >
              Pozytywna
            </button>
            <button 
              onClick={() => setRemarkType('Negatywna')}
              style={{...styles.toggleBtn, 
                background: remarkType === 'Negatywna' ? 'rgba(255, 77, 79, 0.1)' : 'transparent', 
                color: remarkType === 'Negatywna' ? '#ff4d4f' : 'rgba(255,255,255,0.3)',
                borderColor: remarkType === 'Negatywna' ? '#ff4d4f' : 'rgba(255,255,255,0.1)'
              }}
            >
              Negatywna
            </button>
          </div>

          <textarea 
            style={styles.textarea} 
            value={remarkInput} 
            onChange={(e) => onRemarkChange(e.target.value)} 
            placeholder="Wpisz treść nowej uwagi..."
          />
          <button onClick={handleAddClick} style={styles.actionBtn}>Zatwierdź wpis</button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  drawer: { 
    position: 'fixed', right: 0, top: 0, bottom: 0,
    width: '400px', 
    backgroundColor: '#0d0d0f', 
    borderLeft: '1px solid rgba(255,255,255,0.05)',
    boxShadow: '-20px 0 40px rgba(0,0,0,0.4)', 
    zIndex: 2000,
    display: 'flex', flexDirection: 'column',
    animation: 'slideIn 0.3s ease-out'
  },
  drawerHeader: { 
    padding: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    borderBottom: '1px solid rgba(255,255,255,0.05)'
  },
  headerTitle: { margin: 0, fontSize: '1rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: '800' },
  closeBtn: { background: 'transparent', border: 'none', color: '#fff', fontSize: '1.2rem', cursor: 'pointer', opacity: 0.5 },
  
  drawerBody: { padding: '30px', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '30px' },
  
  profileCard: { textAlign: 'center' },
  avatarSection: { marginBottom: '25px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' },
  avatar: { 
    width: '70px', height: '70px', borderRadius: '20px', 
    background: 'linear-gradient(135deg, #6f42c1 0%, #a259ff 100%)',
    display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.8rem', fontWeight: '800', color: '#fff'
  },
  studentName: { margin: 0, fontSize: '1.4rem', color: '#fff', fontWeight: '700' },
  classBadge: { fontSize: '0.75rem', color: '#a259ff', background: 'rgba(162, 89, 255, 0.1)', padding: '4px 12px', borderRadius: '8px', fontWeight: '700' },
  
  infoList: { display: 'flex', flexDirection: 'column', gap: '15px', background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '20px' },
  infoItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  label: { fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', fontWeight: '700' },
  val: { fontSize: '0.85rem', color: '#eee' },

  sectionTitle: { fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '2px', margin: 0, borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '10px' },
  remarksList: { display: 'flex', flexDirection: 'column', gap: '12px' },
  remarkItem: { background: 'rgba(255,255,255,0.02)', padding: '12px 15px', borderRadius: '12px' },
  remarkType: { fontSize: '0.65rem', fontWeight: '800' },
  remarkDate: { fontSize: '0.7rem', color: 'rgba(255,255,255,0.2)' },
  remarkDesc: { fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)', lineHeight: '1.5' },
  emptyRemarks: { textAlign: 'center', padding: '20px', color: 'rgba(255,255,255,0.15)', fontSize: '0.85rem' },

  addRemarkSection: { display: 'flex', flexDirection: 'column', gap: '15px', marginTop: 'auto', paddingTop: '20px' },
  toggleContainer: { display: 'flex', gap: '10px' },
  toggleBtn: { flex: 1, padding: '10px', border: '1px solid', borderRadius: '12px', cursor: 'pointer', fontSize: '0.75rem', fontWeight: '700', transition: '0.3s' },
  textarea: { 
    width: '100%', height: '100px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', 
    borderRadius: '16px', color: '#fff', padding: '15px', outline: 'none', resize: 'none', fontSize: '0.9rem' 
  },
  actionBtn: { 
    width: '100%', padding: '14px', background: '#a259ff', color: 'white', border: 'none', 
    borderRadius: '16px', cursor: 'pointer', fontWeight: '800', transition: '0.3s' 
  }
};

export default StudentDetailsDrawer;