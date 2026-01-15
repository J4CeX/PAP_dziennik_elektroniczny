import React, { useEffect, useState } from 'react';
import { studentService, teacherService, groupService, userService } from '../../services/api';
import StudentsList from '../../components/Administrator/StudentsList';
import { useNotification } from '../../context/NotificationContext';

const StudentsPanel = () => {
  const [groups, setGroups] = useState([]);
  const [allGroupsFromDb, setAllGroupsFromDb] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);

  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [newPassword, setNewPassword] = useState('');

  const [isMoveModalOpen, setIsMoveModalOpen] = useState(false);
  const [selectedStudentForMove, setSelectedStudentForMove] = useState(null);
  const [targetGroupId, setTargetGroupId] = useState('');

  const [groupFormData, setGroupFormData] = useState({
    groupNumber: '', groupSign: '', tutorId: '', establishmentDate: '', graduationDate: ''
  });
  const [studentFormData, setStudentFormData] = useState({
    name: '', surname: '', gender: 'Male', birthDate: '',
    admissionDate: new Date().toISOString().split('T')[0], groupId: ''
  });
  const { showError, showWarning, showSuccess, askConfirm } = useNotification();

  useEffect(() => {
    loadData();
  }, []);

  const openMoveModal = (studentId) => {
    setSelectedStudentForMove(studentId);
    setIsMoveModalOpen(true);
  };

  const handleMoveStudent = async (e) => {
    e.preventDefault();
    if (!targetGroupId) return;

    try {
      await studentService.update(selectedStudentForMove, { 
        group: { id: parseInt(targetGroupId) } 
      });
      
      showSuccess("Przeniesiono", "Uczeń został pomyślnie przeniesiony do nowej klasy.");
      setIsMoveModalOpen(false);
      setTargetGroupId('');
      loadData(); 
    } catch (err) {
      showError("Błąd", "Nie udało się przenieść ucznia.");
    }
  };

  const handleOpenAddGroup = () => {
    if (teachers.length === 0) {
      showError("Brak nauczycieli", "Najpierw dodaj nauczyciela, aby móc utworzyć klasę i przypisać jej wychowawcę.");
    } else {
      setIsModalOpen(true);
    }
  };

  const handleOpenAddStudent = () => {
    if (allGroupsFromDb.length === 0) {
      showError("Brak klas", "Najpierw musisz utworzyć przynajmniej jedną klasę, aby móc przypisać do niej ucznia.");
    } else {
      setIsStudentModalOpen(true);
    }
  };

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
      
      const cleanName = removePolishChars(name.substring(0, 1).toLowerCase());
      const cleanSurname = removePolishChars(surname.substring(0, 7).toLowerCase());
      
      const safeName = cleanName.replace(/[^a-z]/g, '');
      const safeSurname = cleanSurname.replace(/[^a-z]/g, '');
      
      return `${safeName}${safeSurname}@pap.com`;
  };

  const handleDeleteStudent = async (studentId) => {
  const confirmed = await askConfirm("Usuwanie ucznia", "Czy jesteś pewien ze chcesz usunąć ucznia o ID ${studentId}?");
  if (confirmed) {
    try {
      await studentService.delete(studentId);
      showSuccess("Usunięto", "Uczeń został usunięty.");
      loadData(); 
    } catch (err) {
      console.error("Błąd usuwania:", err);
      showError("Błąd", "Nie udało się usunąć ucznia.");
    }
  }
};

  const handleDeleteGroup = async (className) => {
      const groupToDelete = groups.find(g => g.className === className);
      
      if (groupToDelete && groupToDelete.students.length > 0) {
        showError("Klasa nie jest pusta", "Nie można usunąć klasy, która zawiera uczniów. Najpierw usuń ich z systemu.");
        return;
      }

      const confirmed = await askConfirm("Usuwanie klasy", `Czy na pewno chcesz usunąć klasę ${className}?`);
      if (confirmed) {
          try {
              const dbGroup = allGroupsFromDb.find(g => `${g.groupNumber}${g.groupSign}` === className);
              
              if (dbGroup) {
                  await groupService.delete(dbGroup.id);
                  showSuccess("Usunięto", "Klasa została usunięta.");
                  loadData();
              }
          } catch (err) {
              console.error("Błąd usuwania klasy:", err);
              showError("Błąd", "Nie udało się usunąć klasy. Upewnij się, że nie jest ona powiązana z planem lekcji.");
          }
      }
  };

  const loadData = () => {
    setLoading(true);
    Promise.all([
      studentService.getAll(),
      groupService.getAll(),
      teacherService.getAll()
    ])
      .then(([resStudents, resGroups, resTeachers]) => {
        const students = Array.isArray(resStudents.data) ? resStudents.data : [];
        const groupsDb = Array.isArray(resGroups.data) ? resGroups.data : [];
        
        setAllGroupsFromDb(groupsDb);
        setTeachers(Array.isArray(resTeachers.data) ? resTeachers.data : []);

        const map = {};
        groupsDb.forEach(g => {
          const mapKey = `${g.groupNumber}|${g.groupSign || ''}`;
          
          const tutor = g.classTutor 
            ? `${g.classTutor.degree} ${g.classTutor.name} ${g.classTutor.surname}`
            : 'Brak wychowawcy';

          map[mapKey] = { 
            number: g.groupNumber, 
            sign: g.groupSign, 
            tutorName: tutor, 
            students: [] 
          };
        });

        students.forEach(s => {
          const g = s.group || {};
          if (g.groupNumber) {
            const mapKey = `${g.groupNumber}|${g.groupSign || ''}`;
            if (map[mapKey]) {
              map[mapKey].students.push(s);
            }
          }
        });

        const grouped = Object.keys(map).map(k => ({
          className: `${map[k].number}${map[k].sign}`,
          tutor: map[k].tutorName, 
          students: map[k].students
        })).sort((a, b) => a.className.localeCompare(b.className, undefined, { numeric: true }));

        setGroups(grouped);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError('Błąd połączenia z bazą danych.');
        setLoading(false);
      });
  };

  const handleCreateGroup = async (e) => {
    e.preventDefault();
    try {
      await groupService.create(groupFormData);
      showSuccess("Sukces", "Klasa została utworzona!");
      setIsModalOpen(false);
      setGroupFormData({ groupNumber: '', groupSign: '', tutorId: '', establishmentDate: '', graduationDate: '' });
      loadData();
    } catch (err) { 
      showError("Błąd", "Nie udało się utworzyć klasy: " + (err.response?.data || "Błąd serwera")); 
    }
  };

  const handleCreateStudent = async (e) => {
    e.preventDefault();
    try {
      await studentService.create({ ...studentFormData, group: { id: parseInt(studentFormData.groupId) } });
      showSuccess("Sukces", "Uczeń dodany!");
      setIsStudentModalOpen(false);
      setStudentFormData({ name: '', surname: '', gender: 'Male', birthDate: '', admissionDate: new Date().toISOString().split('T')[0], groupId: '' });
      loadData();
    } catch (err) { 
      showError("Błąd", "Błąd zapisu ucznia"); 
    }
  };

  if (loading) return <div style={{ padding: 20 }}>Ładowanie danych...</div>;

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: 'flex', gap: '10px', marginBottom: 20 }}>
        <button onClick={handleOpenAddGroup} style={styles.addBtn}>+ Dodaj Klasę</button>
        <button 
          onClick={handleOpenAddStudent} 
          style={{...styles.addBtn, backgroundColor: '#28a745'}}
        >
          + Dodaj Ucznia
        </button>
      </div>

      {error && <p style={{color: 'red'}}>{error}</p>}
      
      <StudentsList
        groups={groups}
        onDelete={handleDeleteStudent}
        onPasswordClick={openPasswordModal}
        onDeleteGroup={handleDeleteGroup}
        onMoveClick={openMoveModal}
      />

      {isModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3>Nowa Klasa</h3>
            <form onSubmit={handleCreateGroup} style={styles.form}>
              <input type="number" placeholder="Numer" required value={groupFormData.groupNumber}
                onChange={e => setGroupFormData({...groupFormData, groupNumber: e.target.value === "" ? "" : parseInt(e.target.value)})} style={styles.input} />
              <input type="text" placeholder="Znak" required value={groupFormData.groupSign}
                onChange={e => setGroupFormData({...groupFormData, groupSign: e.target.value})} style={styles.input} />

              <label style={styles.label}>Wychowawca:</label>
              <select required value={groupFormData.tutorId} 
                onChange={e => setGroupFormData({...groupFormData, tutorId: e.target.value === "" ? "" : parseInt(e.target.value)})} style={styles.input}>
                <option value="">-- Wybierz nauczyciela --</option>
                {teachers.map(t => <option key={t.id} value={t.id}>{t.degree} {t.name} {t.surname}</option>)}
              </select>

              <label style={styles.label}>Data utworzenia:</label>
              <input type="date" required value={groupFormData.establishmentDate} onChange={e => setGroupFormData({...groupFormData, establishmentDate: e.target.value})} style={styles.input} />
              <label style={styles.label}>Data zakończenia:</label>
              <input type="date" required value={groupFormData.graduationDate} onChange={e => setGroupFormData({...groupFormData, graduationDate: e.target.value})} style={styles.input} />
              <div style={styles.modalActions}>
                <button type="button" onClick={() => setIsModalOpen(false)} style={styles.cancelBtn}>Anuluj</button>
                <button type="submit" style={styles.saveBtn}>Zatwierdź</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isStudentModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3>Nowy Uczeń</h3>
            <form onSubmit={handleCreateStudent} style={styles.form}>
              <input 
                type="text" 
                placeholder="Imię" 
                required 
                value={studentFormData.name} 
                onChange={e => setStudentFormData({...studentFormData, name: e.target.value})} 
                style={styles.input} 
              />
              <input 
                type="text" 
                placeholder="Nazwisko" 
                required 
                value={studentFormData.surname} 
                onChange={e => setStudentFormData({...studentFormData, surname: e.target.value})} 
                style={styles.input} 
              />
              
              {/* POLE PODGLĄDU LOGINU */}
              <div style={{...styles.input, backgroundColor: '#f8f9fa', color: '#666', fontSize: '0.9rem'}}>
                  <strong>Login (podgląd): </strong> 
                  {generateLoginPreview(studentFormData.name, studentFormData.surname)}
              </div>
              <select value={studentFormData.gender} onChange={e => setStudentFormData({...studentFormData, gender: e.target.value})} style={styles.input}>
                <option value="Male">Mężczyzna</option>
                <option value="Female">Kobieta</option>
              </select>
              <label style={styles.label}>Data urodzenia:</label>
              <input type="date" required value={studentFormData.birthDate} onChange={e => setStudentFormData({...studentFormData, birthDate: e.target.value})} style={styles.input} />
              <label style={styles.label}>Wybierz klasę:</label>
              <select required value={studentFormData.groupId} onChange={e => setStudentFormData({...studentFormData, groupId: e.target.value})} style={styles.input}>
                <option value="">-- Wybierz grupę --</option>
                {allGroupsFromDb.map(g => <option key={g.id} value={g.id}>{g.groupNumber}{g.groupSign}</option>)}
              </select>
              <div style={styles.modalActions}>
                <button type="button" onClick={() => setIsStudentModalOpen(false)} style={styles.cancelBtn}>Anuluj</button>
                <button type="submit" style={{...styles.saveBtn, backgroundColor: '#28a745'}}>Dodaj Ucznia</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {isPasswordModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3>Zmień hasło ucznia</h3>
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
      {isMoveModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3>Przenieś ucznia</h3>
            <p style={{fontSize: '0.9rem', color: '#666', marginBottom: '15px'}}>
              Wybierz klasę docelową dla ucznia (ID: {selectedStudentForMove}):
            </p>
            <form onSubmit={handleMoveStudent} style={styles.form}>
              <select 
                required 
                value={targetGroupId} 
                onChange={e => setTargetGroupId(e.target.value)} 
                style={styles.input}
              >
                <option value="">-- Wybierz klasę docelową --</option>
                {allGroupsFromDb.map(g => (
                  <option key={g.id} value={g.id}>{g.groupNumber}{g.groupSign}</option>
                ))}
              </select>
              <div style={styles.modalActions}>
                <button type="button" onClick={() => setIsMoveModalOpen(false)} style={styles.cancelBtn}>Anuluj</button>
                <button type="submit" style={{...styles.saveBtn, backgroundColor: '#17a2b8'}}>Zatwierdź przeniesienie</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  addBtn: { padding: '10px 15px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 },
  modalContent: { backgroundColor: '#fff', padding: '25px', borderRadius: '8px', width: '400px', boxShadow: '0 5px 15px rgba(0,0,0,0.3)' },
  form: { display: 'flex', flexDirection: 'column', gap: '12px' },
  input: { padding: '10px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '1rem' },
  label: { fontSize: '0.8rem', color: '#666', marginBottom: '-8px' },
  modalActions: { display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' },
  saveBtn: { padding: '10px 20px', backgroundColor: '#6f42c1', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  cancelBtn: { padding: '10px 20px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }
};

export default StudentsPanel;