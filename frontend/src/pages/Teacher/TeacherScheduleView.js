import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { subjectService, teacherService, attendanceService } from '../../services/api';
import Timetable from '../../components/Administrator/Timetable';
import { useNotification } from '../../context/NotificationContext';

const TeacherScheduleView = () => {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [students, setStudents] = useState([]);
  const [attendanceData, setAttendanceData] = useState({});
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const { showSuccess, showError } = useNotification();

  useEffect(() => {
    if (user?.id && user?.role === 'teacher') {
      loadData();
    }
  }, [user]);

  const loadData = () => {
    setLoading(true);
    subjectService.getByTeacherId(user.id)
      .then(res => setSubjects(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  const handleOpenAttendance = async (sub) => {
    setSelectedSubject(sub);
    const dayMap = {
        'Niedziela': 0, 'Poniedziałek': 1, 'Wtorek': 2, 'Środa': 3, 
        'Czwartek': 4, 'Piątek': 5, 'Sobota': 6
    };
    const targetDay = dayMap[sub.dayOfWeek];
    const now = new Date();
    const currentDay = now.getDay();
    const diff = (currentDay >= targetDay) ? (currentDay - targetDay) : (7 - (targetDay - currentDay));
    
    const initialDate = new Date(now);
    initialDate.setDate(now.getDate() - diff);
    
    setAttendanceDate(initialDate.toISOString().split('T')[0]);
    setIsModalOpen(true);
    try {
      const res = await teacherService.getClassStudents(sub.group.id);
      setStudents(res.data);
      const initialAttendance = {};
      res.data.forEach(s => initialAttendance[s.id] = true);
      setAttendanceData(initialAttendance);
    } catch (err) {
      console.error("Błąd listy uczniów");
    }
  };

  const handleSaveAttendance = async () => {
    const payload = students.map(s => ({
      studentId: s.id,
      subjectId: selectedSubject.id,
      date: attendanceDate,
      type: attendanceData[s.id] ? 'Presence' : 'Absence'
    }));

    try {
      await attendanceService.saveBatch(payload);
      setIsModalOpen(false);
      showSuccess("Zapisano", "Lista obecności została zaktualizowana.");
    } catch (err) {
      console.error("Błąd zapisu");
    }
  };

  if (loading) return <div style={styles.loader}>Inicjalizacja planu zajęć...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Harmonogram Dydaktyczny</h2>
        <p style={styles.subtitle}>Kliknij ikonę ✓ na lekcji, aby sprawdzić listę obecności.</p>
      </div>

      <div style={styles.timetableWrapper}>
        <Timetable subjects={subjects} onAttendanceClick={handleOpenAttendance} />
      </div>

      {isModalOpen && (
        <div style={styles.overlay}>
          <div style={styles.glassModal}>
            <header style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>{selectedSubject?.lesson.name}</h3>
              <div style={styles.groupBadge}>
                Klasa {selectedSubject?.group.groupNumber}{selectedSubject?.group.groupSign}
              </div>
            </header>

            <div style={styles.dateSelector}>
              <label style={styles.miniLabel}>Data zajęć:</label>
              <input 
                type="date" 
                value={attendanceDate} 
                onChange={(e) => {
                  const selected = new Date(e.target.value);
                  const dayMap = { 'Niedziela': 0, 'Poniedziałek': 1, 'Wtorek': 2, 'Środa': 3, 'Czwartek': 4, 'Piątek': 5, 'Sobota': 6 };
                  if (selected.getDay() !== dayMap[selectedSubject.dayOfWeek]) {
                      alert(`Uwaga: Wybrany dzień nie zgadza się z planem (${selectedSubject.dayOfWeek})!`);
                      return;
                  }
                  setAttendanceDate(e.target.value);
                }} 
                style={styles.dateInput}
              />
            </div>
            
            <div style={styles.studentList}>
              {students.map(s => (
                <div key={s.id} style={styles.studentRow} onClick={() => setAttendanceData({...attendanceData, [s.id]: !attendanceData[s.id]})}>
                  <div style={styles.studentInfo}>
                    <div style={styles.studentName}>{s.name} {s.surname}</div>
                    <div style={styles.studentId}>ID: #{s.id}</div>
                  </div>
                  <div style={{
                    ...styles.statusToggle,
                    backgroundColor: attendanceData[s.id] ? 'rgba(0, 255, 242, 0.1)' : 'rgba(255, 77, 79, 0.1)',
                    color: attendanceData[s.id] ? '#00fff2' : '#ff4d4f',
                    borderColor: attendanceData[s.id] ? 'rgba(0, 255, 242, 0.3)' : 'rgba(255, 77, 79, 0.3)'
                  }}>
                    {attendanceData[s.id] ? 'Obecny' : 'Nieobecny'}
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.actions}>
              <button onClick={() => setIsModalOpen(false)} style={styles.cancelBtn}>Anuluj</button>
              <button onClick={handleSaveAttendance} style={styles.saveBtn}>Zatwierdź listę</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { padding: '30px', animation: 'fadeIn 0.5s ease' },
  header: { marginBottom: '30px' },
  title: { fontSize: '2rem', fontWeight: '800', margin: 0, color: '#fff' },
  subtitle: { color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem', marginTop: '5px' },
  loader: { padding: '100px', textAlign: 'center', color: 'rgba(255,255,255,0.3)', letterSpacing: '2px' },
  
  timetableWrapper: {
    background: 'rgba(255,255,255,0.02)',
    borderRadius: '24px',
    border: '1px solid rgba(255,255,255,0.05)',
    padding: '20px',
    backdropFilter: 'blur(10px)'
  },

  overlay: { 
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
    backgroundColor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', 
    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 3000 
  },
  glassModal: { 
    background: '#0d0d0f', padding: '35px', borderRadius: '30px', 
    width: '450px', border: '1px solid rgba(255,255,255,0.1)', 
    boxShadow: '0 40px 80px rgba(0,0,0,0.6)', display: 'flex', flexDirection: 'column', maxHeight: '85vh'
  },
  modalHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' },
  modalTitle: { margin: 0, color: '#fff', fontSize: '1.4rem' },
  groupBadge: { background: 'rgba(162, 89, 255, 0.1)', color: '#a259ff', padding: '4px 12px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 'bold' },
  
  dateSelector: { marginBottom: '20px', background: 'rgba(255,255,255,0.03)', padding: '15px', borderRadius: '16px' },
  miniLabel: { fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '8px' },
  dateInput: { background: 'transparent', border: 'none', color: '#fff', fontSize: '1rem', outline: 'none', cursor: 'pointer', width: '100%' },

  studentList: { overflowY: 'auto', margin: '10px 0', paddingRight: '10px' },
  studentRow: { 
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
    padding: '12px 16px', borderRadius: '14px', marginBottom: '8px', 
    background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)',
    cursor: 'pointer', transition: 'all 0.2s'
  },
  studentInfo: { display: 'flex', flexDirection: 'column', gap: '2px' },
  studentName: { color: '#fff', fontWeight: '600', fontSize: '0.95rem' },
  studentId: { color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem' },
  statusToggle: { padding: '6px 14px', borderRadius: '10px', fontSize: '0.75rem', fontWeight: '700', border: '1px solid', transition: 'all 0.3s' },

  actions: { display: 'flex', justifyContent: 'flex-end', gap: '15px', marginTop: '25px' },
  saveBtn: { 
    padding: '12px 25px', background: 'linear-gradient(135deg, #6f42c1 0%, #a259ff 100%)', 
    color: 'white', border: 'none', borderRadius: '14px', cursor: 'pointer', fontWeight: 'bold' 
  },
  cancelBtn: { padding: '12px 25px', background: 'transparent', color: 'rgba(255,255,255,0.4)', border: 'none', cursor: 'pointer', fontWeight: '600' }
};

export default TeacherScheduleView;