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
      // Sprawdzamy, czy mamy ID administratora (adminId)
      if (!user?.id) {
        console.warn("Czekam na identyfikator administratora...");
        return;
      }

      try {
        setIsLoading(true);
        // Pobieramy dane po adminId
        const response = await adminService.getById(user.id);
        setProfile(response.data);
      } catch (err) {
        console.error("Błąd pobierania profilu administratora:", err);
        showError("Błąd", "Nie udało się załadować profilu.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, [user?.id]); // Reagujemy na zmianę id

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 4) {
      showError("Błąd", "Hasło musi mieć co najmniej 4 znaki.");
      return;
    }

    setIsSubmitting(true);
    try {
      // Do zmiany hasła używamy userId (techniczne ID konta)
      await userService.update(user.userId, { password: newPassword });
      showSuccess("Sukces", "Twoje hasło administratora zostało zmienione!");
      setIsPasswordModalOpen(false);
      setNewPassword('');
    } catch (err) {
      showError("Błąd", "Nie udało się zmienić hasła.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <div style={{ padding: '20px', textAlign: 'center' }}>Ładowanie danych administratora...</div>;
  if (!profile) return <div style={{ padding: '20px', textAlign: 'center' }}>Nie znaleziono profilu.</div>;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.avatarSection}>
          <div style={styles.avatar}>
            {profile.name[0]}{profile.surname[0]}
          </div>
          <h2 style={styles.name}>{profile.name} {profile.surname}</h2>
          <span style={styles.badge}>Główny Administrator</span>
        </div>

        <div style={styles.infoGrid}>
          <div style={styles.infoItem}>
            <label style={styles.label}>ID Administratora</label>
            <p style={styles.value}>{profile.id}</p>
          </div>
          <div style={styles.infoItem}>
            <label style={styles.label}>Email (Login)</label>
            <p style={{...styles.value, color: '#6f42c1'}}>{user.email}</p>
          </div>
          <div style={styles.infoItem}>
            <label style={styles.label}>Rola systemowa</label>
            <p style={styles.value}>Superuser</p>
          </div>
          <div style={styles.infoItem}>
            <label style={styles.label}>ID Użytkownika (System)</label>
            <p style={styles.value}>{user.userId}</p>
          </div>
        </div>

        <div style={{ marginTop: '40px', width: '100%', textAlign: 'center' }}>
          <button 
            onClick={() => setIsPasswordModalOpen(true)} 
            style={styles.passwordBtn}
          >
            🔑 Zmień hasło administratora
          </button>
        </div>
      </div>

      {isPasswordModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3>Zmień hasło</h3>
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
                <button type="submit" style={styles.saveBtn} disabled={isSubmitting}>Zapisz</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Style bez zmian (skopiowane z poprzedniego widoku)
const styles = {
  container: { padding: '20px', maxWidth: '700px', margin: '0 auto' },
  card: { backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' },
  avatarSection: { textAlign: 'center', marginBottom: '30px' },
  avatar: { width: '80px', height: '80px', backgroundColor: '#6f42c1', color: 'white', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '30px', fontWeight: 'bold', margin: '0 auto 15px auto' },
  name: { margin: '10px 0 5px 0', color: '#333' },
  badge: { backgroundColor: '#e9ecef', padding: '5px 15px', borderRadius: '20px', fontSize: '0.9em', color: '#495057' },
  infoGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '25px', width: '100%', marginTop: '20px', borderTop: '1px solid #f0f0f0', paddingTop: '30px' },
  infoItem: { display: 'flex', flexDirection: 'column' },
  label: { fontSize: '0.8em', color: '#888', textTransform: 'uppercase', marginBottom: '5px' },
  value: { fontSize: '1rem', color: '#222', fontWeight: '500', margin: 0 },
  passwordBtn: { padding: '12px 25px', backgroundColor: '#6f42c1', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' },
  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 },
  modalContent: { backgroundColor: 'white', padding: '30px', borderRadius: '12px', width: '350px' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  input: { padding: '12px', borderRadius: '8px', border: '1px solid #ddd' },
  modalActions: { display: 'flex', justifyContent: 'flex-end', gap: '10px' },
  saveBtn: { padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' },
  cancelBtn: { padding: '10px 20px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }
};

export default AdminProfileView;