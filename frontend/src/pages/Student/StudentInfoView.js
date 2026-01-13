import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { studentService, userService } from '../../services/api';

const InfoItem = ({ label, value }) => (
    <div style={{ marginBottom: '10px', borderBottom: '1px dotted #eee', paddingBottom: '5px' }}>
        <strong style={{ display: 'inline-block', width: '200px', color: '#555' }}>{label}:</strong>
        <span style={{ fontWeight: 'bold', color: '#333' }}>{value}</span>
    </div>
);

const StudentInfoView = () => {
  const { user } = useAuth();
  const studentId = user?.id; 
  const [infoData, setInfoData] = useState(null); 
  const [isLoading, setIsLoading] = useState(true); 
  const [error, setError] = useState(null); 

  // Stany dla modala zmiany hasła
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (studentId) {
      loadStudentData();
    }
  }, [studentId]); 

  const loadStudentData = () => {
    setIsLoading(true);
    setError(null);
    studentService
      .getById(studentId) 
      .then((response) => {
        setInfoData(response.data);
      })
      .catch(err => {
        console.error("Błąd ładowania danych personalnych:", err);
        setError("Wystąpił błąd podczas ładowania danych personalnych.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 4) {
      alert("Hasło musi mieć co najmniej 4 znaki.");
      return;
    }

    setIsSubmitting(true);
    try {
      // Używamy ID użytkownika z relacji w infoData
      const userId = infoData.user?.id;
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

  if (isLoading) {
    return (<div style={{ padding: '20px' }}><h2>👤 Dane Studenta</h2><p>Ładowanie informacji...</p></div>);
  }
  if (error) {
    return (<div style={{ padding: '20px', color: 'red' }}><h2>Błąd</h2><p>{error}</p></div>);
  }
  
  if (!infoData) {
      return (<div style={{ padding: '20px' }}><h2>👤 Dane Studenta</h2><p>Brak danych do wyświetlenia.</p></div>);
  }

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
      <h1>Dane Personalne</h1>
      <p>Podstawowe informacje identyfikujące studenta w systemie.</p>
      
      <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', backgroundColor: '#f9f9f9', position: 'relative' }}>
        <InfoItem label="ID Studenta" value={infoData.id} />
        <InfoItem label="Imię" value={infoData.name} />
        <InfoItem label="Nazwisko" value={infoData.surname} />
        <InfoItem label="Płeć" value={infoData.gender === 'Male' ? 'Mężczyzna' : 'Kobieta'} />
        <InfoItem label="Data Urodzenia" value={infoData.birthDate} />
        <InfoItem label="Rozpoczęcie Nauki" value={infoData.admissionDate} />
        <InfoItem label="Klasa" value={infoData.group ? `${infoData.group.groupNumber}${infoData.group.groupSign}` : 'Brak przypisania'} />
        <InfoItem label="Email logowania" value={infoData.user?.email || 'Brak konta'} />

        <div style={{ marginTop: '20px', textAlign: 'right' }}>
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
            <h3 style={{ marginTop: 0 }}>Ustaw nowe hasło</h3>
            <p style={{ fontSize: '0.9rem', color: '#666' }}>Wprowadź nowe hasło, którego będziesz używać do logowania.</p>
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
  passwordBtn: {
    padding: '10px 15px',
    backgroundColor: '#ffc107',
    color: '#000',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '0.9rem'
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
    width: '350px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
  },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  input: {
    padding: '12px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: '1rem'
  },
  modalActions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '10px',
    marginTop: '10px'
  },
  saveBtn: {
    padding: '10px 20px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  cancelBtn: {
    padding: '10px 20px',
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer'
  }
};

export default StudentInfoView;