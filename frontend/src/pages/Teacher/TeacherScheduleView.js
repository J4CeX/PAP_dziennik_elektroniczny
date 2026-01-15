import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { subjectService, teacherService, attendanceService } from '../../services/api';
import Timetable from '../../components/Administrator/Timetable';

const getMonday = (d) => {
  const date = new Date(d);
  const day = date.getDay();
  const diff = date.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(date.setDate(diff));
};

const TeacherScheduleView = () => {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [students, setStudents] = useState([]);
  const [attendanceData, setAttendanceData] = useState({});
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);

  const [currentMonday, setCurrentMonday] = useState(getMonday(new Date()));

  const changeWeek = (direction) => {
    const next = new Date(currentMonday);
    next.setDate(next.getDate() + (direction * 7));
    setCurrentMonday(next);
  };

  const weekDates = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => {
      const d = new Date(currentMonday);
      d.setDate(d.getDate() + i);
      return d;
    });
  }, [currentMonday]);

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
    
    const dayMap = { 'Poniedziałek': 0, 'Wtorek': 1, 'Środa': 2, 'Czwartek': 3, 'Piątek': 4 };
    const dateIdx = dayMap[sub.dayOfWeek];
    const autoDate = weekDates[dateIdx].toISOString().split('T')[0];
    
    setAttendanceDate(autoDate);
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

      <div style={localStyles.navBar}>
        <button onClick={() => changeWeek(-1)} style={localStyles.navBtn}>&larr; Poprzedni</button>
        <div style={localStyles.weekInfo}>
          Tydzień: <strong>{weekDates[0].toLocaleDateString()} - {weekDates[4].toLocaleDateString()}</strong>
        </div>
        <button onClick={() => changeWeek(1)} style={localStyles.navBtn}>Następny &rarr;</button>
      </div>

      <Timetable 
        subjects={subjects} 
        onAttendanceClick={handleOpenAttendance} 
        weekDates={weekDates}  
      />

      {isModalOpen && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h3>Obecność: {selectedSubject?.lesson.name}</h3>
            <p>
              Klasa: <strong>{selectedSubject?.group.groupNumber}{selectedSubject?.group.groupSign}</strong> | 
              Data: <strong>{new Date(attendanceDate).toLocaleDateString('pl-PL')}</strong>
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

const localStyles = {
  navBar: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', marginBottom: '20px', padding: '10px', background: '#f8f9fa', borderRadius: '8px' },
  navBtn: { padding: '8px 15px', cursor: 'pointer', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '4px' },
  weekInfo: { fontSize: '1.1rem' }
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