import React, { useEffect, useState } from 'react';
import { studentService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const StudentGradesView = () => {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [overallAverage, setOverallAverage] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      studentService.getGrades(user.id).then(res => {
        const data = res.data.subjects || [];
        setSubjects(data);
        calculateOverallAverage(data);
        setLoading(false);
      });
    }
  }, [user?.id]);

  const calculateOverallAverage = (data) => {
    if (data.length === 0) return;
    const sum = data.reduce((acc, sub) => acc + sub.weightedAverage, 0);
    setOverallAverage((sum / data.length).toFixed(2));
  };

  if (loading) return <div style={styles.loader}>Ładowanie Twoich osiągnięć...</div>;

  return (
    <div style={styles.container}>
      {/* NAGŁÓWEK ZE STATYSTYKAMI */}
      <div style={styles.statsHeader}>
        <div style={styles.statCard}>
          <span style={styles.statLabel}>Ogólna średnia ważona</span>
          <span style={styles.statValue}>{overallAverage}</span>
        </div>
        <div style={styles.statCard}>
          <span style={styles.statLabel}>Liczba przedmiotów</span>
          <span style={styles.statValue}>{subjects.length}</span>
        </div>
      </div>

      <h2 style={styles.sectionTitle}>Twoje Oceny</h2>

      <div style={styles.subjectsGrid}>
        {subjects.map(subject => (
          <div key={subject.lessonId} style={styles.subjectCard}>
            <div style={styles.cardHeader}>
              <h3 style={styles.lessonName}>{subject.lessonName}</h3>
              <div style={styles.avgBadge}>Średnia: {subject.weightedAverage}</div>
            </div>
            
            <div style={styles.gradesList}>
              {subject.grades.map(grade => (
                <div key={grade.id} style={styles.gradeItem} title={`Nauczyciel: ${grade.teacher}`}>
                  <div style={styles.gradeCircle}>{grade.grade}</div>
                  <div style={styles.gradeInfo}>
                    <div style={styles.gradeDesc}>{grade.description}</div>
                    <div style={styles.gradeMeta}>Waga: {grade.weight} • {grade.teacher}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '20px', backgroundColor: '#f8f9fa', minHeight: '100vh' },
  statsHeader: { display: 'flex', gap: '20px', marginBottom: '30px' },
  statCard: { 
    backgroundColor: '#fff', padding: '20px', borderRadius: '12px', flex: 1,
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column'
  },
  statLabel: { fontSize: '0.85rem', color: '#666', textTransform: 'uppercase', marginBottom: '5px' },
  statValue: { fontSize: '2rem', fontWeight: 'bold', color: '#6f42c1' },
  sectionTitle: { marginBottom: '20px', color: '#333' },
  subjectsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '20px' },
  subjectCard: { 
    backgroundColor: '#fff', borderRadius: '12px', overflow: 'hidden', 
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #eee'
  },
  cardHeader: { 
    padding: '15px 20px', backgroundColor: '#fcfcfc', borderBottom: '1px solid #eee',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center'
  },
  lessonName: { margin: 0, fontSize: '1.1rem', color: '#444' },
  avgBadge: { backgroundColor: '#6f42c1', color: '#fff', padding: '4px 10px', borderRadius: '20px', fontSize: '0.85rem' },
  gradesList: { padding: '15px 20px', display: 'flex', flexDirection: 'column', gap: '12px' },
  gradeItem: { display: 'flex', alignItems: 'center', gap: '15px', padding: '8px 0', borderBottom: '1px solid #f9f9f9' },
  gradeCircle: { 
    width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#e9ecef',
    display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', color: '#333'
  },
  gradeInfo: { flex: 1 },
  gradeDesc: { fontSize: '0.95rem', fontWeight: '500', color: '#333' },
  gradeMeta: { fontSize: '0.75rem', color: '#888', marginTop: '2px' },
  loader: { padding: '50px', textAlign: 'center', color: '#666' }
};

export default StudentGradesView;