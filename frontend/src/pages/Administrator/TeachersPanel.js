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
          showSuccess("Sukces", "Hasło zostało pomyślnie zmienione!");
          setIsPasswordModalOpen(false);
          setNewPassword('');
      } catch (err) {
          showError("Błąd", "Błąd podczas zmiany hasła.");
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
      
      // Najpierw zamieniamy polskie znaki na angielskie
      const cleanName = removePolishChars(name.substring(0, 1).toLowerCase());
      const cleanSurname = removePolishChars(surname.substring(0, 7).toLowerCase());
      
      // Usuwamy wszystko, co nie jest literą a-z (na wszelki wypadek)
      const safeName = cleanName.replace(/[^a-z]/g, '');
      const safeSurname = cleanSurname.replace(/[^a-z]/g, '');
      
      return `${safeName}${safeSurname}@pap.com`;
  };

  const loadTeachers = () => {
    setIsLoading(true);
    teacherService.getAll()
      .then(response => {
        setTeachers(response.data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Błąd pobierania nauczycieli:", err);
        setIsLoading(false);
      });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("Wysyłane dane:", formData);
      const response = await teacherService.create(formData);
      console.log("Odpowiedź serwera:", response.data);
      
      setIsModalOpen(false);
      setFormData({ name: '', surname: '', gender: 'Female', birthDate: '', degree: '' });
      loadTeachers(); 
      showSuccess("Sukces", "Nauczyciel został dodany pomyślnie!");
    } catch (err) {
      console.error("Błąd dodawania nauczyciela:", err.response?.data || err.message);
      showError("Błąd", "Wystąpił błąd przy zapisie danych.");
    }
  };

  const handleDeleteTeacher = async (teacherId) => {
    const confirmed = await askConfirm("Potwierdzenie", `Czy na pewno chcesz usunąć nauczyciela o ID ${teacherId} oraz jego konto użytkownika?`);
    if (confirmed) {
      try {
        await teacherService.delete(teacherId);
        showSuccess("Sukces", "Nauczyciel został usunięty.");
        loadTeachers(); // Odświeżenie listy
      } catch (err) {
        console.error("Błąd usuwania:", err);
        const errorMsg = err.response?.data || "Nie udało się usunąć nauczyciela. Upewnij się, że nie jest wychowawcą i nie prowadzi lekcji.";
        showError("Błąd", errorMsg);
      }
    }
  };

  if (isLoading) return <p>Ładowanie listy nauczycieli...</p>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3>Zarządzanie Nauczycielami</h3>
        <button onClick={() => setIsModalOpen(true)} style={styles.addBtn}>+ Dodaj Nauczyciela</button>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Imię i Nazwisko</th>
            <th style={styles.th}>Stopień/Tytuł</th>
            <th style={styles.th}>Płeć</th>
            <th style={styles.th}>Data urodzenia</th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Akcje</th>
          </tr>
        </thead>
        <tbody>
          {teachers.map(t => (
            <tr key={t.id} style={styles.tr}>
              <td style={styles.td}>{t.id}</td>
              <td style={styles.td}><strong>{t.name} {t.surname}</strong></td>
              <td style={styles.td}>{t.degree}</td>
              <td style={styles.td}>{t.gender}</td>
              <td style={styles.td}>{t.birthDate}</td>
              <td style={styles.td}>{t.user?.email}</td>
              <td style={styles.td}>
                  <button 
                      onClick={() => openPasswordModal(t.user?.id)}
                      style={{...styles.addBtn, backgroundColor: '#ffc107', color: '#000', fontSize: '0.8rem', padding: '5px 10px'}}
                  >
                      🔑 Hasło
                  </button>
                  <button 
                      onClick={() => handleDeleteTeacher(t.id)}
                      style={{...styles.actionBtn, backgroundColor: '#dc3545', color: '#fff'}}
                  >
                      Usuń
                  </button>
              </td>
          </tr>
          ))}
        </tbody>
      </table>

      {isModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3>Dodaj Nowego Nauczyciela</h3>
            <form onSubmit={handleSubmit} style={styles.form}>
              <input 
                type="text" placeholder="Imię" required 
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                style={styles.input}
              />
              <input 
                type="text" placeholder="Nazwisko" required 
                value={formData.surname} onChange={e => setFormData({...formData, surname: e.target.value})}
                style={styles.input}
              />
              <div style={{...styles.input, backgroundColor: '#f8f9fa', color: '#666', fontSize: '0.9rem', border: '1px dashed #ccc'}}>
                  <strong>Wygenerowany email: </strong> 
                  {generateLoginPreview(formData.name, formData.surname)}
              </div>
              <select 
                value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})}
                style={styles.input}
              >
                <option value="Female">Kobieta</option>
                <option value="Male">Mężczyzna</option>
              </select>
              <input 
                type="date" required 
                value={formData.birthDate} onChange={e => setFormData({...formData, birthDate: e.target.value})}
                style={styles.input}
              />
              <input 
                type="text" placeholder="Stopień naukowy (np. mgr inż.)" required 
                value={formData.degree} onChange={e => setFormData({...formData, degree: e.target.value})}
                style={styles.input}
              />
              <div style={styles.modalActions}>
                <button type="button" onClick={() => setIsModalOpen(false)} style={styles.cancelBtn}>Anuluj</button>
                <button type="submit" style={styles.saveBtn}>Zapisz</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {isPasswordModalOpen && (
          <div style={styles.modalOverlay}>
              <div style={styles.modalContent}>
                  <h3>Zmień hasło użytkownika</h3>
                  <form onSubmit={handleChangePassword} style={styles.form}>
                      <input 
                          type="password" 
                          placeholder="Wpisz nowe hasło" 
                          required 
                          value={newPassword} 
                          onChange={e => setNewPassword(e.target.value)}
                          style={styles.input}
                          autoFocus
                      />
                      <div style={styles.modalActions}>
                          <button type="button" onClick={() => setIsPasswordModalOpen(false)} style={styles.cancelBtn}>Anuluj</button>
                          <button type="submit" style={{...styles.saveBtn, backgroundColor: '#ffc107', color: '#000'}}>Zaktualizuj hasło</button>
                      </div>
                  </form>
              </div>
          </div>
      )}
    </div>
  );
};

const styles = {
  container: { backgroundColor: '#fff', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  addBtn: { padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', padding: '12px', borderBottom: '2px solid #eee', color: '#666' },
  td: { padding: '12px', borderBottom: '1px solid #eee' },
  degreeBadge: { backgroundColor: '#e9ecef', padding: '4px 8px', borderRadius: '4px', fontSize: '0.85em' },
  actionBtn: { 
    padding: '5px 10px', 
    border: 'none', 
    borderRadius: '4px', 
    cursor: 'pointer', 
    fontSize: '0.8rem',
    fontWeight: 'bold'
  },
  
  // Style Modala
  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000 },
  modalContent: { backgroundColor: 'white', padding: '30px', borderRadius: '8px', width: '400px', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  input: { padding: '10px', borderRadius: '4px', border: '1px solid #ddd', fontSize: '1em' },
  modalActions: { display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' },
  saveBtn: { padding: '10px 20px', backgroundColor: '#6f42c1', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  cancelBtn: { padding: '10px 20px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }
};

export default TeachersPanel;