import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  fetchTeacherSubjects, 
  fetchClassStudents, 
  saveMultipleGrades, 
  addStudentRemark 
} from '../../services/mockTeacherClassesApi';
import { teacherService, studentService, remarkService, gradeService } from '../../services/api';

// Importy z nowego podkatalogu komponentów
import SubjectsSidebar from '../../components/Teacher/SubjectsSidebar';
import StudentsGradeTable from '../../components/Teacher/StudentsGradeTable';
import StudentDetailsDrawer from '../../components/Teacher/StudentDetailsDrawer';

const TeacherStudentsView = () => {
  const { user } = useAuth();
  
  const [subjects, setSubjects] = useState([]);
  const [expandedSubject, setExpandedSubject] = useState(null);
  const [selectedClass, setSelectedClass] = useState(null);
  const [students, setStudents] = useState([]);
  
  const [isEditMode, setIsEditMode] = useState(false);
  const [newGrades, setNewGrades] = useState({});
  const [gradeDetails, setGradeDetails] = useState({ description: '', weight: 1, category: '' });
  const [activeStudent, setActiveStudent] = useState(null);
  const [remarkInput, setRemarkInput] = useState('');

  useEffect(() => {
    teacherService.getSubjects(user.id)
      .then(response => setSubjects(response.data))
      .catch(err => console.error("Błąd pobierania przedmiotów:", err));
  }, [user.id]);

  const handleClassClick = (cls, subjectName) => {
    setSelectedClass({ ...cls, subjectName });
    setIsEditMode(false);

    const currentSubject = subjects.find(s => s.name === subjectName);
    const subjectId = currentSubject?.id;

    if (subjectId) {
        studentService.getWithGrades(cls.id, subjectId)
        .then(response => {
            setStudents(response.data);
        })
        .catch(err => {
            console.error("Błąd pobierania uczniów z ocenami:", err);
            setStudents([]);
        });
    }
    };
    
    const handleSaveGrades = async () => {
        // Pobieramy ID aktualnego przedmiotu
        const currentSubject = subjects.find(s => s.name === selectedClass.subjectName);
        const subjectId = currentSubject?.id;

        // Przygotowujemy dane do wysłania
        const toSave = Object.entries(newGrades)
            .filter(([_, val]) => val.trim() !== '')
            .map(([sId, val]) => ({
            studentId: parseInt(sId),
            teacherId: user.id,
            subjectId: subjectId,
            value: val.replace(',', '.'), // zamiana przecinka na kropkę dla BigDecimal
            weight: gradeDetails.weight,
            description: gradeDetails.description,
            category: gradeDetails.category
            }));

        if (toSave.length === 0) return alert("Brak ocen do zapisu.");

        try {
            // WYSYŁKA DO BAZY
            await gradeService.saveBatch(toSave);
            
            alert("Oceny zostały zapisane!");
            
            // Resetowanie stanów
            setIsEditMode(false);
            setNewGrades({});
            
            // Odświeżenie listy studentów, żeby nowe oceny się pojawiły w tabeli
            const response = await studentService.getWithGrades(selectedClass.id, subjectId);
            setStudents(response.data);
            
        } catch (err) {
            console.error("Błąd zapisu ocen:", err);
            alert("Wystąpił błąd podczas zapisywania ocen.");
        }
    };

  // TeacherStudentsView.js

    const handleAddRemark = async (selectedType) => { // Dodaj argument selectedType
        if (!remarkInput.trim()) return;

        const currentSubject = subjects.find(s => s.name === selectedClass.subjectName);
        const subjectId = currentSubject?.id;

        const remarkData = {
            studentId: activeStudent.id,
            teacherId: user.id,
            subjectId: subjectId,
            type: selectedType, // Używamy typu wybranego w Drawerze
            description: remarkInput
        };

        try {
            await remarkService.create(remarkData);
            setRemarkInput('');
            
            // Odświeżanie danych...
            const response = await studentService.getWithGrades(selectedClass.id, subjectId);
            setStudents(response.data);
            const updatedStudent = response.data.find(s => s.id === activeStudent.id);
            setActiveStudent(updatedStudent);
        } catch (err) {
            console.error("Błąd:", err);
        }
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