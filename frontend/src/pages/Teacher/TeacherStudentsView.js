import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { teacherService, studentService, remarkService, gradeService, testService } from '../../services/api';
import { useNotification } from '../../context/NotificationContext';

import SubjectsSidebar from '../../components/Teacher/SubjectsSidebar';
import StudentsGradeTable from '../../components/Teacher/StudentsGradeTable';
import StudentDetailsDrawer from '../../components/Teacher/StudentDetailsDrawer';

const TeacherStudentsView = () => {
    const { user } = useAuth();
    const { showSuccess, showError, askConfirm } = useNotification();
    
    const [subjects, setSubjects] = useState([]);
    const [expandedSubject, setExpandedSubject] = useState(null);
    const [selectedClass, setSelectedClass] = useState(null);
    const [students, setStudents] = useState([]);
    const [upcomingTests, setUpcomingTests] = useState([]);
    
    const [isEditMode, setIsEditMode] = useState(false);
    const [newGrades, setNewGrades] = useState({});
    const [gradeDetails, setGradeDetails] = useState({ description: '', weight: 1, category: '' });
    const [activeStudent, setActiveStudent] = useState(null);
    const [remarkInput, setRemarkInput] = useState('');

    const [isTestModalOpen, setIsTestModalOpen] = useState(false);
    const [testFormData, setTestFormData] = useState({ name: '', testDate: new Date().toISOString().split('T')[0] });

    useEffect(() => {
      teacherService.getSubjects(user.id)
        .then(response => setSubjects(response.data))
        .catch(err => console.error("Błąd pobierania przedmiotów:", err));
    }, [user.id]);

    const handleSubjectToggle = (subjectId) => {
        setExpandedSubject(expandedSubject === subjectId ? null : subjectId);
        setSelectedClass(null);
        setStudents([]);
        setUpcomingTests([]);
        setActiveStudent(null);
        setIsEditMode(false);
    };

    const handleClassClick = (cls, subjectName) => {
        setActiveStudent(null); 
        setSelectedClass({ ...cls, subjectName }); 
        setIsEditMode(false);
        
        studentService.getWithGrades(cls.id, cls.lessonId)
            .then(response => setStudents(response.data))
            .catch(err => showError("Błąd", "Nie udało się pobrać listy uczniów."));
        
        refreshTests(cls.id, cls.lessonId); 
    };

    const refreshTests = (groupId, lessonId) => {
        testService.getByGroupId(groupId)
            .then(res => {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                const filteredTests = res.data.filter(test => {
                    const testDate = new Date(test.testDate);
                    return test.lesson.id === lessonId && testDate >= today;
                });
                setUpcomingTests(filteredTests.sort((a, b) => new Date(a.testDate) - new Date(b.testDate)));
            })
            .catch(err => console.error(err));
    };

    const handleSaveTest = async (e) => {
        e.preventDefault();
        if (!testFormData.name.trim()) return showError("Uwaga", "Podaj nazwę sprawdzianu");

        const payload = {
            name: testFormData.name,
            testDate: testFormData.testDate,
            lessonId: selectedClass.lessonId,
            groupId: selectedClass.id
        };

        try {
            await testService.create(payload);
            showSuccess("Zatwierdzono", "Sprawdzian został dodany do terminarza.");
            setIsTestModalOpen(false);
            setTestFormData({ name: '', testDate: new Date().toISOString().split('T')[0] });
            refreshTests(selectedClass.id, selectedClass.lessonId);
        } catch (err) {
            showError("Błąd", "Nie udało się zaplanować sprawdzianu.");
        }
    };

    const handleRemoveTest = async (testId) => {
          const confirmed = await askConfirm("Usuwanie", "Czy na pewno chcesz odwołać ten sprawdzian?");
          if (confirmed) {
              try {
                  await testService.delete(testId);
                  showSuccess("Usunięto", "Sprawdzian został wykreślony z planu.");
                  refreshTests(selectedClass.id, selectedClass.lessonId);
              } catch (err) {
                  showError("Błąd", "Błąd podczas usuwania sprawdzianu.");
              }
          }
      };

    const handleSaveGrades = async () => {
      const lessonId = selectedClass.lessonId; 
      const toSave = Object.entries(newGrades)
          .filter(([_, val]) => val.trim() !== '')
          .map(([sId, val]) => ({
              studentId: parseInt(sId),
              teacherId: user.id,
              lessonId: lessonId, 
              value: val.replace(',', '.'),
              weight: gradeDetails.weight,
              description: gradeDetails.description,
              category: gradeDetails.category
          }));

      if (toSave.length === 0) return;

      try {
          await gradeService.saveBatch(toSave);
          showSuccess("Sukces", `Wystawiono ${toSave.length} ocen(y).`);
          setIsEditMode(false);
          setNewGrades({});
          const response = await studentService.getWithGrades(selectedClass.id, lessonId);
          setStudents(response.data);
      } catch (err) {
          showError("Błąd zapisu", "Nie udało się zapisać ocen w bazie.");
      }
  };

    const handleAddRemark = async (selectedType) => { 
        if (!remarkInput.trim()) return;
        const typeMap = { "Pozytywna": "Positive", "Negatywna": "Negative" };
        const remarkData = {
            studentId: activeStudent.id,
            teacherId: user.id,
            subjectId: selectedClass?.subjectId,
            type: typeMap[selectedType] || selectedType,
            description: remarkInput
        };

        try {
            await remarkService.create(remarkData);
            setRemarkInput('');
            showSuccess("System", "Uwaga została zapisana w aktach ucznia.");
            const response = await studentService.getWithGrades(selectedClass.id, selectedClass.lessonId);
            setStudents(response.data);
            setActiveStudent(response.data.find(s => s.id === activeStudent.id));
        } catch (err) {
            showError("Błąd", "Nie udało się zapisać uwagi.");
        }
    };

  return (
    <div style={styles.container}>
      <SubjectsSidebar 
        subjects={subjects}
        expandedSubject={expandedSubject}
        onToggleSubject={handleSubjectToggle}
        onClassClick={handleClassClick}
        selectedClassId={selectedClass?.id}
      />
      
      <div style={{ ...styles.mainContent, marginRight: activeStudent ? '400px' : '0' }}>
        <StudentsGradeTable 
          selectedClass={selectedClass}
          students={students}
          isEditMode={isEditMode}
          setIsEditMode={setIsEditMode}
          newGrades={newGrades}
          setNewGrades={setNewGrades}
          gradeDetails={gradeDetails}
          setGradeDetails={setGradeDetails}
          onSaveGrades={handleSaveGrades}
          onStudentClick={setActiveStudent}
          onOpenTestModal={() => setIsTestModalOpen(true)}
          upcomingTests={upcomingTests}
          onRemoveTest={handleRemoveTest}
        />
      </div>

      {/* MODERN TEST MODAL */}
      {isTestModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.glassModal}>
            <h3 style={styles.modalTitle}>Planowanie Sprawdzianu</h3>
            <p style={styles.modalSub}>Klasa: {selectedClass.number}{selectedClass.sign}</p>
            <form onSubmit={handleSaveTest} style={styles.form}>
              <div style={styles.field}>
                <label style={styles.label}>Nazwa / Temat</label>
                <input type="text" required style={styles.input} value={testFormData.name} onChange={e => setTestFormData({...testFormData, name: e.target.value})} placeholder="np. Budowa komórki" />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Data wydarzenia</label>
                <input type="date" required style={styles.input} value={testFormData.testDate} onChange={e => setTestFormData({...testFormData, testDate: e.target.value})} />
              </div>
              <div style={styles.modalActions}>
                <button type="button" onClick={() => setIsTestModalOpen(false)} style={styles.cancelBtn}>Anuluj</button>
                <button type="submit" style={styles.saveBtn}>Zatwierdź termin</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <StudentDetailsDrawer 
        student={activeStudent}
        onClose={() => setActiveStudent(null)}
        remarkInput={remarkInput}
        onRemarkChange={setRemarkInput}
        onAddRemark={handleAddRemark}
      />
    </div>
  );
};

