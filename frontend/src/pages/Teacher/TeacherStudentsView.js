import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  fetchTeacherSubjects, 
  fetchClassStudents, 
  saveMultipleGrades, 
  addStudentRemark 
} from '../../services/mockTeacherClassesApi';

// Importy z nowego podkatalogu komponentów
import SubjectsSidebar from '../../components/Teacher/SubjectsSidebar';
import StudentsGradeTable from '../../components/Teacher/StudentsGradeTable';
import StudentDetailsDrawer from '../../components/Teacher/StudentDetailsDrawer';

const TeacherStudentsView = () => {
  const { user } = useAuth();
  
  // Stany logiki
  const [subjects, setSubjects] = useState([]);
  const [expandedSubject, setExpandedSubject] = useState(null);
  const [selectedClass, setSelectedClass] = useState(null);
  const [students, setStudents] = useState([]);
  
  // Stany edycji i panelu
  const [isEditMode, setIsEditMode] = useState(false);
  const [newGrades, setNewGrades] = useState({});
  const [gradeDetails, setGradeDetails] = useState({ description: '', weight: 1, category: '' });
  const [activeStudent, setActiveStudent] = useState(null);
  const [remarkInput, setRemarkInput] = useState('');

  useEffect(() => {
    fetchTeacherSubjects(user.id).then(setSubjects);
  }, [user.id]);

  const handleClassClick = (cls, subjectName) => {
    setSelectedClass({ ...cls, subjectName });
    setIsEditMode(false);
    fetchClassStudents(cls.id).then(setStudents);
  };

  const handleSaveGrades = async () => {
    const toSave = Object.entries(newGrades)
      .filter(([_, val]) => val.trim() !== '')
      .map(([sId, val]) => ({ studentId: sId, value: val, ...gradeDetails, date: new Date().toLocaleDateString() }));

    if (toSave.length === 0) return alert("Brak ocen do zapisu.");
    
    await saveMultipleGrades(toSave);
    setIsEditMode(false);
    setNewGrades({});
    fetchClassStudents(selectedClass.id).then(setStudents);
  };

  const handleAddRemark = async () => {
    if (!remarkInput.trim()) return;
    await addStudentRemark(activeStudent.id, remarkInput);
    setRemarkInput('');
    const updated = await fetchClassStudents(selectedClass.id);
    setStudents(updated);
    setActiveStudent(updated.find(s => s.id === activeStudent.id));
  };

  return (
    <div style={{ display: 'flex', minHeight: '90vh' }}>
      <SubjectsSidebar 
        subjects={subjects}
        expandedSubject={expandedSubject}
        onToggleSubject={setExpandedSubject}
        onClassClick={handleClassClick}
        selectedClassId={selectedClass?.id}
      />
      
      <div style={{ flex: 1, padding: '30px', marginRight: activeStudent ? '350px' : '0', transition: 'margin 0.3s' }}>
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
        />
      </div>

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

export default TeacherStudentsView;