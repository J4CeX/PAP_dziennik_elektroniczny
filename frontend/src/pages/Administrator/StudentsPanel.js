import React, { useEffect, useState } from 'react';
import { studentService, teacherService, groupService } from '../../services/api';
import StudentsList from '../../components/Administrator/StudentsList';

const StudentsPanel = () => {
  const [groups, setGroups] = useState([]);
  const [allGroupsFromDb, setAllGroupsFromDb] = useState([]); // Do listy rozwijanej w modalu ucznia
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Stany dla Modali
  const [isGroupModalOpen, setIsGroupModalOpen] = useState(false);
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);

  // Formularz nowej klasy
  const [groupFormData, setGroupFormData] = useState({
    groupNumber: '',
    groupSign: '',
    tutorId: '',
    establishmentDate: '',
    graduationDate: ''
  });

  // Formularz nowego ucznia
  const [studentFormData, setStudentFormData] = useState({
    name: '',
    surname: '',
    gender: 'Male',
    birthDate: '',
    admissionDate: new Date().toISOString().split('T')[0],
    groupId: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setLoading(true);
    // Pobieramy uczniów i grupy równolegle
    Promise.all([
      studentService.getAll(),
      groupService.getAll()
    ])
      .then(([resStudents, resGroups]) => {
        const students = Array.isArray(resStudents.data) ? resStudents.data : [];
        const groupsDb = Array.isArray(resGroups.data) ? resGroups.data : [];
        setAllGroupsFromDb(groupsDb);

        // 1. Inicjalizujemy mapę na podstawie wszystkich grup z bazy (puste klasy)
        const map = {};
        groupsDb.forEach(g => {
          const mapKey = `${g.groupNumber}|${g.groupSign || ''}`;
          map[mapKey] = { number: g.groupNumber, sign: g.groupSign, students: [] };
        });

        // 2. Przypisujemy uczniów do grup
        students.forEach(s => {
          const g = s.group || {};
          if (g.groupNumber) {
            const mapKey = `${g.groupNumber}|${g.groupSign || ''}`;
            if (!map[mapKey]) {
              map[mapKey] = { number: g.groupNumber, sign: g.groupSign, students: [] };
            }
            map[mapKey].students.push(s);
          }
        });

        // 3. Formatujemy pod listę
        const grouped = Object.keys(map).map(k => ({
          className: map[k].number ? `${map[k].number}${map[k].sign}` : 'Brak klasy',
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
      alert("Klasa została utworzona!");
      setIsGroupModalOpen(false);
      setGroupFormData({ groupNumber: '', groupSign: '', tutorId: '', establishmentDate: '', graduationDate: '' });
      loadData();
    } catch (err) {
      alert("Błąd: " + (err.response?.data || "Nie udało się utworzyć klasy"));
    }
  };

  const handleCreateStudent = async (e) => {
    e.preventDefault();
    // Przygotowanie payloadu: Spring oczekuje obiektu Group z ID
    const payload = {
      ...studentFormData,
      group: { id: parseInt(studentFormData.groupId) }
    };
    
    try {
      await studentService.create(payload);
      alert("Uczeń dodany pomyślnie!");
      setIsStudentModalOpen(false);
      setStudentFormData({ name: '', surname: '', gender: 'Male', birthDate: '', admissionDate: new Date().toISOString().split('T')[0], groupId: '' });
      loadData();
    } catch (err) {
      alert("Błąd: Nie udało się dodać ucznia.");
    }
  };

  if (loading) return <div style={{ padding: 20 }}>Ładowanie danych z bazy...</div>;

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: 'flex', gap: '10px', marginBottom: 20 }}>
        <button onClick={() => setIsGroupModalOpen(true)} style={styles.addBtn}>+ Dodaj Klasę</button>
        <button onClick={() => setIsStudentModalOpen(true)} style={{...styles.addBtn, backgroundColor: '#28a745'}}>+ Dodaj Ucznia</button>
      </div>

      {error && <p style={{color: 'red'}}>{error}</p>}
      
      <StudentsList groups={groups} />

      {/* MODAL KLASY */}
      {isGroupModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3>Nowa Klasa</h3>
            <form onSubmit={handleCreateGroup} style={styles.form}>
              <input type="number" placeholder="Numer (np. 1)" required value={groupFormData.groupNumber}
                onChange={e => setGroupFormData({...groupFormData, groupNumber: e.target.value === "" ? "" : parseInt(e.target.value)})} style={styles.input} />
              <input type="text" placeholder="Znak (np. A)" required value={groupFormData.groupSign}
                onChange={e => setGroupFormData({...groupFormData, groupSign: e.target.value})} style={styles.input} />
              <input type="number" placeholder="ID Wychowawcy" required value={groupFormData.tutorId}
                onChange={e => setGroupFormData({...groupFormData, tutorId: e.target.value === "" ? "" : parseInt(e.target.value)})} style={styles.input} />
              <label style={styles.label}>Data utworzenia:</label>
              <input type="date" required value={groupFormData.establishmentDate} onChange={e => setGroupFormData({...groupFormData, establishmentDate: e.target.value})} style={styles.input} />
              <label style={styles.label}>Data zakończenia:</label>
              <input type="date" required value={groupFormData.graduationDate} onChange={e => setGroupFormData({...groupFormData, graduationDate: e.target.value})} style={styles.input} />
              <div style={styles.modalActions}>
                <button type="button" onClick={() => setIsGroupModalOpen(false)} style={styles.cancelBtn}>Anuluj</button>
                <button type="submit" style={styles.saveBtn}>Zatwierdź</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL UCZNIA */}
      {isStudentModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3>Nowy Uczeń</h3>
            <form onSubmit={handleCreateStudent} style={styles.form}>
              <input type="text" placeholder="Imię" required value={studentFormData.name}
                onChange={e => setStudentFormData({...studentFormData, name: e.target.value})} style={styles.input} />
              <input type="text" placeholder="Nazwisko" required value={studentFormData.surname}
                onChange={e => setStudentFormData({...studentFormData, surname: e.target.value})} style={styles.input} />
              <select value={studentFormData.gender} onChange={e => setStudentFormData({...studentFormData, gender: e.target.value})} style={styles.input}>
                <option value="Male">Mężczyzna (Male)</option>
                <option value="Female">Kobieta (Female)</option>
              </select>
              <label style={styles.label}>Data urodzenia:</label>
              <input type="date" required value={studentFormData.birthDate}
                onChange={e => setStudentFormData({...studentFormData, birthDate: e.target.value})} style={styles.input} />
              
              <label style={styles.label}>Wybierz klasę:</label>
              <select required value={studentFormData.groupId} onChange={e => setStudentFormData({...studentFormData, groupId: e.target.value})} style={styles.input}>
                <option value="">-- Wybierz grupę --</option>
                {allGroupsFromDb.map(g => (
                  <option key={g.id} value={g.id}>{g.groupNumber}{g.groupSign}</option>
                ))}
              </select>
              
              <div style={styles.modalActions}>
                <button type="button" onClick={() => setIsStudentModalOpen(false)} style={styles.cancelBtn}>Anuluj</button>
                <button type="submit" style={{...styles.saveBtn, backgroundColor: '#28a745'}}>Dodaj Ucznia</button>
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