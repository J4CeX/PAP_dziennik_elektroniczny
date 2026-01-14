import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { teacherService, studentService, remarkService, gradeService, testService, attendanceService } from '../../services/api';

import SubjectsSidebar from '../../components/Teacher/SubjectsSidebar';
import StudentsGradeTable from '../../components/Teacher/StudentsGradeTable';
import StudentDetailsDrawer from '../../components/Teacher/StudentDetailsDrawer';

const TeacherStudentsView = () => {
    const { user } = useAuth();
    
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

    const [isAttendanceMode, setIsAttendanceMode] = useState(false);
    const [attendanceData, setAttendanceData] = useState({}); 
    const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);

    const handleSaveAttendance = async () => {
        const subjectId = selectedClass?.subjectId; // Teraz to zadziała!
        
        if (!subjectId) {
            alert("Błąd: Brak ID lekcji z planu.");
            return;
        }

        const payload = students.map(s => ({
            studentId: s.id,
            subjectId: subjectId,
            date: attendanceDate,
            type: attendanceData[s.id] ? 'Presence' : 'Absence'
        }));

        try {
            await attendanceService.saveBatch(payload);
            alert("Obecność została zapisana!");
            setIsAttendanceMode(false);
        } catch (err) {
            console.error("Szczegóły błędu:", err.response?.data);
            alert("Błąd serwera przy zapisie obecności.");
        }
    };

    useEffect(() => {
      teacherService.getSubjects(user.id)
        .then(response => setSubjects(response.data))
        .catch(err => console.error("Błąd pobierania przedmiotów:", err));
    }, [user.id]);

    const handleClassClick = (cls, subjectName) => {
        setSelectedClass({ ...cls, subjectName }); 
        setIsEditMode(false);
        
        studentService.getWithGrades(cls.id, cls.lessonId)
            .then(response => setStudents(response.data))
            .catch(err => console.error("Błąd:", err));
        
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
                
                const sortedTests = filteredTests.sort((a, b) => new Date(a.testDate) - new Date(b.testDate));
                setUpcomingTests(sortedTests);
            })
            .catch(err => console.error("Błąd pobierania sprawdzianów:", err));
    };

    const handleSaveTest = async (e) => {
        e.preventDefault();
        if (!testFormData.name.trim()) return alert("Podaj nazwę sprawdzianu");

        const payload = {
            name: testFormData.name,
            testDate: testFormData.testDate,
            lessonId: selectedClass.lessonId,
            groupId: selectedClass.id
        };

        try {
            await testService.create(payload);
            alert("Sprawdzian został zaplanowany!");
            setIsTestModalOpen(false);
            setTestFormData({ name: '', testDate: new Date().toISOString().split('T')[0] });
            
            // AUTOMATYCZNE ODŚWIEŻANIE
            refreshTests(selectedClass.id, selectedClass.lessonId);
        } catch (err) {
            alert("Błąd dodawania sprawdzianu.");
        }
    };

    const handleRemoveTest = async (testId) => {
          if (window.confirm("Czy na pewno chcesz usunąć ten sprawdzian?")) {
              try {
                  await testService.delete(testId);
                  refreshTests(selectedClass.id, selectedClass.lessonId);
              } catch (err) {
                  alert("Błąd podczas usuwania sprawdzianu.");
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
          alert("Oceny zostały zapisane!");
          setIsEditMode(false);
          setNewGrades({});
          const response = await studentService.getWithGrades(selectedClass.id, lessonId);
          setStudents(response.data);
      } catch (err) {
          alert("Błąd zapisu ocen.");
      }
  };

    const handleAddRemark = async (selectedType) => { 
        if (!remarkInput.trim()) return;

        const subjectId = selectedClass?.subjectId;
        const typeMap = {
            "Pozytywna": "Positive",
            "Negatywna": "Negative"
        };

        const remarkData = {
            studentId: activeStudent.id,
            teacherId: user.id,
            subjectId: subjectId,
            type: typeMap[selectedType] || selectedType,
            description: remarkInput
        };

        try {
            await remarkService.create(remarkData);
            setRemarkInput('');
            
            const response = await studentService.getWithGrades(selectedClass.id, selectedClass.lessonId);
            setStudents(response.data);
            const updatedStudent = response.data.find(s => s.id === activeStudent.id);
            setActiveStudent(updatedStudent);
        } catch (err) {
            console.error("Błąd zapisu uwagi:", err);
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
          onOpenTestModal={() => setIsTestModalOpen(true)}
          upcomingTests={upcomingTests}
          onRemoveTest={handleRemoveTest}
        />
      </div>

      {isTestModalOpen && (
        <div style={modalStyles.overlay}>
          <div style={modalStyles.content}>
            <h3>Zaplanuj sprawdzian dla klasy {selectedClass.number}{selectedClass.sign}</h3>
            <form onSubmit={handleSaveTest} style={modalStyles.form}>
              <label>Nazwa sprawdzianu:</label>
              <input 
                type="text" 
                required 
                style={modalStyles.input}
                value={testFormData.name}
                onChange={e => setTestFormData({...testFormData, name: e.target.value})}
              />
              <label>Data:</label>
              <input 
                type="date" 
                required 
                style={modalStyles.input}
                value={testFormData.testDate}
                onChange={e => setTestFormData({...testFormData, testDate: e.target.value})}
              />
              <div style={modalStyles.actions}>
                <button type="button" onClick={() => setIsTestModalOpen(false)} style={modalStyles.cancelBtn}>Anuluj</button>
                <button type="submit" style={modalStyles.saveBtn}>Zatwierdź</button>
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

const modalStyles = {
  overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000 },
  content: { backgroundColor: 'white', padding: '25px', borderRadius: '12px', width: '400px' },
  form: { display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '15px' },
  input: { padding: '10px', borderRadius: '4px', border: '1px solid #ddd' },
  actions: { display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' },
  saveBtn: { padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  cancelBtn: { padding: '10px 20px', backgroundColor: '#eee', border: 'none', borderRadius: '4px', cursor: 'pointer' }
};

export default TeacherStudentsView;