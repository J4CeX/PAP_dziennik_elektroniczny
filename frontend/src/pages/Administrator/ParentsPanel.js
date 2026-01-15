import React, { useState, useEffect } from 'react';
import { parentService, userService, studentService } from '../../services/api';
import ParentList from '../../components/Administrator/ParentsList';
import { useNotification } from '../../context/NotificationContext';

const ParentsPanel = () => {
  const [parents, setParents] = useState([]);
  const [allStudents, setAllStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [newPassword, setNewPassword] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    gender: '',
    birthDate: ''
  });

  const { showError, showSuccess, askConfirm } = useNotification();

  useEffect(() => {
    loadData();
    fetchStudents();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await parentService.getAll();
      setParents(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      showError("Błąd systemowy", "Nie udało się zsynchronizować bazy rodziców.");
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      const res = await studentService.getAll();
      setAllStudents(res.data);
    } catch (err) {
      console.error("Błąd pobierania uczniów:", err);
    }
  };

  const removePolishChars = (str) => {
    const map = { 'ą': 'a', 'ć': 'c', 'ę': 'e', 'ł': 'l', 'ń': 'n', 'ó': 'o', 'ś': 's', 'ź': 'z', 'ż': 'z' };
    return str.toLowerCase().replace(/[ąćęłńóśźż]/g, m => map[m]);
  };

  const getEmailPreview = () => {
    if (!formData.name || !formData.surname) return "Oczekiwanie na dane...";
    const cleanName = removePolishChars(formData.name);
    const cleanSurname = removePolishChars(formData.surname);
    const base = (cleanName.substring(0, 1) + (cleanSurname.length > 7 ? cleanSurname.substring(0, 7) : cleanSurname)).replace(/[^a-z]/g, "");
    return `${base}.parent@pap.com`;
  };

  const filteredStudents = allStudents.filter(s =>
    (s.name + " " + s.surname).toLowerCase().includes(searchTerm.toLowerCase()) &&
    !selectedStudents.find(sel => sel.id === s.id)
  );

  const handleAddStudent = (student) => {
    setSelectedStudents([...selectedStudents, student]);
    setSearchTerm('');
    setShowDropdown(false);
  };

  const handleCreateParent = async (e) => {
    e.preventDefault();
    if (!formData.gender) return showError("Błąd", "Wybierz płeć rodzica.");
    if (selectedStudents.length === 0) return showError("Błąd", "Przypisz przynajmniej jedno dziecko.");

    try {
      const payload = { ...formData, studentIds: selectedStudents.map(s => s.id) };
      await parentService.create(payload);
      showSuccess("Zatwierdzono", "Nowy profil rodzica został utworzony.");
      closeMainModal();
      loadData();
    } catch (err) {
      showError("Błąd", "Wystąpił problem podczas tworzenia konta.");
    }
  };

  const closeMainModal = () => {
    setIsModalOpen(false);
    setFormData({ name: '', surname: '', gender: '', birthDate: '' });
    setSelectedStudents([]);
    setSearchTerm('');
  };

  const handleDeleteParent = async (parentId) => {
    if (!parentId) return;
    const confirmed = await askConfirm("Procedura usuwania", `Czy na pewno usunąć rodzica o ID #${parentId}?`);
    if (confirmed) {
      try {
        await parentService.delete(parentId);
        showSuccess("Wymazano", "Dane rodzica zostały usunięte z systemu.");
        loadData();
      } catch (err) {
        showError("Błąd", "Nie udało się usunąć rekordu.");
      }
    }
  };

  if (loading) return <div style={styles.loading}>Skanowanie bazy rodziców...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3 style={styles.title}>Panel Opiekunów</h3>
        <button onClick={() => setIsModalOpen(true)} style={styles.glassAddBtn}>
          <span style={{marginRight: '8px'}}>+</span> Dodaj Rodzica
        </button>
      </div>

      <ParentList
        parents={parents}
        onDelete={handleDeleteParent}
        onPasswordClick={(userId) => { setSelectedUserId(userId); setIsPasswordModalOpen(true); }}
      />

      {/* MODAL GŁÓWNY */}
      {isModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.glassModal}>
            <h3 style={styles.modalTitle}>Nowy Profil Opiekuna</h3>
            <form onSubmit={handleCreateParent} style={styles.form}>
              <div style={styles.row}>
                <input placeholder="Imię" required style={styles.input} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                <input placeholder="Nazwisko" required style={styles.input} value={formData.surname} onChange={e => setFormData({...formData, surname: e.target.value})} />
              </div>

              <div style={styles.previewBox}>
                <label style={styles.miniLabel}>Wygenerowany identyfikator</label>
                <div style={styles.previewValue}>{getEmailPreview()}</div>
              </div>

              <div style={styles.row}>
                <div style={{ flex: 1 }}>
                   <label style={styles.miniLabel}>Płeć</label>
                   <select required style={styles.input} value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})}>
                     <option value="" disabled>Wybierz...</option>
                     <option value="Female">Kobieta</option>
                     <option value="Male">Mężczyzna</option>
                   </select>
                </div>
                <div style={{ flex: 1 }}>
                   <label style={styles.miniLabel}>Data urodzenia</label>
                   <input type="date" required style={styles.input} value={formData.birthDate} onChange={e => setFormData({...formData, birthDate: e.target.value})} />
                </div>
              </div>

              <div style={styles.searchContainer}>
                <label style={styles.miniLabel}>Powiązanie z uczniami</label>
                <input
                  type="text"
                  placeholder="Szukaj po nazwisku..."
                  style={styles.input}
                  value={searchTerm}
                  onChange={(e) => {setSearchTerm(e.target.value); setShowDropdown(true);}}
                />
                {showDropdown && searchTerm && (
                  <div style={styles.dropdown}>
                    {filteredStudents.map(s => (
                      <div key={s.id} style={styles.option} onClick={() => handleAddStudent(s)}>
                        {s.name} {s.surname} <small style={{opacity: 0.5}}>(ID: {s.id})</small>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div style={styles.selectedList}>
                {selectedStudents.map(s => (
                  <div key={s.id} style={styles.tag}>
                    {s.name} {s.surname}
                    <span onClick={() => setSelectedStudents(selectedStudents.filter(x => x.id !== s.id))} style={styles.removeTag}>✕</span>
                  </div>
                ))}
              </div>

              <div style={styles.modalActions}>
                <button type="button" onClick={closeMainModal} style={styles.cancelBtn}>Anuluj</button>
                <button type="submit" style={styles.saveBtn}>Utwórz konto</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL HASŁA */}
      {isPasswordModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.glassModal}>
            <h3 style={styles.modalTitle}>Reset poświadczeń</h3>
            <div style={styles.field}>
                <label style={styles.miniLabel}>Nowe hasło dostępowe</label>
                <input type="password" placeholder="••••••••" style={styles.input} value={newPassword} onChange={e => setNewPassword(e.target.value)} autoFocus />
            </div>
            <div style={styles.modalActions}>
              <button onClick={() => setIsPasswordModalOpen(false)} style={styles.cancelBtn}>Anuluj</button>
              <button onClick={async () => {
                 try {
                   await userService.update(selectedUserId, { password: newPassword });
                   showSuccess("Sukces", "Klucz dostępu został zmieniony.");
                   setIsPasswordModalOpen(false);
                   setNewPassword('');
                 } catch(e) { showError("Błąd", "Nie udało się zaktualizować hasła."); }
              }} style={styles.saveBtn}>Zatwierdź</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { animation: 'fadeIn 0.5s ease' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', padding: '0 10px' },
  title: { fontSize: '1.6rem', fontWeight: '700', color: '#fff', margin: 0 },
  loading: { padding: '50px', textAlign: 'center', color: 'rgba(255,255,255,0.4)', letterSpacing: '1px' },
  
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

  modalOverlay: { 
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
    backgroundColor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', 
    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 3000 
  },
  glassModal: { 
    background: '#0d0d0f', border: '1px solid rgba(255,255,255,0.1)', 
    borderRadius: '28px', padding: '40px', width: '480px', boxShadow: '0 40px 80px rgba(0,0,0,0.6)' 
  },
  modalTitle: { margin: '0 0 25px 0', fontSize: '1.5rem', fontWeight: '700', color: '#fff' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  row: { display: 'flex', gap: '12px' },
  field: { display: 'flex', flexDirection: 'column', gap: '8px' },
  input: { 
    padding: '14px 18px', background: 'rgba(255,255,255,0.03)', 
    border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', 
    color: '#fff', fontSize: '1rem', outline: 'none', width: '100%', boxSizing: 'border-box' 
  },
  miniLabel: { fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' },
  
  previewBox: { padding: '14px', background: 'rgba(111, 66, 193, 0.08)', borderRadius: '14px', border: '1px dashed rgba(111, 66, 193, 0.3)' },
  previewValue: { color: '#a259ff', fontWeight: 'bold', fontSize: '0.95rem' },

  searchContainer: { position: 'relative' },
  dropdown: { 
    position: 'absolute', top: '100%', left: 0, right: 0, maxHeight: '160px', 
    overflowY: 'auto', backgroundColor: '#1a1a1c', border: '1px solid rgba(255,255,255,0.1)', 
    zIndex: 10, borderRadius: '14px', marginTop: '5px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' 
  },
  option: { padding: '12px 18px', cursor: 'pointer', borderBottom: '1px solid rgba(255,255,255,0.03)', color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' },
  
  selectedList: { display: 'flex', flexWrap: 'wrap', gap: '8px' },
  tag: { 
    backgroundColor: 'rgba(0, 255, 242, 0.05)', color: '#00fff2', 
    padding: '6px 14px', borderRadius: '10px', fontSize: '0.8rem', 
    display: 'flex', alignItems: 'center', border: '1px solid rgba(0, 255, 242, 0.2)' 
  },
  removeTag: { marginLeft: '10px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem' },

  modalActions: { display: 'flex', justifyContent: 'flex-end', gap: '15px', marginTop: '20px' },
  saveBtn: { 
    padding: '13px 28px', background: 'linear-gradient(135deg, #6f42c1 0%, #a259ff 100%)', 
    color: 'white', border: 'none', borderRadius: '14px', cursor: 'pointer', fontWeight: 'bold' 
  },
  cancelBtn: { background: 'transparent', color: 'rgba(255,255,255,0.4)', border: 'none', cursor: 'pointer', fontWeight: '600' }
};

export default ParentsPanel;