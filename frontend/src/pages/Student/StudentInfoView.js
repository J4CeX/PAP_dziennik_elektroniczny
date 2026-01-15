import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { studentService, userService } from '../../services/api';
import { useNotification } from '../../context/NotificationContext';


const InfoRow = ({ label, value }) => (
    <div style={styles.infoRow}>
        <span style={styles.infoLabel}>{label}</span>
        <span style={styles.infoValue}>{value}</span>
    </div>
);

const StudentInfoView = () => {
  const { user } = useAuth();
  const studentId = user?.id; 
  const [infoData, setInfoData] = useState(null); 
  const [isLoading, setIsLoading] = useState(true); 
  const [error, setError] = useState(null); 
  const { showSuccess, showError } = useNotification();

  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (studentId) loadStudentData();
  }, [studentId]); 

  const loadStudentData = () => {
    setIsLoading(true);
    studentService.getById(studentId) 
      .then((res) => setInfoData(res.data))
      .catch(() => setError("Nie udało się pobrać danych profilowych."))
      .finally(() => setIsLoading(false));
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 4) return;
    setIsSubmitting(true);
    try {
      const userId = infoData.user?.id;
      await userService.update(userId, { password: newPassword });
      setIsPasswordModalOpen(false);
      setNewPassword('');
      showSuccess("Zabezpieczono", "Twoje hasło zostało zaktualizowane.");
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <div style={styles.statusText}>Weryfikacja tożsamości...</div>;
  if (error || !infoData) return <div style={styles.errorText}>{error || "Brak danych."}</div>;

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Profil Ucznia</h1>
        <p style={styles.subtitle}>Zarządzaj swoimi danymi i bezpieczeństwem konta.</p>
      </header>

      <div style={styles.glassCard}>
        <div style={styles.profileHeader}>
          <div style={styles.avatarCircle}>
            {infoData.name[0]}{infoData.surname[0]}
          </div>
          <div style={styles.nameSection}>
            <h2 style={styles.fullName}>{infoData.name} {infoData.surname}</h2>
            <span style={styles.groupBadge}>
              Klasa {infoData.group ? `${infoData.group.groupNumber}${infoData.group.groupSign}` : 'Niezdefiniowana'}
            </span>
          </div>
        </div>

        <div style={styles.infoGrid}>
          <InfoRow label="Numer Albumu" value={`#${infoData.id}`} />
          <InfoRow label="Status" value="Aktywny" />
          <InfoRow label="Płeć" value={infoData.gender === 'Male' ? 'Mężczyzna' : 'Kobieta'} />
          <InfoRow label="Data Urodzenia" value={infoData.birthDate} />
          <InfoRow label="Data Immatrykulacji" value={infoData.admissionDate} />
          <InfoRow label="Adres E-mail" value={infoData.user?.email || 'Brak danych'} />
        </div>

        <div style={styles.footer}>
          <button onClick={() => setIsPasswordModalOpen(true)} style={styles.passwordBtn}>
            🛡️ Zaktualizuj hasło dostępu
          </button>
        </div>
      </div>

      {isPasswordModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.glassModal}>
            <h3 style={styles.modalTitle}>Bezpieczeństwo konta</h3>
            <p style={styles.modalSub}>Wprowadź nowe hasło (min. 4 znaki).</p>
            <form onSubmit={handleChangePassword} style={styles.form}>
              <input 
                type="password" placeholder="Nowe hasło" required 
                value={newPassword} onChange={e => setNewPassword(e.target.value)}
                style={styles.input} autoFocus
              />
              <div style={styles.modalActions}>
                <button type="button" onClick={() => setIsPasswordModalOpen(false)} style={styles.cancelBtn}>Anuluj</button>
                <button type="submit" style={styles.submitBtn} disabled={isSubmitting}>
                   {isSubmitting ? "Zapis..." : "Potwierdź zmianę"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { animation: 'fadeIn 0.5s ease' },
  header: { marginBottom: '35px' },
  title: { fontSize: '2.5rem', fontWeight: '800', margin: 0, color: '#fff', letterSpacing: '-1.5px' },
  subtitle: { fontSize: '0.95rem', color: 'rgba(255,255,255,0.4)', marginTop: '5px' },
  
  glassCard: {
    background: 'rgba(255, 255, 255, 0.02)',
    borderRadius: '30px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    padding: '40px',
    maxWidth: '800px',
    backdropFilter: 'blur(10px)'
  },
  profileHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '30px',
    paddingBottom: '40px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    marginBottom: '40px'
  },
  avatarCircle: {
    width: '100px',
    height: '100px',
    borderRadius: '24px',
    background: 'linear-gradient(135deg, #6f42c1 0%, #a259ff 100%)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '2.5rem',
    fontWeight: '800',
    color: '#fff',
    boxShadow: '0 10px 20px rgba(111, 66, 193, 0.3)'
  },
  nameSection: { display: 'flex', flexDirection: 'column', gap: '8px' },
  fullName: { margin: 0, fontSize: '1.8rem', fontWeight: '700', color: '#fff' },
  groupBadge: {
    alignSelf: 'flex-start',
    background: 'rgba(0, 255, 242, 0.1)',
    color: '#00fff2',
    padding: '4px 12px',
    borderRadius: '8px',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    border: '1px solid rgba(0, 255, 242, 0.2)'
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '30px'
  },
  infoRow: { display: 'flex', flexDirection: 'column', gap: '6px' },
  infoLabel: { fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '1px' },
  infoValue: { fontSize: '1.05rem', color: '#eee', fontWeight: '500' },
  
  footer: { marginTop: '50px', display: 'flex', justifyContent: 'flex-end' },
  passwordBtn: {
    background: 'transparent',
    color: '#ffc107',
    border: '1px solid rgba(255, 193, 7, 0.3)',
    padding: '12px 24px',
    borderRadius: '14px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '0.9rem',
    transition: 'all 0.3s'
  },

  // MODAL
  modalOverlay: {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)',
    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 3000
  },
  glassModal: {
    background: '#0d0d0f', border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '30px', padding: '40px', width: '400px'
  },
  modalTitle: { margin: '0 0 10px 0', color: '#fff' },
  modalSub: { color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', marginBottom: '25px' },
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  input: {
    padding: '14px', background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', color: '#fff', outline: 'none'
  },
  modalActions: { display: 'flex', justifyContent: 'flex-end', gap: '15px' },
  submitBtn: { background: '#a259ff', color: '#fff', border: 'none', padding: '12px 20px', borderRadius: '12px', fontWeight: 'bold' },
  cancelBtn: { background: 'transparent', color: 'rgba(255,255,255,0.4)', border: 'none' },
  statusText: { padding: '100px', textAlign: 'center', color: 'rgba(255,255,255,0.3)' }
};

export default StudentInfoView;