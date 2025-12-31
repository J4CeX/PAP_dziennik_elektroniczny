package pap_project.dziennikElektroniczny.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;
import pap_project.dziennikElektroniczny.entity.Student;
import pap_project.dziennikElektroniczny.repository.StudentRepository;

@RestController
@RequestMapping("/api/students")
public class StudentController {
    private final StudentRepository studentRepository;

        public StudentController(StudentRepository studentRepository) {
            this.studentRepository = studentRepository;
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