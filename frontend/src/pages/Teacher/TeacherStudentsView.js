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
  const [selectedSubjectId, setSelectedSubjectId] = useState(null);
  
  const [isEditMode, setIsEditMode] = useState(false);
  const [newGrades, setNewGrades] = useState({});
  const [gradeDetails, setGradeDetails] = useState({ description: '', weight: 1, category: '' });
  const [activeStudent, setActiveStudent] = useState(null);
  const [remarkInput, setRemarkInput] = useState('');

  const [isTestModalOpen, setIsTestModalOpen] = useState(false);
  const [testFormData, setTestFormData] = useState({ name: '', testDate: new Date().toISOString().split('T')[0] });

  const [isAttendanceMode, setIsAttendanceMode] = useState(false);
  const [attendanceData, setAttendanceData] = useState({}); // { studentId: boolean }
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSaveAttendance = async () => {
      const payload = students.map(s => ({
          studentId: s.id,
          subjectId: selectedClass.subjectId,
          date: attendanceDate,
          type: attendanceData[s.id] ? 'Presence' : 'Absence'
      }));

      try {
          await attendanceService.saveBatch(payload);
          alert("Lista obecności została zapisana!");
          setIsAttendanceMode(false);
          setAttendanceData({});
      } catch (err) {
          alert("Błąd zapisu obecności");
      }
  };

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

    const handleSaveTest = async (e) => {
      e.preventDefault();
      if (!testFormData.name.trim()) return alert("Podaj nazwę sprawdzianu");

      const payload = {
        name: testFormData.name,
        testDate: testFormData.testDate,
        subjectId: selectedSubjectId, 
        groupId: selectedClass.id
      };

      try {
        await testService.create(payload);
        alert("Sprawdzian został zaplanowany!");
        setIsTestModalOpen(false);
        setTestFormData({ name: '', testDate: new Date().toISOString().split('T')[0] });
      } catch (err) {
        console.error("Błąd dodawania sprawdzianu:", err);
        alert("Wystąpił błąd podczas dodawania sprawdzianu.");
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
          onOpenTestModal={() => setIsTestModalOpen(true)}
          isAttendanceMode={isAttendanceMode}
          setIsAttendanceMode={setIsAttendanceMode}
          attendanceData={attendanceData}
          setAttendanceData={setAttendanceData}
          attendanceDate={attendanceDate}
          setAttendanceDate={setAttendanceDate}
          onSaveAttendance={handleSaveAttendance}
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