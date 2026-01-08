import React, { useEffect, useState } from 'react';
import { groupService, subjectService } from '../../services/api';
import Timetable from '../../components/Administrator/Timetable';

const LessonsPanel = () => {
  const [groups, setGroups] = useState([]);
  const [selectedGroupId, setSelectedGroupId] = useState('');
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    groupService.getAll().then(res => setGroups(res.data));
  }, []);

  const handleGroupChange = async (e) => {
    const groupId = e.target.value;
    setSelectedGroupId(groupId);
    if (groupId) {
      setLoading(true);
      try {
        const res = await subjectService.getByGroupId(groupId);
        setSubjects(res.data);
      } catch (err) {
        setSubjects([]); // Jeśli brak lekcji, wyświetli pusty plan
      }
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Plan Lekcji</h2>
      <div style={{ marginBottom: 20 }}>
        <label>Wybierz klasę: </label>
        <select value={selectedGroupId} onChange={handleGroupChange} style={styles.select}>
          <option value="">-- Wybierz grupę --</option>
          {groups.map(g => (
            <option key={g.id} value={g.id}>{g.groupNumber}{g.groupSign}</option>
          ))}
        </select>
      </div>

      {loading ? <div>Ładowanie planu...</div> : (
        selectedGroupId && <Timetable subjects={subjects} />
      )}
    </div>
  );
};

const styles = {
  select: { padding: '8px', borderRadius: '4px', border: '1px solid #ccc', marginLeft: '10px' }
};

export default LessonsPanel;