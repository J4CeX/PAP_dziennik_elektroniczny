import React, { useState, useEffect } from 'react';
import { fetchClassStudents } from '../../services/mockTeacherClassesApi';
import { saveLessonJournal } from '../../services/mockTeacherScheduleApi';

const LessonJournalPanel = ({ classId, lessonId, subjectName, initialTopic, onSaveSuccess }) => {
  const [students, setStudents] = useState([]);
  const [topic, setTopic] = useState(initialTopic || ''); // To działa tylko raz
  const [isEditing, setIsEditing] = useState(false);
  const [attendance, setAttendance] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  // Gdy zmienia się lessonId, musimy zaktualizować lokalny stan tematu
  useEffect(() => {
    setTopic(initialTopic || '');
    setIsEditing(false); // Przy zmianie lekcji wychodzimy z trybu edycji
  }, [lessonId, initialTopic]); 

  useEffect(() => {
    fetchClassStudents(classId).then(data => {
      setStudents(data);
      const defaultAttendance = {};
      data.forEach(s => { defaultAttendance[s.id] = 'PRESENT'; });
      setAttendance(defaultAttendance);
    });
  }, [classId, lessonId]);

  // ... reszta funkcji ...

  const handleSave = async () => {
    setIsSaving(true);
    await saveLessonJournal({ lessonId, classId, subjectName, topic, attendance });
    setIsSaving(false);
    setIsEditing(false);
    if (onSaveSuccess) onSaveSuccess(topic, lessonId);
  };

  return (
    <div style={styles.container}>
      {/* SEKCJA TEMATU */}
      <div style={styles.section}>
        <div style={styles.headerRow}>
          <label style={styles.label}>Realizowany temat:</label>
          {!isEditing ? (
            <button onClick={() => setIsEditing(true)} style={styles.editBtn}>Edytuj</button>
          ) : (
            <button onClick={handleSave} style={styles.saveSmallBtn} disabled={isSaving}>Zapisz temat</button>
          )}
        </div>

        {isEditing ? (
          <input 
            style={styles.input} 
            value={topic} 
            onChange={(e) => setTopic(e.target.value)} 
            placeholder="Wpisz temat..."
            autoFocus
          />
        ) : (
          <p style={topic ? styles.topicText : styles.noTopicText}>
            {topic || "brak tematu"}
          </p>
        )}
      </div>

      {/* LISTA OBECNOŚCI */}
      <div style={styles.section}>
        <label style={styles.label}>Lista obecności:</label>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Uczeń</th>
              <th style={styles.th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id} style={styles.tr}>
                <td style={styles.td}>{s.firstName} {s.lastName}</td>
                <td style={styles.td}>
                  <select 
                    value={attendance[s.id]} 
                    onChange={(e) => setAttendance({...attendance, [s.id]: e.target.value})}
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

      <button onClick={handleSave} disabled={isSaving} style={styles.mainSaveBtn}>
        {isSaving ? 'Zapisywanie...' : 'Zatwierdź dziennik'}
      </button>
    </div>
  );
};

const getStatusStyle = (status) => ({
  padding: '4px', borderRadius: '4px', border: '1px solid #ccc',
  backgroundColor: status === 'PRESENT' ? '#d4edda' : status === 'ABSENT' ? '#f8d7da' : '#fff3cd'
});

const styles = {
  container: { padding: '10px' },
  section: { marginBottom: '20px' },
  headerRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' },
  label: { fontWeight: 'bold', color: '#555' },
  topicText: { padding: '10px', backgroundColor: '#f9f9f9', borderRadius: '4px', border: '1px solid #eee', margin: 0 },
  noTopicText: { padding: '10px', backgroundColor: '#fff', borderRadius: '4px', border: '1px dashed #ccc', color: '#999', margin: 0 },
  input: { width: '100%', padding: '10px', borderRadius: '4px', border: '2px solid #007bff', outline: 'none' },
  editBtn: { background: 'none', border: '1px solid #007bff', color: '#007bff', borderRadius: '4px', cursor: 'pointer', padding: '2px 10px' },
  saveSmallBtn: { backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', padding: '3px 12px' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', fontSize: '0.9em', color: '#777', paddingBottom: '5px' },
  td: { padding: '8px 0', borderBottom: '1px solid #eee' },
  mainSaveBtn: { width: '100%', padding: '12px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px' }
};

export default LessonJournalPanel;