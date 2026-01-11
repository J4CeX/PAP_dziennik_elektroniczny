import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { teacherService } from '../../services/api';

const TeacherProfileView = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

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

  if (isLoading) return <div style={styles.container}>Ładowanie profilu...</div>;
  if (!profile) return <div style={styles.container}>Nie znaleziono danych nauczyciela.</div>;

  const genderText = profile.gender === 'K'
    ? 'Kobieta'
    : profile.gender === 'M'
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
            <label style={styles.label}>Tytuł / Stopień naukowy</label>
            <p style={styles.value}>{profile.degree}</p>
          </div>
          <div style={styles.infoItem}>
            <label style={styles.label}>ID Pracownika</label>
            <p style={styles.value}>{profile.id}</p>
          </div>
        </div>
      </div>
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
  value: { fontSize: '1.1em', color: '#222', fontWeight: '500', margin: 0 }
};

export default TeacherProfileView;