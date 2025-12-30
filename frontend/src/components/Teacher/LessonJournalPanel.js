import React, { useState, useEffect } from 'react';
import { fetchClassStudents } from '../../services/mockTeacherClassesApi';
import { saveLessonJournal } from '../../services/mockTeacherScheduleApi';

const LessonJournalPanel = ({ classId, lessonId, subjectName, onSaveSuccess }) => {
  const [students, setStudents] = useState([]);
  const [topic, setTopic] = useState('');
  const [attendance, setAttendance] = useState({}); // { studentId: 'PRESENT' | 'ABSENT' | 'LATE' }
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // Pobieramy uczniów klasy przypisanej do tej lekcji
    fetchClassStudents(classId).then(data => {
      setStudents(data);
      // Domyślnie ustawiamy wszystkich jako obecnych
      const defaultAttendance = {};
      data.forEach(s => { defaultAttendance[s.id] = 'PRESENT'; });
      setAttendance(defaultAttendance);
    });
  }, [classId]);

  const handleStatusChange = (studentId, status) => {
    setAttendance(prev => ({ ...prev, [studentId]: status }));
  };

  const handleSave = async () => {
    if (!topic.trim()) {
      alert("Proszę wpisać temat lekcji!");
      return;
    }
    setIsSaving(true);
    await saveLessonJournal({
      lessonId,
      classId,
      subjectName,
      topic,
      attendance
    });
    setIsSaving(false);
    alert("Dziennik lekcyjny został zapisany.");
    onSaveSuccess();
  };

  return (
    <div style={styles.container}>
      <div style={styles.section}>
        <label style={styles.label}>Temat lekcji:</label>
        <input 
          style={styles.input} 
          value={topic} 
          onChange={(e) => setTopic(e.target.value)} 
          placeholder="Wprowadź realizowany temat..."
        />
      </div>

      <div style={styles.section}>
        <label style={styles.label}>Lista obecności:</label>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Uczeń</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id}>
                <td>{s.firstName} {s.lastName}</td>
                <td>
                  <select 
                    value={attendance[s.id]} 
                    onChange={(e) => handleStatusChange(s.id, e.target.value)}
                    style={getStatusStyle(attendance[s.id])}
                  >
                    <option value="PRESENT">Obecny</option>
                    <option value="ABSENT">Nieobecny</option>
                    <option value="LATE">Spóźniony</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button 
        onClick={handleSave} 
        disabled={isSaving} 
        style={styles.saveBtn}
      >
        {isSaving ? 'Zapisywanie...' : 'Zatwierdź lekcję i obecność'}
      </button>
    </div>
  );
};

const getStatusStyle = (status) => {
    const base = { padding: '5px', borderRadius: '4px', border: '1px solid #ccc' };
    if (status === 'PRESENT') return { ...base, backgroundColor: '#d4edda', color: '#155724' };
    if (status === 'ABSENT') return { ...base, backgroundColor: '#f8d7da', color: '#721c24' };
    if (status === 'LATE') return { ...base, backgroundColor: '#fff3cd', color: '#856404' };
    return base;
};

const styles = {
  container: { padding: '10px' },
  section: { marginBottom: '20px' },
  label: { display: 'block', fontWeight: 'bold', marginBottom: '8px' },
  input: { width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ddd', boxSizing: 'border-box' },
  table: { width: '100%', borderCollapse: 'collapse' },
  saveBtn: { width: '100%', padding: '12px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }
};

export default LessonJournalPanel;