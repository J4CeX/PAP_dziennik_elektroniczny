import React, { useState, useEffect } from 'react';
import { fetchClassStudents } from '../../services/mockTeacherClassesApi';
import { saveLessonJournal } from '../../services/mockTeacherScheduleApi';

const LessonJournalPanel = ({ classId, lessonId, subjectName, initialTopic, onSaveSuccess }) => {
  const [students, setStudents] = useState([]);
  const [topic, setTopic] = useState(initialTopic || '');
  const [isTopicEditing, setIsTopicEditing] = useState(false);
  
  // NOWE STANY: tryb sprawdzania obecności i stan obecności
  const [isAttendanceMode, setIsAttendanceMode] = useState(false);
  const [attendance, setAttendance] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchClassStudents(classId).then(data => {
      setStudents(data);
      // DOMYŚLNIE: Ustawiamy wszystkich jako nieobecnych (ABSENT)
      const defaultAttendance = {};
      data.forEach(s => { defaultAttendance[s.id] = 'ABSENT'; });
      setAttendance(defaultAttendance);
    });
  }, [classId, lessonId]);

  useEffect(() => {
    setTopic(initialTopic || '');
    setIsTopicEditing(false);
    setIsAttendanceMode(false); // Resetuj tryb sprawdzania przy zmianie lekcji
  }, [lessonId, initialTopic]);

  const handleSaveAll = async () => {
    setIsSaving(true);
    await saveLessonJournal({ 
        lessonId, 
        classId, 
        subjectName, 
        topic, 
        attendance,
        status: 'CONDUCTED' // Oznaczamy lekcję jako przeprowadzoną
    });
    setIsSaving(false);
    setIsAttendanceMode(false);
    if (onSaveSuccess) onSaveSuccess(topic, lessonId);
  };

  return (
    <div style={styles.container}>
      {/* SEKCJA TEMATU (bez zmian) */}
      <div style={styles.section}>
        <div style={styles.headerRow}>
          <label style={styles.label}>Realizowany temat:</label>
          {!isTopicEditing ? (
            <button onClick={() => setIsTopicEditing(true)} style={styles.editBtn}>Edytuj</button>
          ) : (
            <button onClick={() => setIsTopicEditing(false)} style={styles.saveSmallBtn}>OK</button>
          )}
        </div>
        {isTopicEditing ? (
          <input 
            style={styles.input} 
            value={topic} 
            onChange={(e) => setTopic(e.target.value)} 
            placeholder="Wpisz temat..."
          />
        ) : (
          <p style={topic ? styles.topicText : styles.noTopicText}>{topic || "brak tematu"}</p>
        )}
      </div>

      {/* SEKCJA OBECNOŚCI */}
      <div style={styles.section}>
        <div style={styles.headerRow}>
          <label style={styles.label}>Lista obecności:</label>
          {!isAttendanceMode ? (
            <button 
              onClick={() => setIsAttendanceMode(true)} 
              style={styles.checkAttendanceBtn}
            >
              Sprawdź obecność
            </button>
          ) : (
            <span style={styles.activeBadge}>Tryb edytowania</span>
          )}
        </div>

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
                    disabled={!isAttendanceMode} // Zablokowane, jeśli nie kliknięto "Sprawdź obecność"
                    style={getStatusStyle(attendance[s.id], isAttendanceMode)}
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

      {/* GŁÓWNY PRZYCISK ZAPISU */}
      <button 
        onClick={handleSaveAll} 
        disabled={isSaving || !topic} 
        style={{
            ...styles.mainSaveBtn,
            backgroundColor: (isSaving || !topic) ? '#ccc' : '#28a745'
        }}
      >
        {isSaving ? 'Zapisywanie...' : 'Zatwierdź i zapisz w dzienniku'}
      </button>
    </div>
  );
};

// Pomocnicze style dla selectów
const getStatusStyle = (status, isActive) => {
    const base = {
        padding: '4px',
        borderRadius: '4px',
        border: '1px solid #ccc',
        opacity: isActive ? 1 : 0.6,
        cursor: isActive ? 'pointer' : 'not-allowed'
    };
    if (status === 'PRESENT') return { ...base, backgroundColor: '#d4edda' };
    if (status === 'ABSENT') return { ...base, backgroundColor: '#f8d7da' };
    if (status === 'LATE') return { ...base, backgroundColor: '#fff3cd' };
    return base;
};

const styles = {
  container: { padding: '10px' },
  section: { marginBottom: '25px', padding: '15px', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #eee' },
  headerRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' },
  label: { fontWeight: 'bold', color: '#444', fontSize: '0.95em' },
  topicText: { padding: '8px', backgroundColor: '#f9f9f9', borderRadius: '4px', border: '1px solid #eee', margin: 0 },
  noTopicText: { padding: '8px', backgroundColor: '#fff', borderRadius: '4px', border: '1px dashed #ccc', color: '#999', margin: 0 },
  input: { width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #007bff' },
  editBtn: { background: 'none', border: '1px solid #007bff', color: '#007bff', borderRadius: '4px', cursor: 'pointer', padding: '3px 10px' },
  saveSmallBtn: { backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', padding: '3px 12px', cursor: 'pointer' },
  checkAttendanceBtn: { backgroundColor: '#6f42c1', color: 'white', border: 'none', borderRadius: '4px', padding: '5px 12px', cursor: 'pointer', fontWeight: '500' },
  activeBadge: { fontSize: '0.85em', color: '#d32f2f', fontWeight: 'bold', textTransform: 'uppercase' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', fontSize: '0.85em', color: '#888', paddingBottom: '8px' },
  td: { padding: '10px 0', borderBottom: '1px solid #f5f5f5' },
  mainSaveBtn: { width: '100%', padding: '14px', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1em', transition: '0.3s' }
};

export default LessonJournalPanel;