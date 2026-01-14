import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { subjectService, teacherService, attendanceService } from '../../services/api';
import Timetable from '../../components/Administrator/Timetable';

const TeacherScheduleView = () => {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [students, setStudents] = useState([]);
  const [attendanceData, setAttendanceData] = useState({});
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);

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
      alert("Błąd pobierania listy uczniów.");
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
      alert("Obecność zapisana!");
      setIsModalOpen(false);
    } catch (err) {
      alert("Błąd zapisu obecności.");
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Mój Plan Zajęć</h2>
      <Timetable subjects={subjects} onAttendanceClick={handleOpenAttendance} />

      {isModalOpen && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h3>Obecność: {selectedSubject?.lesson.name}</h3>
            <p>Klasa: {selectedSubject?.group.groupNumber}{selectedSubject?.group.groupSign} | Data: 
              <input 
                type="date" 
                value={attendanceDate} 
                onChange={(e) => {
                  const selected = new Date(e.target.value);
                  const dayMap = {
                      'Niedziela': 0, 'Poniedziałek': 1, 'Wtorek': 2, 'Środa': 3, 
                      'Czwartek': 4, 'Piątek': 5, 'Sobota': 6
                  };
                  
                  if (selected.getDay() !== dayMap[selectedSubject.dayOfWeek]) {
                      alert(`Ten przedmiot odbywa się tylko w: ${selectedSubject.dayOfWeek}!`);
                      return;
                  }
                  setAttendanceDate(e.target.value);
                }} 
                style={{marginLeft: '10px'}} 
              />
            </p>
            
            <div style={styles.studentList}>
              {students.map(s => (
                <div key={s.id} style={styles.studentRow}>
                  <span>{s.name} {s.surname}</span>
                  <input 
                    type="checkbox" 
                    checked={attendanceData[s.id] || false} 
                    onChange={e => setAttendanceData({...attendanceData, [s.id]: e.target.checked})}
                  />
                </div>
              ))}
            </div>

            <div style={styles.actions}>
              <button onClick={() => setIsModalOpen(false)} style={styles.cancelBtn}>Anuluj</button>
              <button onClick={handleSaveAttendance} style={styles.saveBtn}>Zapisz obecność</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 },
  modal: { backgroundColor: 'white', padding: '25px', borderRadius: '12px', width: '400px', maxHeight: '80vh', display: 'flex', flexDirection: 'column' },
  studentList: { overflowY: 'auto', margin: '20px 0', borderTop: '1px solid #eee' },
  studentRow: { display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #eee' },
  actions: { display: 'flex', justifyContent: 'flex-end', gap: '10px' },
  saveBtn: { padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  cancelBtn: { padding: '10px 20px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }
};

export default TeacherScheduleView;