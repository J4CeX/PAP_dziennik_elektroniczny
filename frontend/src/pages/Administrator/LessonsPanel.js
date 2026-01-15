import React, { useEffect, useState, useMemo } from 'react';
import { groupService, subjectService, teacherService, lessonService } from '../../services/api';
import Timetable from '../../components/Administrator/Timetable';
import { useNotification } from '../../context/NotificationContext';


const LessonsPanel = () => {
  const [groups, setGroups] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [selectedGroupId, setSelectedGroupId] = useState('');
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddingNewLesson, setIsAddingNewLesson] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newLessonName, setNewLessonName] = useState('');
  const [formData, setFormData] = useState({
    lessonId: '',
    teacherId: '',
    startTime: '08:00',
    endTime: '08:45',
    dayOfWeek: 'Poniedziałek'
  });

  const currentMonday = useMemo(() => {
      const d = new Date();
      const day = d.getDay();
      const diff = d.getDate() - day + (day === 0 ? -6 : 1);
      return new Date(d.setDate(diff));
  }, []);

  const weekDates = useMemo(() => {
      const d = new Date();
      const day = d.getDay();
      const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Get Monday
      const monday = new Date(d.setDate(diff));
      
      return Array.from({ length: 5 }, (_, i) => {
          const date = new Date(monday);
          date.setDate(date.getDate() + i);
          return date;
      });
  }, []);

  const { showError, showSuccess, showWarning, askConfirm } = useNotification();
  const days = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek'];

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      const [resGroups, resTeachers, resLessons] = await Promise.all([
        groupService.getAll(),
        teacherService.getAll(),
        lessonService.getAll()
      ]);
      setGroups(resGroups.data);
      setTeachers(resTeachers.data);
      setLessons(resLessons.data);
    } catch (err) {
      console.error("Błąd ładowania danych początkowych:", err);
    }
  };

  const handleDeleteSubject = async (subjectId, lessonName) => {
    try {
      // 1. Sprawdź, czy to ostatnie wystąpienie przedmiotu
      const checkRes = await subjectService.checkIfLast(subjectId);
      const isLast = checkRes.data.isLast;

      // 2. Przygotuj dynamiczny komunikat
      const confirmTitle = isLast ? "OSTRZEŻENIE: Ostatnia godzina" : "Potwierdzenie usunięcia";
      const confirmMsg = isLast 
        ? `UWAGA: To ostatnia godzina "${lessonName}" w planie tej klasy. Usunięcie jej spowoduje całkowite i nieodwracalne USUNIĘCIE WSZYSTKICH OCEN i TESTÓW z tego przedmiotu dla tej klasy!`
        : `Czy chcesz usunąć tę godzinę "${lessonName}" z planu? Oceny i testy zostaną zachowane, ponieważ klasa ma ten przedmiot również w inne dni.`;

      // 3. Potwierdzenie i usunięcie
      const confirmed = await askConfirm(confirmTitle, confirmMsg);
      
      if (confirmed) {
        await subjectService.delete(subjectId);
        
        const successMsg = isLast 
          ? "Przedmiot wraz ze wszystkimi danymi został całkowicie usunięty."
          : "Godzina lekcyjna została usunięta z planu. Oceny pozostały nienaruszone.";
        
        showSuccess("Sukces", successMsg);
        loadTimetable(selectedGroupId);
      }
    } catch (err) {
      console.error("Błąd podczas operacji usuwania:", err);
      showError("Błąd", "Wystąpił błąd komunikacji z serwerem.");
    }
  };

  const loadTimetable = async (groupId) => {
    setLoading(true);
    try {
      const res = await subjectService.getByGroupId(groupId);
      setSubjects(res.data);
    } catch (err) {
      setSubjects([]);
    }
    setLoading(false);
  };

  const handleGroupChange = (e) => {
    const groupId = e.target.value;
    setSelectedGroupId(groupId);
    if (groupId) loadTimetable(groupId);
  };

  const handleAddNewLesson = async () => {
    if (!newLessonName.trim()) return;
    try {
      const res = await lessonService.create({ name: newLessonName });
      setLessons([...lessons, res.data]);
      setFormData({ ...formData, lessonId: res.data.id });
      setIsAddingNewLesson(false);
      setNewLessonName('');
      showSuccess("Sukces", "Dodano nową nazwę przedmiotu.");
    } catch (err) {
      showError("Błąd", "Nie udało się dodać nowej nazwy przedmiotu.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    const newStart = formData.startTime;
    const newEnd = formData.endTime;
    const newDay = formData.dayOfWeek;
    const teacherId = parseInt(formData.teacherId);
    const groupId = parseInt(selectedGroupId);
    
    try {
      const allSubjectsRes = await subjectService.getAll();
      const allSubjects = allSubjectsRes.data;

      const collision = allSubjects.find(s => {
        if (s.dayOfWeek !== newDay) return false;

        const sStart = s.startTime.substring(0, 5);
        const sEnd = s.endTime.substring(0, 5);

        const isTimeOverlap = newStart < sEnd && newEnd > sStart;

        if (isTimeOverlap) {
          if (s.group.id === groupId) {
            showError("KOLIZJA", `Klasa ma już w tym czasie lekcję: ${s.lesson.name}`);
            return true;
          }
          if (s.teacher.id === teacherId) {
            showError("KOLIZJA", `Nauczyciel ${s.teacher.name} ${s.teacher.surname} ma już wtedy zajęcia z klasą ${s.group.groupNumber}${s.group.groupSign}`);
            return true;
          }
        }
        return false;
      });

      if (collision) {
        setIsSubmitting(false);
        return; 
      }

      const payload = {
        lesson: { id: parseInt(formData.lessonId) },
        teacher: { id: teacherId },
        group: { id: groupId },
        startTime: newStart,
        endTime: newEnd,
        dayOfWeek: newDay,
        room: "Sala XXX" 
      };

      await subjectService.create(payload);
      
      showSuccess("Sukces", "Lekcja dodana!");
      setIsModalOpen(false);
      loadTimetable(selectedGroupId);
    } catch (err) {
      console.error("Błąd API:", err.response?.data);
      showError("Błąd", err.response?.data || "Wystąpił błąd serwera");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <div style={styles.topActions}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <label style={styles.smallLabel}>Wybierz klasę, aby zobaczyć plan:</label>
          <select value={selectedGroupId} onChange={handleGroupChange} style={styles.select}>
            <option value="">-- Wybierz grupę --</option>
            {groups.map(g => (
              <option key={g.id} value={g.id}>{g.groupNumber}{g.groupSign}</option>
            ))}
          </select>
        </div>
        
        {selectedGroupId && (
          <button onClick={() => setIsModalOpen(true)} style={styles.addBtn}>
            + Dodaj lekcję do planu
          </button>
        )}
      </div>

      <hr style={{ border: '0', borderTop: '1px solid #eee', margin: '20px 0' }} />

      {loading ? (
        <div style={{ textAlign: 'center', padding: '50px' }}>Ładowanie planu zajęć...</div>
      ) : (
        selectedGroupId ? (
          <Timetable 
            subjects={subjects} 
            onDeleteSubject={handleDeleteSubject} 
            weekDates={weekDates} 
          />
        ) : (
          <div style={styles.emptyInfo}>Wybierz klasę z listy powyżej, aby zarządzać jej lekcjami.</div>
        )
      )}

      {isModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3 style={{ marginTop: 0 }}>Nowe zajęcia dla klasy {groups.find(g => g.id === parseInt(selectedGroupId))?.groupNumber}{groups.find(g => g.id === parseInt(selectedGroupId))?.groupSign}</h3>
            
            <form onSubmit={handleSubmit} style={styles.form}>
              <label style={styles.label}>Przedmiot:</label>
              {!isAddingNewLesson ? (
                <select 
                  required 
                  value={formData.lessonId} 
                  onChange={e => {
                    if (e.target.value === "ADD_NEW") setIsAddingNewLesson(true);
                    else setFormData({...formData, lessonId: e.target.value});
                  }} 
                  style={styles.input}
                >
                  <option value="">-- Wybierz przedmiot --</option>
                  {lessons.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                  <option value="ADD_NEW" style={{fontWeight: 'bold', color: '#6f42c1'}}>+ Dodaj nowy (np. Biologia)</option>
                </select>
              ) : (
                <div style={{display: 'flex', gap: '5px'}}>
                  <input 
                    type="text" 
                    placeholder="Wpisz nazwę przedmiotu" 
                    value={newLessonName} 
                    onChange={e => setNewLessonName(e.target.value)} 
                    style={{...styles.input, flex: 1}} 
                    autoFocus
                  />
                  <button type="button" onClick={handleAddNewLesson} style={styles.confirmBtn}>Dodaj</button>
                  <button type="button" onClick={() => setIsAddingNewLesson(false)} style={styles.cancelMiniBtn}>X</button>
                </div>
              )}

              <label style={styles.label}>Nauczyciel prowadzący:</label>
              <select 
                required 
                value={formData.teacherId} 
                onChange={e => setFormData({...formData, teacherId: e.target.value})} 
                style={styles.input}
              >
                <option value="">-- Wybierz nauczyciela --</option>
                {teachers.map(t => (
                  <option key={t.id} value={t.id}>{t.degree} {t.name} {t.surname}</option>
                ))}
              </select>

              <div style={{display: 'flex', gap: '10px'}}>
                <div style={{flex: 1.5}}>
                  <label style={styles.label}>Dzień tygodnia:</label>
                  <select value={formData.dayOfWeek} onChange={e => setFormData({...formData, dayOfWeek: e.target.value})} style={styles.input}>
                    {days.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div style={{flex: 1}}>
                  <label style={styles.label}>Godzina startu:</label>
                  <input type="time" value={formData.startTime} onChange={e => setFormData({...formData, startTime: e.target.value})} style={styles.input} />
                </div>
                <div style={{flex: 1}}>
                  <label style={styles.label}>Koniec:</label>
                  <input type="time" value={formData.endTime} onChange={e => setFormData({...formData, endTime: e.target.value})} style={styles.input} />
                </div>
              </div>

              <div style={styles.modalActions}>
                <button type="button" onClick={() => setIsModalOpen(false)} style={styles.cancelBtn}>Anuluj</button>
                <button type="submit" disabled={isSubmitting} style={styles.saveBtn}>
                  {isSubmitting ? "Zapisywanie..." : "Dodaj do planu"}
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
  topActions: { display: 'flex', gap: '20px', alignItems: 'flex-end', marginBottom: '10px' },
  smallLabel: { fontSize: '0.8rem', color: '#666', marginBottom: '5px' },
  select: { padding: '10px', borderRadius: '6px', border: '1px solid #ddd', minWidth: '220px', fontSize: '1rem' },
  addBtn: { padding: '10px 20px', backgroundColor: '#6f42c1', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
  emptyInfo: { padding: '40px', textAlign: 'center', color: '#888', border: '2px dashed #eee', borderRadius: '12px' },
  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 },
  modalContent: { backgroundColor: 'white', padding: '30px', borderRadius: '12px', width: '500px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  input: { padding: '12px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '1rem' },
  label: { fontSize: '0.85rem', fontWeight: 'bold', color: '#555', marginBottom: '-10px' },
  confirmBtn: { backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '6px', padding: '0 15px', cursor: 'pointer' },
  cancelMiniBtn: { backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '6px', padding: '0 10px', cursor: 'pointer' },
  modalActions: { display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '15px' },
  saveBtn: { padding: '12px 25px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
  cancelBtn: { padding: '12px 25px', backgroundColor: '#f8f9fa', color: '#333', border: '1px solid #ddd', borderRadius: '6px', cursor: 'pointer' }
};

export default LessonsPanel;