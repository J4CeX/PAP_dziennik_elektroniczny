package pap_project.dziennikElektroniczny.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;
import pap_project.dziennikElektroniczny.entity.StudentParent;
import pap_project.dziennikElektroniczny.repository.StudentParentRepository;

@RestController
@RequestMapping("/api/studentParents")
public class StudentParentController {
    private final StudentParentRepository studentParentRepository;

        public StudentParentController(StudentParentRepository studentParentRepository) {
            this.studentParentRepository = studentParentRepository;
        }

        @GetMapping
        public List<StudentParent> getAllstudentParents() {
            return studentParentRepository.findAll();
        }

        @GetMapping("/{id}")
        public ResponseEntity<StudentParent> getStudentParentById(@PathVariable Long id) {
            return studentParentRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
        }

        @PostMapping
        public StudentParent createStudentParent(@RequestBody StudentParent studentParent) {
            return studentParentRepository.save(studentParent);
        }

        @PutMapping("/{id}")
        public ResponseEntity<StudentParent> updateStudentParent(@PathVariable Long id, @RequestBody StudentParent studentParentDetails) {
            return studentParentRepository.findById(id)
            .map(existingStudentParent -> {
                existingStudentParent.setParentId(studentParentDetails.getParentId());
                existingStudentParent.setStudentId(studentParentDetails.getStudentId());
                return ResponseEntity.ok(studentParentRepository.save(existingStudentParent));
            })
            .orElse(ResponseEntity.notFound().build());
            }

            @DeleteMapping("/{id}")
            public ResponseEntity<Void> deleteStudentParent(@PathVariable Long id) {
                return studentParentRepository.findById(id)
                .map(studentParent -> {
                    studentParentRepository.delete(studentParent);
                    return ResponseEntity.ok().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
            }
}