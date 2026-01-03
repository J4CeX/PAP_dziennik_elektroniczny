import React, { useEffect, useState } from 'react';
import { studentService } from '../../services/api';
import StudentsList from '../../components/Administrator/StudentsList';

const StudentsPanel = () => {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    studentService.getAll()
      .then(res => {
        if (!mounted) return;
        const students = Array.isArray(res.data) ? res.data : [];

        // Group by nested group object if present (groupNumber + groupSign)
        const map = {};
        students.forEach(s => {
          const g = s.group || s.groupObj || s.groupData || null;
          let number = null;
          let sign = null;

          if (g && typeof g === 'object') {
            number = g.groupNumber ?? g.group_number ?? g.groupNumber ?? g.groupNumber;
            sign = g.groupSign ?? g.group_sign ?? g.groupSign ?? g.groupSign;
          }

          // Fallbacks if group nested object not present
          if (number == null) number = s.groupNumber || s.group_number || s.classNumber || s.class_number || null;
          if (sign == null) sign = s.groupSign || s.group_sign || s.classSign || s.class_sign || '';

          const keyNumber = number != null ? String(number) : 'ZZ'; // ensure undefined groups sort last
          const keySign = sign || '';
          const mapKey = `${keyNumber}|${keySign}`;

          if (!map[mapKey]) map[mapKey] = { number: number, sign: sign, students: [] };
          map[mapKey].students.push(s);
        });

        // Convert to sorted array by numeric class number then sign
        const grouped = Object.keys(map)
          .map(k => ({ key: k, ...map[k] }))
          .sort((a, b) => {
            const na = a.number != null ? Number(a.number) : Infinity;
            const nb = b.number != null ? Number(b.number) : Infinity;
            if (na !== nb) return na - nb;
            return String(a.sign || '').localeCompare(String(b.sign || ''), 'pl');
          })
          .map(({ number, sign, students }) => ({
            className: number != null ? `${number}${sign ? ' ' + sign : ''}` : 'Brak klasy',
            students: (students || []).sort((x, y) => {
              const a = (x.lastName || x.surname || '').toLowerCase();
              const b = (y.lastName || y.surname || '').toLowerCase();
              return a.localeCompare(b, 'pl');
            })
          }));

        setGroups(grouped);
        setLoading(false);
      })
      .catch(err => {
        console.error('Błąd pobierania uczniów:', err);
        if (!mounted) return;
        setError('Nie można pobrać listy uczniów.');
        setLoading(false);
      });

    return () => { mounted = false; };
  }, []);

  if (loading) return <div style={{ padding: 20 }}>Ładowanie uczniów...</div>;
  if (error) return <div style={{ padding: 20, color: 'red' }}>{error}</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Uczniowie</h2>
      <StudentsList groups={groups} />
    </div>
  );
};

export default StudentsPanel;
