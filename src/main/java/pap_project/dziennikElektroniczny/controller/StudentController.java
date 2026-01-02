package pap_project.dziennikElektroniczny.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import pap_project.dziennikElektroniczny.entity.Grade;
import pap_project.dziennikElektroniczny.entity.Student;
import pap_project.dziennikElektroniczny.repository.StudentRepository;
import pap_project.dziennikElektroniczny.repository.GradeRepository;
import pap_project.dziennikElektroniczny.repository.RemarkRepository;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/students")
public class StudentController {
    private final StudentRepository studentRepository;
    private final GradeRepository gradeRepository;
    private final RemarkRepository remarkRepository;

        public StudentController(StudentRepository studentRepository, GradeRepository gradeRepository, RemarkRepository remarkRepository) {
            this.studentRepository = studentRepository;
            this.gradeRepository = gradeRepository;   
            this.remarkRepository = remarkRepository;
        }

        @GetMapping("/{studentId}/grades")
        public ResponseEntity<Map<String, Object>> getStudentGrades(@PathVariable Long studentId) {
            // 1. Pobieramy wszystkie oceny studenta
            List<Grade> grades = gradeRepository.findByStudentId(studentId);

            // 2. Grupowanie ocen według nazw przedmiotów
            Map<String, List<Map<String, Object>>> groupedBySubject = grades.stream().collect(Collectors.groupingBy(
                g -> g.getSubject().getLesson().getName(),
                Collectors.mapping(g -> Map.of(
                    "id", g.getId(),
                    "grade", g.getGrade(),
                    "weight", g.getWeight(),
                    "teacher", g.getTeacher().getName() + " " + g.getTeacher().getSurname()
                ), Collectors.toList())
            ));

            // 3. Formatowanie do struktury, którą rozumie AllSubjectsGrades
            List<Map<String, Object>> subjectsList = groupedBySubject.entrySet().stream().map(entry -> Map.of(
                "name", entry.getKey(),
                "grades", entry.getValue(),
                "average", entry.getValue().stream()
                                .mapToDouble(g -> ((Number) g.get("grade")).doubleValue())
                                .average().orElse(0.0)
            )).collect(Collectors.toList());

            return ResponseEntity.ok(Map.of("subjects", subjectsList));
        }

        @GetMapping("/group/{groupId}/subject/{subjectId}")
        public ResponseEntity<List<Map<String, Object>>> getStudentsWithGrades(
                @PathVariable Long groupId, 
                @PathVariable Long subjectId) {
            
            List<Student> students = studentRepository.findByGroupId(groupId);
            
            List<Map<String, Object>> response = students.stream().map(student -> {
                // 1. Pobieramy oceny
                List<Double> gradesList = gradeRepository.findByStudentIdAndSubjectId(student.getId(), subjectId)
                        .stream()
                        .map(g -> g.getGrade().doubleValue())
                        .collect(Collectors.toList());

                // 2. NOWOŚĆ: Pobieramy uwagi dla tego studenta
                // (Używamy Twojej metody z RemarkRepository)
                List<Map<String, Object>> remarksList = remarkRepository.findByStudentId(student.getId())
                        .stream()
                        .map(r -> Map.<String, Object>of(
                            "id", r.getId(),
                            "type", r.getType(),
                            "description", r.getDescription(),
                            "date", r.getDate().toString()
                        )).collect(Collectors.toList());

                // 3. Budujemy pełny obiekt
                return Map.<String, Object>of(
                    "id", student.getId(),
                    "firstName", student.getName(),
                    "lastName", student.getSurname(),
                    "birthDate", student.getBirthDate().toString(),
                    "grades", gradesList,
                    "remarks", remarksList // Przesyłamy uwagi od razu w paczce ze studentem
                );
            }).collect(Collectors.toList());

            return ResponseEntity.ok(response);
        }

        @GetMapping
        public List<Student> getAllStudents() {
            return studentRepository.findAll();
        }

        @GetMapping("/group/{groupId}")
        public ResponseEntity<List<Student>> getStudentsByGroup(@PathVariable Long groupId) {
            List<Student> students = studentRepository.findByGroupId(groupId);
            return ResponseEntity.ok(students);
        }

        @GetMapping("/{id}")
        public ResponseEntity<Student> getStudentById(@PathVariable Long id) {
            return studentRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
        }

        @PostMapping
        public Student createStudent(@RequestBody Student student) {
            return studentRepository.save(student);
        }

        @PutMapping("/{id}")
        public ResponseEntity<Student> updateStudent(@PathVariable Long id, @RequestBody Student studentDetails) {
            return studentRepository.findById(id)
            .map(existingStudent -> {
                existingStudent.setName(studentDetails.getName());
                existingStudent.setSurname(studentDetails.getSurname());
                existingStudent.setGender(studentDetails.getGender());
                existingStudent.setBirthDate(studentDetails.getBirthDate());
                existingStudent.setAdmissionDate(studentDetails.getAdmissionDate());
                existingStudent.setGroup(studentDetails.getGroup());
                return ResponseEntity.ok(studentRepository.save(existingStudent));
            })
            .orElse(ResponseEntity.notFound().build());
            }

            @DeleteMapping("/{id}")
            public ResponseEntity<Void> deleteStudent(@PathVariable Long id) {
                return studentRepository.findById(id)
                .map(student -> {
                    studentRepository.delete(student);
                    return ResponseEntity.ok().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
            }
}