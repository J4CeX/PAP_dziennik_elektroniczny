import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { teacherService, userService } from '../../services/api';

const TeacherProfileView = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Stany dla modala zmiany hasła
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
      alert("Hasło musi mieć co najmniej 4 znaki.");
      return;
    }

    setIsSubmitting(true);
    try {
      const userId = profile.user?.id;
      if (!userId) throw new Error("Nie znaleziono ID użytkownika.");

      await userService.update(userId, { password: newPassword });
      alert("Twoje hasło zostało pomyślnie zmienione!");
      setIsPasswordModalOpen(false);
      setNewPassword('');
    } catch (err) {
      console.error("Błąd zmiany hasła:", err);
      alert("Nie udało się zmienić hasła.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <div style={styles.container}>Ładowanie profilu...</div>;
  if (!profile) return <div style={styles.container}>Nie znaleziono danych nauczyciela.</div>;

  const genderText = profile.gender === 'Female' || profile.gender === 'K'
    ? 'Kobieta'
    : profile.gender === 'Male' || profile.gender === 'M'
    ? 'Mężczyzna'
    : profile.gender;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>Mój Profil</h1>
        <p>Dane personalne i kwalifikacje zawodowe</p>
      </div>

      <div style={styles.card}>
        <div style={styles.avatarSection}>
          <div style={styles.avatar}>
            {profile.name[0]}{profile.surname[0]}
          </div>
          <h2 style={styles.name}>{profile.name} {profile.surname}</h2>
          <span style={styles.badge}>{profile.degree}</span>
        </div>

        <div style={styles.infoGrid}>
          <div style={styles.infoItem}>
            <label style={styles.label}>Płeć</label>
            <p style={styles.value}>{genderText}</p>
          </div>
          <div style={styles.infoItem}>
            <label style={styles.label}>Data urodzenia</label>
            <p style={styles.value}>{profile.birthDate}</p>
          </div>
          <div style={styles.infoItem}>
            <label style={styles.label}>Email (Login)</label>
            <p style={{...styles.value, color: '#6f42c1'}}>{profile.user?.email || 'Brak konta'}</p>
          </div>
          <div style={styles.infoItem}>
            <label style={styles.label}>ID Pracownika</label>
            <p style={styles.value}>{profile.id}</p>
          </div>
        </div>

        <div style={{ marginTop: '40px', width: '100%', textAlign: 'center' }}>
          <button 
            onClick={() => setIsPasswordModalOpen(true)}
            style={styles.passwordBtn}
          >
            🔑 Zmień hasło dostępu
          </button>
        </div>
      </div>

      {/* MODAL ZMIANY HASŁA */}
      {isPasswordModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3 style={{ marginTop: 0 }}>Zabezpieczenia konta</h3>
            <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '20px' }}>
                Wprowadź nowe hasło dla konta nauczyciela.
            </p>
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
                <button 
                  type="button" 
                  onClick={() => setIsPasswordModalOpen(false)} 
                  style={styles.cancelBtn}
                  disabled={isSubmitting}
                >
                  Anuluj
                </button>
                <button 
                  type="submit" 
                  style={styles.saveBtn}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Zapisywanie..." : "Zapisz hasło"}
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
  container: { padding: '30px', maxWidth: '800px', margin: '0 auto' },
  header: { marginBottom: '30px', borderBottom: '2px solid #eee', paddingBottom: '10px' },
  card: { 
    backgroundColor: 'white', 
    borderRadius: '12px', 
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)', 
    padding: '40px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  avatarSection: { textAlign: 'center', marginBottom: '30px' },
  avatar: { 
    width: '100px', 
    height: '100px', 
    backgroundColor: '#6f42c1', 
    color: 'white', 
    borderRadius: '50%', 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    fontSize: '36px', 
    fontWeight: 'bold',
    margin: '0 auto 15px auto',
    boxShadow: '0 4px 10px rgba(111, 66, 193, 0.3)'
  },
  name: { margin: '10px 0 5px 0', color: '#333' },
  badge: { 
    backgroundColor: '#e9ecef', 
    padding: '5px 15px', 
    borderRadius: '20px', 
    fontSize: '0.9em', 
    color: '#495057',
    fontWeight: '500'
  },
  infoGrid: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(2, 1fr)', 
    gap: '30px', 
    width: '100%', 
    marginTop: '20px',
    borderTop: '1px solid #f0f0f0',
    paddingTop: '30px'
  },
  infoItem: { display: 'flex', flexDirection: 'column' },
  label: { fontSize: '0.85em', color: '#888', textTransform: 'uppercase', marginBottom: '5px' },
  value: { fontSize: '1.1em', color: '#222', fontWeight: '500', margin: 0 },
  
  // Przycisk i Modal
  passwordBtn: {
    padding: '12px 25px',
    backgroundColor: '#6f42c1',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '1rem',
    transition: '0.3s opacity',
    boxShadow: '0 4px 10px rgba(111, 66, 193, 0.2)'
  },
  modalOverlay: {
    position: 'fixed',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000
  },
  modalContent: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '12px',
    width: '380px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
  },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  input: {
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    fontSize: '1rem',
    outlineColor: '#6f42c1'
  },
  modalActions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '10px',
    marginTop: '15px'
  },
  saveBtn: {
    padding: '10px 20px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  cancelBtn: {
    padding: '10px 20px',
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer'
  }
};

export default TeacherProfileView;