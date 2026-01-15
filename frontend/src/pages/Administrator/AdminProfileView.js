import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { adminService, userService } from '../../services/api';
import { useNotification } from '../../context/NotificationContext';

const AdminProfileView = () => {
  const { user } = useAuth();
  const { showSuccess, showError } = useNotification();
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user?.id) return;
      try {
        setIsLoading(true);
        const response = await adminService.getById(user.id);
        setProfile(response.data);
      } catch (err) {
        showError("Błąd", "Nie udało się załadować profilu.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchProfile();
  }, [user?.id]);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 4) {
      showError("Błąd", "Hasło musi mieć co najmniej 4 znaki.");
      return;
    }

    setIsSubmitting(true);
    try {
      await userService.update(user.userId, { password: newPassword });
      showSuccess("Zabezpieczono", "Twoje hasło zostało zaktualizowane.");
      setIsPasswordModalOpen(false);
      setNewPassword('');
    } catch (err) {
      showError("Błąd", "Nie udało się zmienić hasła.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <div style={styles.loadingText}>Inicjalizacja profilu...</div>;
  if (!profile) return <div style={styles.loadingText}>Błąd dostępu do danych.</div>;

  return (
    <div style={styles.container}>
      <div style={styles.glassCard}>
        {/* AVATAR SECTION */}
        <div style={styles.avatarSection}>
          <div style={styles.avatarGlow}>
            <div style={styles.avatar}>
              {profile.name[0]}{profile.surname[0]}
            </div>
          </div>
          <h2 style={styles.name}>{profile.name} {profile.surname}</h2>
          <div style={styles.badge}>
            <span style={styles.dot}></span>
            Główny Administrator
          </div>
        </div>

        {/* INFO GRID */}
        <div style={styles.infoGrid}>
          <div style={styles.infoItem}>
            <label style={styles.label}>ID Systemowe</label>
            <p style={styles.value}>#{profile.id}</p>
          </div>
          <div style={styles.infoItem}>
            <label style={styles.label}>Adres Email</label>
            <p style={{...styles.value, color: '#a259ff'}}>{user.email}</p>
          </div>
          <div style={styles.infoItem}>
            <label style={styles.label}>Uprawnienia</label>
            <p style={styles.value}>Pełny dostęp (Root)</p>
          </div>
          <div style={styles.infoItem}>
            <label style={styles.label}>UID Konta</label>
            <p style={styles.value}>{user.userId}</p>
          </div>
        </div>

        <div style={styles.footer}>
          <button 
            onClick={() => setIsPasswordModalOpen(true)} 
            style={styles.passwordBtn}
          >
            🛡️ Zabezpieczenia i Hasło
          </button>
        </div>
      </div>

      {/* MODERN MODAL */}
      {isPasswordModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3 style={styles.modalTitle}>Aktualizacja hasła</h3>
            <p style={styles.modalSubtitle}>Wprowadź nowe poświadczenia dla swojego konta.</p>
            <form onSubmit={handleChangePassword} style={styles.form}>
              <input 
                type="password" 
                placeholder="Nowe hasło" 
                required 
                value={newPassword} 
                onChange={e => setNewPassword(e.target.value)}
                style={styles.input}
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
  container: { 
    padding: '40px 20px', 
    maxWidth: '850px', 
    margin: '0 auto',
    animation: 'fadeIn 0.5s ease'
  },
  loadingText: { color: 'rgba(255,255,255,0.5)', textAlign: 'center', marginTop: '50px' },
  glassCard: { 
    background: 'rgba(255, 255, 255, 0.03)', 
    backdropFilter: 'blur(15px)',
    borderRadius: '24px', 
    border: '1px solid rgba(255, 255, 255, 0.08)', 
    padding: '50px', 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center',
    boxShadow: '0 30px 60px rgba(0,0,0,0.4)'
  },
  avatarSection: { textAlign: 'center', marginBottom: '40px' },
  avatarGlow: {
    padding: '4px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #6f42c1 0%, #a259ff 100%)',
    marginBottom: '20px',
    display: 'inline-block'
  },
  avatar: { 
    width: '100px', 
    height: '100px', 
    backgroundColor: '#0a0a0c', 
    color: 'white', 
    borderRadius: '50%', 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    fontSize: '36px', 
    fontWeight: '800',
    letterSpacing: '1px'
  },
  name: { margin: '10px 0 8px 0', color: '#fff', fontSize: '2.2rem', fontWeight: '700', letterSpacing: '-1px' },
  badge: { 
    display: 'inline-flex',
    alignItems: 'center',
    background: 'rgba(111, 66, 193, 0.15)', 
    padding: '6px 16px', 
    borderRadius: '20px', 
    fontSize: '0.85em', 
    color: '#a259ff',
    fontWeight: '600',
    border: '1px solid rgba(111, 66, 193, 0.3)'
  },
  dot: { width: '6px', height: '6px', backgroundColor: '#a259ff', borderRadius: '50%', marginRight: '8px' },
  infoGrid: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(2, 1fr)', 
    gap: '40px', 
    width: '100%', 
    marginTop: '20px', 
    borderTop: '1px solid rgba(255,255,255,0.05)', 
    paddingTop: '40px' 
  },
  infoItem: { display: 'flex', flexDirection: 'column' },
  label: { fontSize: '0.75em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '1px' },
  value: { fontSize: '1.1rem', color: '#eee', fontWeight: '500', margin: 0 },
  footer: { marginTop: '50px', width: '100%', textAlign: 'center' },
  passwordBtn: { 
    padding: '14px 30px', 
    backgroundColor: 'transparent', 
    color: '#fff', 
    border: '1px solid rgba(255,255,255,0.1)', 
    borderRadius: '14px', 
    cursor: 'pointer', 
    fontWeight: '600',
    transition: 'all 0.3s ease',
    fontSize: '0.95rem'
  },

  // MODAL
  modalOverlay: { 
    position: 'fixed', 
    top: 0, left: 0, right: 0, bottom: 0, 
    backgroundColor: 'rgba(0,0,0,0.85)', 
    backdropFilter: 'blur(5px)',
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    zIndex: 2000 
  },
  modalContent: { 
    backgroundColor: '#111', 
    padding: '40px', 
    borderRadius: '24px', 
    width: '400px',
    border: '1px solid rgba(255,255,255,0.1)',
    boxShadow: '0 25px 50px rgba(0,0,0,0.5)'
  },
  modalTitle: { margin: '0 0 10px 0', fontSize: '1.5rem', color: '#fff' },
  modalSubtitle: { color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', marginBottom: '25px' },
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  input: { 
    padding: '14px', 
    borderRadius: '12px', 
    border: '1px solid rgba(255,255,255,0.1)', 
    backgroundColor: 'rgba(255,255,255,0.05)',
    color: '#fff',
    fontSize: '1rem',
    outline: 'none'
  },
  modalActions: { display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '10px' },
  saveBtn: { padding: '12px 24px', backgroundColor: '#6f42c1', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold' },
  cancelBtn: { padding: '12px 24px', backgroundColor: 'transparent', color: 'rgba(255,255,255,0.6)', border: 'none', borderRadius: '10px', cursor: 'pointer' }
};

export default AdminProfileView;