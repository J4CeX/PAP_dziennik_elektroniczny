import React, { useEffect, useState } from 'react';
import { studentService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const StudentGradesView = ({overrideStudentId}) => {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [overallAverage, setOverallAverage] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const effectiveStudentId = overrideStudentId || user?.id;
    if (effectiveStudentId) {
      studentService.getGrades(effectiveStudentId).then(res => {
        const data = res.data.subjects || [];
        setSubjects(data);
        calculateOverallAverage(data);
        setLoading(false);
      });
    }
  }, [user?.id, overrideStudentId]);

  const calculateOverallAverage = (data) => {
    if (data.length === 0) return;
    const sum = data.reduce((acc, sub) => acc + sub.weightedAverage, 0);
    setOverallAverage((sum / data.length).toFixed(2));
  };

  const getGradeColor = (grade) => {
    const val = parseFloat(grade);
    if (val >= 5) return '#00fff2'; 
    if (val >= 4) return '#a259ff'; 
    if (val >= 3) return '#ffc107'; 
    if (val >= 2) return '#fd7e14'; 
    return '#ff4d4f'; 
  };

  if (loading) return <div style={styles.loader}>Synchronizacja bazy ocen...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.statsHeader}>
        <div style={styles.statCard}>
          <span style={styles.statLabel}>Ogólna Średnia Ważona</span>
          <span style={styles.statValue}>{overallAverage}</span>
        </div>
        
        <div style={styles.statCard}>
          <span style={styles.statLabel}>Liczba Kursów</span>
          <span style={styles.statValue}>{subjects.length}</span>
        </div>
      </div>

      <h2 style={styles.sectionTitle}>Przedmioty</h2>

      <div style={styles.subjectsGrid}>
        {subjects.map(subject => (
          <div key={subject.lessonId} style={styles.glassCard}>
            <div style={styles.cardHeader}>
              <div style={styles.lessonMeta}>
                <h3 style={styles.lessonName}>{subject.lessonName}</h3>
                <span style={styles.avgLabel}>Średnia z przedmiotu</span>
              </div>
              <div style={styles.avgBadge}>{subject.weightedAverage}</div>
            </div>
            
            <div style={styles.gradesContainer}>
              {subject.grades.map(grade => (
                <div key={grade.id} style={styles.gradeBox} title={`Nauczyciel: ${grade.teacher}`}>
                  <div 
                    style={{
                      ...styles.gradeCircle, 
                      color: getGradeColor(grade.grade),
                      border: `2px solid ${getGradeColor(grade.grade)}`
                    }}
                  >
                    {grade.grade}
                  </div>
                  <div style={styles.gradeDetails}>
                    <div style={styles.gradeTopLine}>
                      <span style={styles.gradeDesc}>{grade.description}</span>
                      <span style={styles.weightBadge}>Waga {grade.weight}</span>
                    </div>
                    <div style={styles.teacherName}>{grade.teacher}</div>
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
  container: { animation: 'fadeIn 0.5s ease' },
  loader: { padding: '100px', textAlign: 'center', color: 'rgba(255,255,255,0.4)', letterSpacing: '2px' },
  
  statsHeader: { display: 'flex', gap: '25px', marginBottom: '40px' },
  statCard: { 
    flex: 1,
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '24px',
    padding: '30px 40px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
  },
  statLabel: { fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '1.5px' },
  statValue: { fontSize: '3rem', fontWeight: '800', color: '#fff', lineHeight: 1 },

  sectionTitle: { fontSize: '1.2rem', fontWeight: '700', marginBottom: '25px', color: 'rgba(255,255,255,0.9)', letterSpacing: '-0.5px' },
  
  subjectsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(450px, 1fr))', gap: '25px' },
  
  glassCard: { 
    background: 'rgba(255, 255, 255, 0.02)',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    overflow: 'hidden'
  },
  cardHeader: { 
    padding: '25px', 
    background: 'rgba(255, 255, 255, 0.02)', 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
  },
  lessonMeta: { display: 'flex', flexDirection: 'column' },
  lessonName: { margin: 0, fontSize: '1.1rem', color: '#fff', fontWeight: '700' },
  avgLabel: { fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginTop: '4px' },
  avgBadge: { 
    background: 'rgba(162, 89, 255, 0.1)', color: '#a259ff', padding: '8px 18px', 
    borderRadius: '14px', fontSize: '1.2rem', fontWeight: '800', border: '1px solid rgba(162, 89, 255, 0.2)' 
  },

  gradesContainer: { padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px' },
  gradeBox: { 
    display: 'flex', alignItems: 'center', gap: '18px', padding: '12px',
    background: 'rgba(255, 255, 255, 0.01)', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.03)'
  },
  gradeCircle: { 
    width: '45px', height: '45px', borderRadius: '12px', 
    display: 'flex', justifyContent: 'center', alignItems: 'center', 
    fontSize: '1.2rem', fontWeight: '900', background: 'rgba(0,0,0,0.3)'
  },
  gradeDetails: { flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' },
  gradeTopLine: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  gradeDesc: { fontSize: '0.95rem', fontWeight: '600', color: '#eee' },
  weightBadge: { fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.05)', padding: '2px 8px', borderRadius: '6px' },
  teacherName: { fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }
};

export default StudentGradesView;