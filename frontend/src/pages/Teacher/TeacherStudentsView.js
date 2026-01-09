import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  fetchTeacherSubjects, 
  fetchClassStudents, 
  saveMultipleGrades, 
  addStudentRemark 
} from '../../services/mockTeacherClassesApi';
import { teacherService, studentService, remarkService, gradeService } from '../../services/api';

import SubjectsSidebar from '../../components/Teacher/SubjectsSidebar';
import StudentsGradeTable from '../../components/Teacher/StudentsGradeTable';
import StudentDetailsDrawer from '../../components/Teacher/StudentDetailsDrawer';

const TeacherStudentsView = () => {
  const { user } = useAuth();
  
  const [subjects, setSubjects] = useState([]);
  const [expandedSubject, setExpandedSubject] = useState(null);
  const [selectedClass, setSelectedClass] = useState(null);
  const [students, setStudents] = useState([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState(null);
  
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
    setSelectedClass({ ...cls, subjectName, subjectId: cls.subjectId });
    setIsEditMode(false);

    const subjectId = cls.subjectId;
    setSelectedSubjectId(subjectId);

    console.log("Kliknięto klasę:", cls.number + cls.sign);
    console.log("Ustawione ID Subjectu (wpisu w planie):", subjectId);

    if (subjectId) {
        studentService.getWithGrades(cls.id, subjectId)
            .then(response => {
                setStudents(response.data);
            })
            .catch(err => {
                console.error("Błąd pobierania uczniów z ocenami:", err);
                setStudents([]);
            });
    } else {
        console.error("Błąd: Wybrana klasa nie posiada przypisanego subjectId!");
    }
};
    
    const handleSaveGrades = async () => {
        const subjectId = selectedSubjectId;
        console.log("Zapisywanie ocen dla subjectId:", subjectId);

        const toSave = Object.entries(newGrades)
            .filter(([_, val]) => val.trim() !== '')
            .map(([sId, val]) => ({
            studentId: parseInt(sId),
            teacherId: user.id,
            subjectId: subjectId,
            value: val.replace(',', '.'),
            weight: gradeDetails.weight,
            description: gradeDetails.description,
            category: gradeDetails.category
            }));

        if (toSave.length === 0) return alert("Brak ocen do zapisu.");

        try {
            await gradeService.saveBatch(toSave);
            
            alert("Oceny zostały zapisane!");
            console.log("Oceny z przedmiotu ID", subjectId, "zapisane:", toSave);
            
            setIsEditMode(false);
            setNewGrades({});
            
            const response = await studentService.getWithGrades(selectedClass.id, subjectId);
            setStudents(response.data);
            
        } catch (err) {
            console.error("Błąd zapisu ocen:", err);
            alert("Wystąpił błąd podczas zapisywania ocen.");
        }
    };

    const handleAddRemark = async (selectedType) => { 
        if (!remarkInput.trim()) return;

        const currentSubject = subjects.find(s => s.name === selectedClass.subjectName);
        const subjectId = currentSubject?.id;

        const remarkData = {
            studentId: activeStudent.id,
            teacherId: user.id,
            subjectId: subjectId,
            type: selectedType, 
            description: remarkInput
        };

        try {
            await remarkService.create(remarkData);
            setRemarkInput('');
            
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