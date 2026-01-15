import React, { useState, useEffect } from 'react';
import { teacherService, userService } from '../../services/api';
import { useNotification } from '../../context/NotificationContext';

const TeachersPanel = () => {
  const [teachers, setTeachers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [newPassword, setNewPassword] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    gender: 'Female',
    birthDate: '',
    degree: ''
  });

  const { showError, showSuccess, askConfirm } = useNotification();

  useEffect(() => {
    loadTeachers();
  }, []);

  const openPasswordModal = (userId) => {
      setSelectedUserId(userId);
      setIsPasswordModalOpen(true);
  };

  const handleChangePassword = async (e) => {
      e.preventDefault();
      if (!newPassword) return;

      try {
          await userService.update(selectedUserId, { password: newPassword });
          showSuccess("Zaktualizowano", "Klucz dostępu został zmieniony.");
          setIsPasswordModalOpen(false);
          setNewPassword('');
      } catch (err) {
          showError("Błąd", "Nie udało się zresetować hasła.");
      }
  };

  const removePolishChars = (str) => {
      const map = {
          'ą': 'a', 'ć': 'c', 'ę': 'e', 'ł': 'l', 'ń': 'n', 'ó': 'o', 'ś': 's', 'ź': 'z', 'ż': 'z',
          'Ą': 'a', 'Ć': 'c', 'Ę': 'e', 'Ł': 'l', 'Ń': 'n', 'Ó': 'o', 'Ś': 's', 'Ź': 'z', 'Ż': 'z'
      };
      return str.replace(/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/g, m => map[m]);
  };

  const generateLoginPreview = (name, surname) => {
      if (!name || !surname) return "";
      const cleanName = removePolishChars(name.substring(0, 1).toLowerCase()).replace(/[^a-z]/g, '');
      const cleanSurname = removePolishChars(surname.substring(0, 7).toLowerCase()).replace(/[^a-z]/g, '');
      return `${cleanName}${cleanSurname}@pap.com`;
  };

  const loadTeachers = () => {
    setIsLoading(true);
    teacherService.getAll()
      .then(response => {
        setTeachers(response.data);
        setIsLoading(false);
      })
      .catch(err => {
        setIsLoading(false);
      });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await teacherService.create(formData);
      setIsModalOpen(false);
      setFormData({ name: '', surname: '', gender: 'Female', birthDate: '', degree: '' });
      loadTeachers(); 
      showSuccess("Zatwierdzono", "Nowy członek kadry został dodany.");
    } catch (err) {
      showError("Błąd zapisu", "Sprawdź poprawność danych formularza.");
    }
  };

  const handleDeleteTeacher = async (teacherId) => {
    const confirmed = await askConfirm("Procedura usuwania", `Czy na pewno chcesz usunąć nauczyciela o ID ${teacherId}? Operacja jest nieodwracalna.`);
    if (confirmed) {
      try {
        await teacherService.delete(teacherId);
        showSuccess("Usunięto", "Dane zostały wymazane z bazy.");
        loadTeachers();
      } catch (err) {
        showError("Odmowa dostępu", "Nauczyciel posiada aktywne relacje (wychowawstwo/lekcje).");
      }
    }
  };

  if (isLoading) return <div style={styles.loading}>Inicjalizacja bazy kadrowej...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3 style={styles.title}>Kadra Nauczycielska</h3>
        <button onClick={() => setIsModalOpen(true)} style={styles.glassAddBtn}>
          <span style={{marginRight: '8px'}}>+</span> Dodaj Nauczyciela
        </button>
      </div>

      <div style={styles.listWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Dane Personalne</th>
              <th style={styles.th}>Stopień</th>
              <th style={styles.th}>Email / Login</th>
              <th style={{...styles.th, textAlign: 'right'}}>Zarządzanie</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map(t => (
              <tr key={t.id} style={styles.tr}>
                <td style={{...styles.td, color: 'rgba(255,255,255,0.3)', fontWeight: 'bold'}}>#{t.id}</td>
                <td style={{...styles.td, color: '#fff'}}>
                  <strong>{t.name} {t.surname}</strong>
                  <div style={{fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)'}}>{t.gender === 'Female' ? 'Kobieta' : 'Mężczyzna'} • {t.birthDate}</div>
                </td>
                <td style={styles.td}>
                   <span style={styles.degreeBadge}>{t.degree}</span>
                </td>
                <td style={styles.td}>
                   <span style={styles.emailText}>{t.user?.email || 'Brak konta'}</span>
                </td>
                <td style={{...styles.td, textAlign: 'right'}}>
                  <div style={styles.actionGroup}>
                    <button 
                        onClick={() => openPasswordModal(t.user?.id)}
                        style={styles.actionBtnPass}
                        title="Zmień klucz dostępu"
                        disabled={!t.user?.id}
                    >
                        🔑
                    </button>
                    <button 
                        onClick={() => handleDeleteTeacher(t.id)}
                        style={styles.actionBtnDelete}
                        title="Usuń z bazy"
                    >
                        ✕
                    </button>
                  </div>
                </td>
            </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL SYSTEM */}
      {(isModalOpen || isPasswordModalOpen) && (
        <div style={styles.modalOverlay}>
          <div style={styles.glassModal}>
            <h3 style={styles.modalTitle}>{isModalOpen ? "Nowy Profil Nauczyciela" : "Reset Poświadczeń"}</h3>
            
            <form onSubmit={isModalOpen ? handleSubmit : handleChangePassword} style={styles.form}>
              {isModalOpen && (
                <>
                  <div style={styles.row}>
                    <input type="text" placeholder="Imię" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} style={styles.input} />
                    <input type="text" placeholder="Nazwisko" required value={formData.surname} onChange={e => setFormData({...formData, surname: e.target.value})} style={styles.input} />
                  </div>
                  
                  <div style={styles.previewBox}>
                    <label style={styles.miniLabel}>Wygenerowany identyfikator</label>
                    <div style={styles.previewValue}>{generateLoginPreview(formData.name, formData.surname)}</div>
                  </div>

                  <div style={styles.row}>
                    <select value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})} style={styles.input}>
                      <option value="Female">Kobieta</option>
                      <option value="Male">Mężczyzna</option>
                    </select>
                    <input type="date" required value={formData.birthDate} onChange={e => setFormData({...formData, birthDate: e.target.value})} style={styles.input} />
                  </div>
                  <input type="text" placeholder="Stopień naukowy (mgr, inż...)" required value={formData.degree} onChange={e => setFormData({...formData, degree: e.target.value})} style={styles.input} />
                </>
              )}

              {isPasswordModalOpen && (
                 <input type="password" placeholder="Nowe bezpieczne hasło" required value={newPassword} onChange={e => setNewPassword(e.target.value)} style={styles.input} autoFocus />
              )}

              <div style={styles.modalActions}>
                <button type="button" onClick={() => {setIsModalOpen(false); setIsPasswordModalOpen(false);}} style={styles.cancelBtn}>Anuluj</button>
                <button type="submit" style={styles.submitBtn}>{isModalOpen ? "Utwórz Profil" : "Zaktualizuj"}</button>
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
  loading: { padding: '50px', textAlign: 'center', color: 'rgba(255,255,255,0.4)', letterSpacing: '1px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', padding: '0 10px' },
  title: { fontSize: '1.6rem', fontWeight: '700', color: '#fff', margin: 0 },
  
  glassAddBtn: {
    padding: '12px 24px',
    background: 'rgba(111, 66, 193, 0.15)',
    color: '#a259ff',
    border: '1px solid rgba(111, 66, 193, 0.3)',
    borderRadius: '14px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
  },

  listWrapper: {
    background: 'rgba(255,255,255,0.02)',
    borderRadius: '24px',
    border: '1px solid rgba(255,255,255,0.05)',
    overflow: 'hidden'
  },

  table: { width: '100%', borderCollapse: 'collapse' },
  th: { 
    textAlign: 'left', padding: '15px 20px', 
    color: 'rgba(255,255,255,0.3)', 
    fontSize: '0.75rem', 
    textTransform: 'uppercase', 
    letterSpacing: '1px',
    borderBottom: '1px solid rgba(255,255,255,0.05)'
  },
  tr: { borderBottom: '1px solid rgba(255,255,255,0.02)', transition: 'background 0.2s ease' },
  td: { padding: '18px 20px', fontSize: '0.9rem' },
  
  degreeBadge: {
    padding: '4px 10px',
    background: 'rgba(255,255,255,0.05)',
    borderRadius: '8px',
    color: 'rgba(255,255,255,0.7)',
    fontSize: '0.8rem',
    border: '1px solid rgba(255,255,255,0.1)'
  },

  emailText: { color: '#a259ff', fontWeight: '500' },

  actionGroup: { display: 'flex', gap: '10px', justifyContent: 'flex-end' },
  actionBtnPass: {
    background: 'rgba(255, 193, 7, 0.05)', border: '1px solid rgba(255, 193, 7, 0.2)',
    color: '#ffc107', width: '34px', height: '34px', borderRadius: '10px',
    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
  },
  actionBtnDelete: {
    background: 'rgba(220, 53, 69, 0.1)', border: '1px solid rgba(220, 53, 69, 0.2)',
    color: '#ff4d4d', width: '34px', height: '34px', borderRadius: '10px',
    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold'
  },

  // MODALE
  modalOverlay: {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)',
    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 3000
  },
  glassModal: {
    background: '#0d0d0f', border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '28px', padding: '40px', width: '450px', boxShadow: '0 40px 80px rgba(0,0,0,0.6)'
  },
  modalTitle: { margin: '0 0 30px 0', fontSize: '1.6rem', fontWeight: '700', color: '#fff' },
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  row: { display: 'flex', gap: '15px' },
  input: {
    padding: '14px 18px', background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px',
    color: '#fff', fontSize: '1rem', outline: 'none', width: '100%', boxSizing: 'border-box'
  },
  previewBox: {
    padding: '14px', background: 'rgba(111, 66, 193, 0.08)',
    borderRadius: '14px', border: '1px dashed rgba(111, 66, 193, 0.3)'
  },
  miniLabel: { fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '4px' },
  previewValue: { color: '#a259ff', fontWeight: 'bold', fontSize: '0.95rem' },
  modalActions: { display: 'flex', justifyContent: 'flex-end', gap: '15px', marginTop: '20px' },
  submitBtn: {
    padding: '13px 28px', background: 'linear-gradient(135deg, #6f42c1 0%, #a259ff 100%)',
    color: '#fff', border: 'none', borderRadius: '14px', fontWeight: '700', cursor: 'pointer'
  },
  cancelBtn: { background: 'transparent', color: 'rgba(255,255,255,0.4)', border: 'none', cursor: 'pointer', fontWeight: '600' }
};

export default TeachersPanel;