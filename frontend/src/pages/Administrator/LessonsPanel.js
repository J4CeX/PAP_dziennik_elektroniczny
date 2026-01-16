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
    dayOfWeek: 'Poniedziałek',
    room: ''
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
      console.error("Błąd ładowania danych:", err);
    }
  };

  const handleDeleteSubject = async (subjectId, lessonName) => {
    try {
      const checkRes = await subjectService.checkIfLast(subjectId);
      const isLast = checkRes.data.isLast;

      const confirmTitle = isLast ? "⚠️ OSTRZEŻENIE KRYTYCZNE" : "Potwierdzenie usunięcia";
      const confirmMsg = isLast 
        ? `UWAGA: To ostatnia godzina "${lessonName}" w planie. Usunięcie jej spowoduje całkowite i nieodwracalne USUNIĘCIE WSZYSTKICH OCEN i TESTÓW!`
        : `Czy chcesz usunąć tę godzinę "${lessonName}" z planu?`;

      const confirmed = await askConfirm(confirmTitle, confirmMsg);
      
      if (confirmed) {
        await subjectService.delete(subjectId);
        showSuccess("Sukces", isLast ? "Przedmiot i dane zostały usunięte." : "Lekcja usunięta z planu.");
        loadTimetable(selectedGroupId);
      }
    } catch (err) {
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
      showSuccess("System", "Zdefiniowano nową nazwę przedmiotu.");
    } catch (err) {
      showError("Błąd", "Nie udało się dodać przedmiotu.");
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
            showError("KOLIZJA", `Klasa ma już zajęcia: ${s.lesson.name}`);
            return true;
          }
          if (s.teacher.id === teacherId) {
            showError("KOLIZJA", `Nauczyciel ma już lekcję z klasą ${s.group.groupNumber}${s.group.groupSign}`);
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
        room: formData.room || "Sala ?"
      };

      await subjectService.create(payload);
      showSuccess("Zatwierdzono", "Lekcja została dodana do harmonogramu.");
      setIsModalOpen(false);
      loadTimetable(selectedGroupId);
    } catch (err) {
      showError("Błąd serwera", err.response?.data || "Wystąpił błąd");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.topActions}>
        <div style={styles.selectorGroup}>
          <label style={styles.miniLabel}>Harmonogram dla klasy:</label>
          <select value={selectedGroupId} onChange={handleGroupChange} style={styles.glassSelect}>
            <option value="">Wybierz grupę...</option>
            {groups.map(g => (
              <option key={g.id} value={g.id} style={{background: '#111'}}>{g.groupNumber}{g.groupSign}</option>
            ))}
          </select>
        </div>
        
        {selectedGroupId && (
          <button onClick={() => setIsModalOpen(true)} style={styles.glassAddBtn}>
            <span style={{marginRight: '8px'}}>+</span> Zaplanuj lekcję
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
          selectedGroupId ? (
            <div style={styles.timetableWrapper}>
              <Timetable subjects={subjects} onDeleteSubject={handleDeleteSubject} />
            </div>
          ) : (
            <div style={styles.emptyInfo}>
              <div style={styles.emptyIcon}>󰃭</div>
              Wybierz klasę, aby zarządzać planem zajęć.
            </div>
          )
        ))}

      {isModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.glassModal}>
            <h3 style={styles.modalTitle}>
              Nowa Lekcja (Klasa {groups.find(g => g.id === parseInt(selectedGroupId))?.groupNumber}{groups.find(g => g.id === parseInt(selectedGroupId))?.groupSign})
            </h3>
            
            <form onSubmit={handleSubmit} style={styles.form}>
              <label style={styles.fieldLabel}>Przedmiot</label>
              {!isAddingNewLesson ? (
                <select 
                  required 
                  value={formData.lessonId} 
                  onChange={e => e.target.value === "ADD_NEW" ? setIsAddingNewLesson(true) : setFormData({...formData, lessonId: e.target.value})} 
                  style={styles.input}
                >
                  <option value="">Wybierz przedmiot...</option>
                  {lessons.map(l => <option key={l.id} value={l.id} style={{background: '#111'}}>{l.name}</option>)}
                  <option value="ADD_NEW" style={{fontWeight: 'bold', color: '#a259ff', background: '#111'}}>+ Zdefiniuj nowy przedmiot</option>
                </select>
              ) : (
                <div style={styles.row}>
                  <input type="text" placeholder="Nazwa przedmiotu" value={newLessonName} onChange={e => setNewLessonName(e.target.value)} style={{...styles.input, flex: 1}} autoFocus />
                  <button type="button" onClick={handleAddNewLesson} style={styles.miniConfirmBtn}>OK</button>
                  <button type="button" onClick={() => setIsAddingNewLesson(false)} style={styles.miniCancelBtn}>✕</button>
                </div>
              )}

              <label style={styles.fieldLabel}>Nauczyciel</label>
              <select required value={formData.teacherId} onChange={e => setFormData({...formData, teacherId: e.target.value})} style={styles.input}>
                <option value="">Wybierz prowadzącego...</option>
                {teachers.map(t => (
                  <option key={t.id} value={t.id} style={{background: '#111'}}>{t.degree} {t.name} {t.surname}</option>
                ))}
              </select>

              <label style={styles.fieldLabel}>Sala</label>
                <input 
                  type="text" 
                  placeholder="Numer sali (np. 104)" 
                  value={formData.room} 
                  onChange={e => setFormData({...formData, room: e.target.value})} 
                  style={styles.input} 
                />

              <div style={styles.row}>
                <div style={{flex: 1.5}}>
                  <label style={styles.fieldLabel}>Dzień</label>
                  <select value={formData.dayOfWeek} onChange={e => setFormData({...formData, dayOfWeek: e.target.value})} style={styles.input}>
                    {days.map(d => <option key={d} value={d} style={{background: '#111'}}>{d}</option>)}
                  </select>
                </div>
                <div style={{flex: 1}}>
                  <label style={styles.fieldLabel}>Start</label>
                  <input type="time" value={formData.startTime} onChange={e => setFormData({...formData, startTime: e.target.value})} style={styles.input} />
                </div>
                <div style={{flex: 1}}>
                  <label style={styles.fieldLabel}>Koniec</label>
                  <input type="time" value={formData.endTime} onChange={e => setFormData({...formData, endTime: e.target.value})} style={styles.input} />
                </div>
              </div>

              <div style={styles.modalActions}>
                <button type="button" onClick={() => setIsModalOpen(false)} style={styles.cancelBtn}>Anuluj</button>
                <button type="submit" disabled={isSubmitting} style={styles.submitBtn}>
                  {isSubmitting ? "Planowanie..." : "Dodaj do planu"}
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
  container: { animation: 'fadeIn 0.5s ease' },
  topActions: { display: 'flex', gap: '25px', alignItems: 'flex-end', marginBottom: '35px', padding: '0 10px' },
  selectorGroup: { display: 'flex', flexDirection: 'column', gap: '8px' },
  miniLabel: { fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '1px' },
  
  glassSelect: { 
    padding: '12px 20px', 
    background: 'rgba(255, 255, 255, 0.03)', 
    border: '1px solid rgba(255, 255, 255, 0.08)', 
    borderRadius: '14px', 
    color: '#fff', 
    fontSize: '0.95rem',
    minWidth: '250px',
    outline: 'none'
  },

  glassAddBtn: {
    padding: '12px 24px',
    background: 'rgba(111, 66, 193, 0.15)',
    color: '#a259ff',
    border: '1px solid rgba(111, 66, 193, 0.3)',
    borderRadius: '14px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease'
  },

  contentArea: { marginTop: '10px' },
  timetableWrapper: {
    background: 'rgba(255,255,255,0.02)',
    borderRadius: '24px',
    border: '1px solid rgba(255,255,255,0.05)',
    padding: '20px',
    overflow: 'hidden'
  },

  emptyInfo: { 
    padding: '80px', textAlign: 'center', color: 'rgba(255,255,255,0.2)', 
    border: '1px dashed rgba(255,255,255,0.05)', borderRadius: '24px',
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' 
  },
  emptyIcon: { fontSize: '2.5rem', opacity: 0.3 },
  statusText: { color: 'rgba(255,255,255,0.4)', textAlign: 'center', padding: '50px' },

  // MODAL STYLES
  modalOverlay: { 
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
    backgroundColor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', 
    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 3000 
  },
  glassModal: { 
    background: '#0d0d0f', padding: '40px', borderRadius: '30px', 
    width: '520px', border: '1px solid rgba(255,255,255,0.1)', 
    boxShadow: '0 40px 80px rgba(0,0,0,0.6)' 
  },
  modalTitle: { margin: '0 0 30px 0', fontSize: '1.5rem', fontWeight: '700', color: '#fff', letterSpacing: '-0.5px' },
  form: { display: 'flex', flexDirection: 'column', gap: '22px' },
  row: { display: 'flex', gap: '15px', alignItems: 'flex-end' },
  input: { 
    padding: '14px 18px', background: 'rgba(255,255,255,0.03)', 
    border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', 
    color: '#fff', fontSize: '1rem', outline: 'none', width: '100%', boxSizing: 'border-box'
  },
  fieldLabel: { fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '-15px', marginLeft: '5px', letterSpacing: '1px' },
  
  miniConfirmBtn: { background: '#28a745', color: '#fff', border: 'none', borderRadius: '10px', padding: '14px 20px', cursor: 'pointer', fontWeight: 'bold' },
  miniCancelBtn: { background: 'rgba(220, 53, 69, 0.2)', color: '#ff4d4d', border: 'none', borderRadius: '10px', padding: '14px 15px', cursor: 'pointer' },
  
  modalActions: { display: 'flex', justifyContent: 'flex-end', gap: '15px', marginTop: '20px' },
  submitBtn: { 
    padding: '14px 30px', background: 'linear-gradient(135deg, #6f42c1 0%, #a259ff 100%)', 
    color: '#fff', border: 'none', borderRadius: '14px', cursor: 'pointer', fontWeight: '700',
    boxShadow: '0 10px 20px rgba(111, 66, 193, 0.2)'
  },
  cancelBtn: { padding: '14px 30px', background: 'transparent', color: 'rgba(255,255,255,0.4)', border: 'none', cursor: 'pointer', fontWeight: '600' }
};

export default LessonsPanel;