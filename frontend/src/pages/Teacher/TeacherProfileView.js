import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { teacherService, userService } from '../../services/api';
import { useNotification } from '../../context/NotificationContext';

const TeacherProfileView = () => {
  const { user } = useAuth();
  const { showSuccess, showError } = useNotification();
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user?.id) {
      teacherService.getProfile(user.id)
        .then(response => {
          setProfile(response.data);
          setIsLoading(false);
        })
        .catch(err => {
          console.error("Błąd pobierania profilu:", err);
          setIsLoading(false);
        });
    }
  }, [user.id]);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 4) {
      showError("Zabezpieczenia", "Hasło musi posiadać co najmniej 4 znaki.");
      return;
    }

    setIsSubmitting(true);
    try {
      const userId = profile.user?.id;
      if (!userId) throw new Error("Brak powiązania z kontem systemowym.");

      await userService.update(userId, { password: newPassword });
      showSuccess("System", "Hasło zostało pomyślnie zaktualizowane.");
      setIsPasswordModalOpen(false);
      setNewPassword('');
    } catch (err) {
      showError("Błąd", "Nie udało się zmienić poświadczeń.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <div style={styles.loader}>Inicjalizacja profilu dydaktycznego...</div>;
  if (!profile) return <div style={styles.errorText}>Błąd: Nie odnaleziono rekordu nauczyciela.</div>;

  const genderText = profile.gender === 'Female' || profile.gender === 'K'
    ? 'Kobieta'
    : 'Mężczyzna';

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Mój Profil</h1>
        <p style={styles.subtitle}>Zarządzanie tożsamością i kwalifikacjami</p>
      </div>

      <div style={styles.glassCard}>
        <div style={styles.avatarSection}>
          <div style={styles.avatar}>
            {profile.name[0]}{profile.surname[0]}
          </div>
          <h2 style={styles.nameText}>{profile.name} {profile.surname}</h2>
          <div style={styles.degreeBadge}>{profile.degree}</div>
        </div>

        <div style={styles.infoGrid}>
          <div style={styles.infoBox}>
            <label style={styles.miniLabel}>Płeć</label>
            <p style={styles.valueText}>{genderText}</p>
          </div>
          <div style={styles.infoBox}>
            <label style={styles.miniLabel}>Data urodzenia</label>
            <p style={styles.valueText}>{profile.birthDate}</p>
          </div>
          <div style={styles.infoBox}>
            <label style={styles.miniLabel}>Email systemowy</label>
            <p style={{...styles.valueText, color: '#a259ff'}}>{profile.user?.email || 'Niezdefiniowany'}</p>
          </div>
          <div style={styles.infoBox}>
            <label style={styles.miniLabel}>ID Pracownika</label>
            <p style={styles.valueText}>#{profile.id}</p>
          </div>
        </div>

        <button 
          onClick={() => setIsPasswordModalOpen(true)}
          style={styles.passwordActionBtn}
        >
          🔑 Zmień hasło dostępu
        </button>
      </div>

      {/* MODAL ZMIANY HASŁA */}
      {isPasswordModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.glassModal}>
            <h3 style={styles.modalTitle}>Nowe poświadczenia</h3>
            <p style={styles.modalText}>Zdefiniuj nowe hasło dla konta {profile.user?.email}.</p>
            <form onSubmit={handleChangePassword} style={styles.form}>
              <input 
                type="password" 
                placeholder="Wpisz nowe hasło..." 
                required 
                value={newPassword} 
                onChange={e => setNewPassword(e.target.value)}
                style={styles.modalInput}
                autoFocus
              />
              <div style={styles.modalActions}>
                <button type="button" onClick={() => setIsPasswordModalOpen(false)} style={styles.cancelBtn}>Anuluj</button>
                <button type="submit" style={styles.saveBtn} disabled={isSubmitting}>
                  {isSubmitting ? "Zapisywanie..." : "Zatwierdź zmianę"}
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
  container: { padding: '40px', maxWidth: '900px', margin: '0 auto', animation: 'fadeIn 0.5s ease' },
  header: { marginBottom: '40px' },
  title: { fontSize: '2.5rem', fontWeight: '900', color: '#fff', margin: 0, letterSpacing: '-1.5px' },
  subtitle: { color: 'rgba(255,255,255,0.4)', fontSize: '0.95rem', marginTop: '6px' },
  
  glassCard: { 
    background: 'rgba(255, 255, 255, 0.02)', 
    borderRadius: '30px', 
    border: '1px solid rgba(255, 255, 255, 0.05)', 
    padding: '50px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    backdropFilter: 'blur(10px)'
  },
  
  avatarSection: { textAlign: 'center', marginBottom: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' },
  avatar: { 
    width: '110px', height: '110px', 
    background: 'linear-gradient(135deg, #6f42c1 0%, #a259ff 100%)', 
    color: 'white', borderRadius: '35px', 
    display: 'flex', justifyContent: 'center', alignItems: 'center', 
    fontSize: '2.5rem', fontWeight: '800',
    boxShadow: '0 20px 40px rgba(111, 66, 193, 0.2)'
  },
  nameText: { margin: 0, color: '#fff', fontSize: '1.8rem', fontWeight: '700', letterSpacing: '-0.5px' },
  degreeBadge: { background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.6)', padding: '6px 18px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase' },
  
  infoGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '40px', width: '100%', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '40px' },
  infoBox: { display: 'flex', flexDirection: 'column', gap: '6px' },
  miniLabel: { fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '1.2px', fontWeight: '700' },
  valueText: { fontSize: '1.1rem', color: '#fff', fontWeight: '500', margin: 0 },
  
  passwordActionBtn: {
    marginTop: '50px', padding: '15px 35px', background: 'rgba(162, 89, 255, 0.1)',
    color: '#a259ff', border: '1px solid rgba(162, 89, 255, 0.2)', borderRadius: '16px',
    cursor: 'pointer', fontWeight: '800', transition: 'all 0.3s ease'
  },

  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 3000 },
  glassModal: { background: '#0d0d0f', padding: '40px', borderRadius: '30px', width: '400px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 40px 80px rgba(0,0,0,0.6)' },
  modalTitle: { margin: 0, color: '#fff', fontSize: '1.5rem', fontWeight: '800' },
  modalText: { color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem', marginBottom: '25px' },
  modalInput: { padding: '16px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.02)', color: '#fff', fontSize: '1rem', outline: 'none', width: '100%', boxSizing: 'border-box' },
  modalActions: { display: 'flex', justifyContent: 'flex-end', gap: '15px', marginTop: '25px' },
  saveBtn: { padding: '12px 25px', background: 'linear-gradient(135deg, #6f42c1 0%, #a259ff 100%)', color: '#fff', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: '800' },
  cancelBtn: { padding: '12px 25px', background: 'transparent', color: 'rgba(255,255,255,0.4)', border: 'none', cursor: 'pointer', fontWeight: '600' },
  
  loader: { padding: '100px', textAlign: 'center', color: 'rgba(255,255,255,0.3)', letterSpacing: '2px' },
  errorText: { color: '#ff4d4f', textAlign: 'center', padding: '100px' }
};

export default TeacherProfileView;