import React, { useEffect, useState } from 'react';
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
      showError("Błąd", "Nie udało się pobrać listy rodziców.");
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
    if (!formData.name || !formData.surname) return "wypełnij dane...";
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
    if (!formData.gender) return showError("Błąd", "Wybierz płeć.");
    if (selectedStudents.length === 0) return showError("Błąd", "Musisz przypisać przynajmniej jedno dziecko.");

    try {
      const payload = { ...formData, studentIds: selectedStudents.map(s => s.id) };
      await parentService.create(payload);
      showSuccess("Sukces", "Rodzic utworzony.");
      closeMainModal();
      loadData();
    } catch (err) {
      showError("Błąd", "Nie udało się utworzyć rodzica.");
    }
  };

  const closeMainModal = () => {
    setIsModalOpen(false);
    setFormData({ name: '', surname: '', gender: '', birthDate: '' });
    setSelectedStudents([]);
    setSearchTerm('');
  };

  const handleDeleteParent = async (parentId) => {
    // Poprawka: sprawdzamy czy ID nie jest undefined przed wywołaniem API
    if (!parentId) {
        showError("Błąd", "Nieprawidłowe ID rodzica.");
        return;
    }

    const confirmed = await askConfirm("Usuwanie", `Czy na pewno usunąć rodzica o ID ${parentId}?`);
    if (confirmed) {
      try {
        await parentService.delete(parentId);
        showSuccess("Usunięto", "Rodzic usunięty.");
        loadData();
      } catch (err) {
        showError("Błąd", "Nie udało się usunąć rodzica.");
      }
    }
  };

  if (loading) return <div style={{ padding: 20 }}>Ładowanie danych...</div>;

  return (
    <div style={{ padding: 20 }}>
      <div style={{ marginBottom: 20 }}>
        <button onClick={() => setIsModalOpen(true)} style={styles.addBtn}>+ Dodaj Rodzica</button>
      </div>

      <ParentList
        parents={parents}
        onDelete={handleDeleteParent}
        onPasswordClick={(userId) => { setSelectedUserId(userId); setIsPasswordModalOpen(true); }}
      />

      {isModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3 style={{ marginTop: 0 }}>Nowy Rodzic</h3>
            <form onSubmit={handleCreateParent} style={styles.form}>
              <div style={styles.row}>
                <input placeholder="Imię" required style={styles.input} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                <input placeholder="Nazwisko" required style={styles.input} value={formData.surname} onChange={e => setFormData({...formData, surname: e.target.value})} />
              </div>

              <div style={styles.emailPreview}>
                <small>Podgląd e-mail: <strong>{getEmailPreview()}</strong></small>
              </div>

              <div style={styles.row}>
                <div style={{ flex: 1 }}>
                   <label style={styles.label}>Płeć</label>
                   <select required style={styles.input} value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})}>
                     <option value="" disabled>Wybierz...</option>
                     <option value="Female">Kobieta</option>
                     <option value="Male">Mężczyzna</option>
                   </select>
                </div>
                <div style={{ flex: 1 }}>
                   <label style={styles.label}>Data urodzenia</label>
                   <input type="date" required style={styles.input} value={formData.birthDate} onChange={e => setFormData({...formData, birthDate: e.target.value})} />
                </div>
              </div>

              <div style={styles.searchContainer}>
                <label style={styles.label}>Przypisz dzieci</label>
                <input
                  type="text"
                  placeholder="Szukaj ucznia..."
                  style={styles.input}
                  value={searchTerm}
                  onChange={(e) => {setSearchTerm(e.target.value); setShowDropdown(true);}}
                />
                {showDropdown && searchTerm && (
                  <div style={styles.dropdown}>
                    {filteredStudents.map(s => (
                      <div key={s.id} style={styles.option} onClick={() => handleAddStudent(s)}>
                        {s.name} {s.surname}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div style={styles.selectedList}>
                {selectedStudents.map(s => (
                  <div key={s.id} style={styles.tag}>
                    {s.name} {s.surname}
                    <span onClick={() => setSelectedStudents(selectedStudents.filter(x => x.id !== s.id))} style={styles.removeTag}>×</span>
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

      {/* Modal Hasła */}
      {isPasswordModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3>Zmień hasło</h3>
            <input type="password" placeholder="Nowe hasło" style={styles.input} value={newPassword} onChange={e => setNewPassword(e.target.value)} />
            <div style={styles.modalActions}>
              <button onClick={() => setIsPasswordModalOpen(false)} style={styles.cancelBtn}>Anuluj</button>
              <button onClick={async () => {
                 try {
                   await userService.update(selectedUserId, { password: newPassword });
                   showSuccess("Sukces", "Hasło zmienione.");
                   setIsPasswordModalOpen(false);
                   setNewPassword('');
                 } catch(e) { showError("Błąd", "Nie udało się zmienić hasła."); }
              }} style={styles.saveBtn}>Zmień</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  addBtn: { padding: '10px 15px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 },
  modalContent: { backgroundColor: '#fff', padding: '20px', borderRadius: '8px', width: '450px', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' },
  form: { display: 'flex', flexDirection: 'column', gap: '10px' },
  row: { display: 'flex', gap: '10px' },
  input: { padding: '8px 12px', borderRadius: '4px', border: '1px solid #ccc', width: '100%', boxSizing: 'border-box' },
  label: { fontSize: '0.8rem', fontWeight: 'bold', color: '#555', marginBottom: '2px', display: 'block' },
  emailPreview: { backgroundColor: '#f8f9fa', padding: '6px 10px', borderRadius: '4px', border: '1px solid #e9ecef' },
  searchContainer: { position: 'relative' },
  dropdown: { position: 'absolute', top: '100%', left: 0, right: 0, maxHeight: '120px', overflowY: 'auto', backgroundColor: '#fff', border: '1px solid #ddd', zIndex: 10, borderRadius: '4px' },
  option: { padding: '8px', cursor: 'pointer', borderBottom: '1px solid #eee' },
  selectedList: { display: 'flex', flexWrap: 'wrap', gap: '6px' },
  tag: { backgroundColor: '#e7f3ff', color: '#007bff', padding: '4px 10px', borderRadius: '16px', fontSize: '0.85rem', display: 'flex', alignItems: 'center' },
  removeTag: { marginLeft: '8px', cursor: 'pointer', fontWeight: 'bold' },
  modalActions: { display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '15px' },
  saveBtn: { padding: '10px 20px', backgroundColor: '#6f42c1', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  cancelBtn: { padding: '10px 20px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }
};

export default ParentsPanel;