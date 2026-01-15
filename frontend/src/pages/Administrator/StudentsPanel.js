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
  const [isMoveModalOpen, setIsMoveModalOpen] = useState(false);

  const [selectedUserId, setSelectedUserId] = useState(null);
  const [newPassword, setNewPassword] = useState('');
  const [selectedStudentForMove, setSelectedStudentForMove] = useState(null);
  const [targetGroupId, setTargetGroupId] = useState('');

  const [groupFormData, setGroupFormData] = useState({
    groupNumber: '', groupSign: '', tutorId: '', establishmentDate: '', graduationDate: ''
  });
  const [studentFormData, setStudentFormData] = useState({
    name: '', surname: '', gender: 'Male', birthDate: '',
    admissionDate: new Date().toISOString().split('T')[0], groupId: ''
  });
  
  const { showError, showSuccess, askConfirm } = useNotification();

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
      showSuccess("Przeniesiono", "Uczeń został pomyślnie przeniesiony.");
      setIsMoveModalOpen(false);
      setTargetGroupId('');
      loadData(); 
    } catch (err) {
      showError("Błąd", "Nie udało się przenieść ucznia.");
    }
  };

  const handleOpenAddGroup = () => {
    if (teachers.length === 0) {
      showError("Brak nauczycieli", "Dodaj nauczyciela, aby przypisać go jako wychowawcę.");
    } else {
      setIsModalOpen(true);
    }
  };

  const handleOpenAddStudent = () => {
    if (allGroupsFromDb.length === 0) {
      showError("Brak klas", "Utwórz klasę, aby móc przypisać do niej ucznia.");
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
          showSuccess("Sukces", "Hasło zostało zmienione.");
          setIsPasswordModalOpen(false);
          setNewPassword('');
      } catch (err) {
          showError("Błąd", "Błąd podczas zmiany hasła.");
      }
  };

  const removePolishChars = (str) => {
      const map = {'ą':'a','ć':'c','ę':'e','ł':'l','ń':'n','ó':'o','ś':'s','ź':'z','ż':'z','Ą':'a','Ć':'c','Ę':'e','Ł':'l','Ń':'n','Ó':'o','Ś':'s','Ź':'z','Ż':'z'};
      return str.replace(/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/g, m => map[m]);
  };

  const generateLoginPreview = (name, surname) => {
      if (!name || !surname) return "";
      const cleanName = removePolishChars(name.substring(0, 1).toLowerCase()).replace(/[^a-z]/g, '');
      const cleanSurname = removePolishChars(surname.substring(0, 7).toLowerCase()).replace(/[^a-z]/g, '');
      return `${cleanName}${cleanSurname}@pap.com`;
  };

  const handleDeleteStudent = async (studentId) => {
    const confirmed = await askConfirm("Usuwanie ucznia", `Czy jesteś pewien ze chcesz usunąć ucznia o ID ${studentId}?`);
    if (confirmed) {
      try {
        await studentService.delete(studentId);
        showSuccess("Usunięto", "Uczeń został usunięty.");
        loadData(); 
      } catch (err) {
        showError("Błąd", "Nie udało się usunąć ucznia.");
      }
    }
  };

  const handleDeleteGroup = async (className) => {
      const groupToDelete = groups.find(g => g.className === className);
      if (groupToDelete && groupToDelete.students.length > 0) {
        showError("Klasa nie jest pusta", "Usuń najpierw uczniów z tej klasy.");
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
              showError("Błąd", "Nie udało się usunąć klasy.");
          }
      }
  };

  const loadData = () => {
    setLoading(true);
    Promise.all([studentService.getAll(), groupService.getAll(), teacherService.getAll()])
      .then(([resStudents, resGroups, resTeachers]) => {
        const students = Array.isArray(resStudents.data) ? resStudents.data : [];
        const groupsDb = Array.isArray(resGroups.data) ? resGroups.data : [];
        setAllGroupsFromDb(groupsDb);
        setTeachers(Array.isArray(resTeachers.data) ? resTeachers.data : []);

        const map = {};
        groupsDb.forEach(g => {
          const mapKey = `${g.groupNumber}|${g.groupSign || ''}`;
          const tutor = g.classTutor ? `${g.classTutor.degree} ${g.classTutor.name} ${g.classTutor.surname}` : 'Brak wychowawcy';
          map[mapKey] = { number: g.groupNumber, sign: g.groupSign, tutorName: tutor, students: [] };
        });

        students.forEach(s => {
          const g = s.group || {};
          if (g.groupNumber) {
            const mapKey = `${g.groupNumber}|${g.groupSign || ''}`;
            if (map[mapKey]) map[mapKey].students.push(s);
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
        setError('Błąd połączenia z bazą danych.');
        setLoading(false);
      });
  };

  const handleCreateGroup = async (e) => {
    e.preventDefault();
    try {
      await groupService.create(groupFormData);
      showSuccess("Sukces", "Klasa utworzona!");
      setIsModalOpen(false);
      setGroupFormData({ groupNumber: '', groupSign: '', tutorId: '', establishmentDate: '', graduationDate: '' });
      loadData();
    } catch (err) { 
      showError("Błąd", "Nie udało się utworzyć klasy."); 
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

  if (loading) return <div style={styles.loadingState}>Pobieranie danych systemowych...</div>;

  return (
    <div style={styles.container}>
      {/* NAGŁÓWEK AKCJI */}
      <div style={styles.actionHeader}>
        <button onClick={handleOpenAddGroup} style={styles.glassBtnPrimary}>
          <span style={styles.btnIcon}>󰅣</span> Dodaj Klasę
        </button>
        <button onClick={handleOpenAddStudent} style={styles.glassBtnSecondary}>
          <span style={styles.btnIcon}>󰔱</span> Nowy Uczeń
        </button>
      </div>

      {error && <div style={styles.errorBanner}>{error}</div>}
      
      <div style={styles.listWrapper}>
        <StudentsList
          groups={groups}
          onDelete={handleDeleteStudent}
          onPasswordClick={openPasswordModal}
          onDeleteGroup={handleDeleteGroup}
          onMoveClick={openMoveModal}
          darkTheme={true}
        />
      </div>

      {/* MODAL SYSTEM */}
      {(isModalOpen || isStudentModalOpen || isPasswordModalOpen || isMoveModalOpen) && (
        <div style={styles.modalOverlay}>
          <div style={styles.glassModal}>
            <h3 style={styles.modalTitle}>
              {isModalOpen && "Konfiguracja Nowej Klasy"}
              {isStudentModalOpen && "Rejestracja Ucznia"}
              {isPasswordModalOpen && "Resetowanie Hasła"}
              {isMoveModalOpen && "Migracja Ucznia"}
            </h3>
            
            <form style={styles.form} onSubmit={
              isModalOpen ? handleCreateGroup : 
              isStudentModalOpen ? handleCreateStudent : 
              isPasswordModalOpen ? handleChangePassword : handleMoveStudent
            }>
              
              {/* CONTENT FOR ADD GROUP */}
              {isModalOpen && (
                <>
                  <div style={styles.row}>
                    <input type="number" placeholder="Numer" required style={styles.input} value={groupFormData.groupNumber}
                      onChange={e => setGroupFormData({...groupFormData, groupNumber: e.target.value === "" ? "" : parseInt(e.target.value)})} />
                    <input type="text" placeholder="Znak" required style={styles.input} value={groupFormData.groupSign}
                      onChange={e => setGroupFormData({...groupFormData, groupSign: e.target.value})} />
                  </div>
                  <label style={styles.label}>Wychowawca</label>
                  <select required style={styles.input} value={groupFormData.tutorId} 
                    onChange={e => setGroupFormData({...groupFormData, tutorId: e.target.value === "" ? "" : parseInt(e.target.value)})}>
                    <option value="">Wybierz nauczyciela</option>
                    {teachers.map(t => <option key={t.id} value={t.id}>{t.degree} {t.name} {t.surname}</option>)}
                  </select>
                  <div style={styles.row}>
                    <div style={{flex:1}}>
                      <label style={styles.label}>Data utworzenia</label>
                      <input type="date" required style={styles.input} value={groupFormData.establishmentDate} onChange={e => setGroupFormData({...groupFormData, establishmentDate: e.target.value})} />
                    </div>
                    <div style={{flex:1}}>
                      <label style={styles.label}>Data zakończenia</label>
                      <input type="date" required style={styles.input} value={groupFormData.graduationDate} onChange={e => setGroupFormData({...groupFormData, graduationDate: e.target.value})} />
                    </div>
                  </div>
                </>
              )}

              {/* CONTENT FOR ADD STUDENT */}
              {isStudentModalOpen && (
                <>
                  <div style={styles.row}>
                    <input type="text" placeholder="Imię" required style={styles.input} value={studentFormData.name} onChange={e => setStudentFormData({...studentFormData, name: e.target.value})} />
                    <input type="text" placeholder="Nazwisko" required style={styles.input} value={studentFormData.surname} onChange={e => setStudentFormData({...studentFormData, surname: e.target.value})} />
                  </div>
                  <div style={styles.loginPreview}>
                    <span style={styles.previewLabel}>Wygenerowany login systemowy:</span>
                    <span style={styles.previewValue}>{generateLoginPreview(studentFormData.name, studentFormData.surname)}</span>
                  </div>
                  <div style={styles.row}>
                    <select style={styles.input} value={studentFormData.gender} onChange={e => setStudentFormData({...studentFormData, gender: e.target.value})}>
                      <option value="Male">Mężczyzna</option>
                      <option value="Female">Kobieta</option>
                    </select>
                    <input type="date" required style={styles.input} value={studentFormData.birthDate} onChange={e => setStudentFormData({...studentFormData, birthDate: e.target.value})} />
                  </div>
                  <label style={styles.label}>Przypisz do klasy</label>
                  <select required style={styles.input} value={studentFormData.groupId} onChange={e => setStudentFormData({...studentFormData, groupId: e.target.value})}>
                    <option value="">Wybierz grupę</option>
                    {allGroupsFromDb.map(g => <option key={g.id} value={g.id}>{g.groupNumber}{g.groupSign}</option>)}
                  </select>
                </>
              )}

              {/* CONTENT FOR PASSWORD RESET */}
              {isPasswordModalOpen && (
                <input type="password" placeholder="Wprowadź nowe hasło" required style={styles.input} value={newPassword} onChange={e => setNewPassword(e.target.value)} autoFocus />
              )}

              {/* CONTENT FOR MOVE STUDENT */}
              {isMoveModalOpen && (
                <>
                  <p style={styles.modalText}>Relokacja ucznia ID: {selectedStudentForMove}</p>
                  <select required style={styles.input} value={targetGroupId} onChange={e => setTargetGroupId(e.target.value)}>
                    <option value="">Wybierz klasę docelową</option>
                    {allGroupsFromDb.map(g => <option key={g.id} value={g.id}>{g.groupNumber}{g.groupSign}</option>)}
                  </select>
                </>
              )}
              
              <div style={styles.modalActions}>
                <button type="button" onClick={() => {
                  setIsModalOpen(false); setIsStudentModalOpen(false); 
                  setIsPasswordModalOpen(false); setIsMoveModalOpen(false);
                  setNewPassword('');
                }} style={styles.cancelBtn}>Anuluj</button>
                <button type="submit" style={styles.submitBtn}>Zatwierdź operację</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { animation: 'fadeIn 0.4s ease' },
  loadingState: { color: 'rgba(255,255,255,0.4)', textAlign: 'center', paddingTop: '50px', letterSpacing: '1px' },
  errorBanner: { background: 'rgba(220, 53, 69, 0.1)', color: '#ff4d4d', padding: '15px', borderRadius: '12px', marginBottom: '20px', border: '1px solid rgba(220, 53, 69, 0.2)' },
  actionHeader: { display: 'flex', gap: '15px', marginBottom: '30px' },
  
  glassBtnPrimary: {
    padding: '12px 24px',
    background: 'rgba(111, 66, 193, 0.1)',
    color: '#a259ff',
    border: '1px solid rgba(111, 66, 193, 0.3)',
    borderRadius: '14px',
    cursor: 'pointer',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    transition: 'all 0.3s ease'
  },
  glassBtnSecondary: {
    padding: '12px 24px',
    background: 'rgba(0, 255, 242, 0.05)',
    color: '#00fff2',
    border: '1px solid rgba(0, 255, 242, 0.2)',
    borderRadius: '14px',
    cursor: 'pointer',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    transition: 'all 0.3s ease'
  },
  btnIcon: { fontSize: '1.2rem' },
  listWrapper: {
    background: 'rgba(255,255,255,0.02)',
    borderRadius: '24px',
    border: '1px solid rgba(255,255,255,0.05)',
    padding: '10px',
    minHeight: '400px'
  },
  modalOverlay: {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.85)',
    backdropFilter: 'blur(10px)',
    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000
  },
  glassModal: {
    background: '#0d0d0f',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '28px',
    padding: '40px',
    width: '480px',
    boxShadow: '0 40px 80px rgba(0,0,0,0.6)'
  },
  modalTitle: { margin: '0 0 30px 0', fontSize: '1.6rem', fontWeight: '700', letterSpacing: '-0.5px', color: '#fff' },
  modalText: { color: 'rgba(255,255,255,0.6)', marginBottom: '15px', fontSize: '0.9rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  row: { display: 'flex', gap: '15px' },
  input: {
    padding: '14px 18px',
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '14px',
    color: '#fff',
    fontSize: '0.95rem',
    outline: 'none',
    width: '100%',
    boxSizing: 'border-box'
  },
  label: { fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '-12px', marginLeft: '5px', letterSpacing: '1px' },
  loginPreview: {
    padding: '14px',
    background: 'rgba(111, 66, 193, 0.08)',
    borderRadius: '14px',
    border: '1px dashed rgba(111, 66, 193, 0.3)',
    display: 'flex', flexDirection: 'column', gap: '4px'
  },
  previewLabel: { fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' },
  previewValue: { color: '#a259ff', fontWeight: 'bold', fontSize: '1rem' },
  modalActions: { display: 'flex', justifyContent: 'flex-end', gap: '15px', marginTop: '25px' },
  submitBtn: {
    padding: '13px 28px',
    background: 'linear-gradient(135deg, #6f42c1 0%, #a259ff 100%)',
    color: '#fff', border: 'none', borderRadius: '14px',
    fontWeight: '700', cursor: 'pointer', boxShadow: '0 10px 20px rgba(111, 66, 193, 0.2)'
  },
  cancelBtn: { padding: '13px 28px', background: 'transparent', color: 'rgba(255,255,255,0.4)', border: 'none', cursor: 'pointer', fontWeight: '600' }
};

export default StudentsPanel;