const styles = {
  container: { display: 'flex', minHeight: '100vh', backgroundColor: '#0a0a0c', overflow: 'hidden' },
  mainContent: { flex: 1, padding: '40px', transition: 'margin 0.4s cubic-bezier(0.4, 0, 0.2, 1)', position: 'relative' },
  
  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 3000 },
  glassModal: { background: '#0d0d0f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '28px', padding: '40px', width: '420px', boxShadow: '0 40px 80px rgba(0,0,0,0.6)' },
  modalTitle: { margin: 0, fontSize: '1.5rem', fontWeight: '700', color: '#fff' },
  modalSub: { color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', marginBottom: '25px' },
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  field: { display: 'flex', flexDirection: 'column', gap: '8px' },
  label: { fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '1px' },
  input: { padding: '14px 18px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', color: '#fff', outline: 'none' },
  modalActions: { display: 'flex', justifyContent: 'flex-end', gap: '15px', marginTop: '10px' },
  saveBtn: { padding: '13px 25px', background: 'linear-gradient(135deg, #6f42c1 0%, #a259ff 100%)', color: 'white', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' },
  cancelBtn: { background: 'transparent', color: 'rgba(255,255,255,0.4)', border: 'none', cursor: 'pointer', fontWeight: '600' }
};

export default TeacherStudentsView;