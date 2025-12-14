package pap_project.dziennikElektroniczny.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;
import pap_project.dziennikElektroniczny.entity.Teacher;
import pap_project.dziennikElektroniczny.repository.TeacherRepository;

@RestController
@RequestMapping("/api/teachers")
public class TeacherController {
    private final TeacherRepository teacherRepository;

        public TeacherController(TeacherRepository teacherRepository) {
            this.teacherRepository = teacherRepository;
        }

        @GetMapping
        public List<Teacher> getAllteachers() {
            return teacherRepository.findAll();
        }

        @GetMapping("/{id}")
        public ResponseEntity<Teacher> getTeacherById(@PathVariable Long id) {
            return teacherRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
        }

        @PostMapping
        public Teacher createTeacher(@RequestBody Teacher teacher) {
            return teacherRepository.save(teacher);
        }

        @PutMapping("/{id}")
        public ResponseEntity<Teacher> updateTeacher(@PathVariable Long id, @RequestBody Teacher teacherDetails) {
            return teacherRepository.findById(id)
            .map(existingTeacher -> {
                existingTeacher.setName(teacherDetails.getName());
                existingTeacher.setSurname(teacherDetails.getSurname());
                existingTeacher.setGender(teacherDetails.getGender());
                existingTeacher.setBirthDate(teacherDetails.getBirthDate());
                existingTeacher.setDegree(teacherDetails.getDegree());
                return ResponseEntity.ok(teacherRepository.save(existingTeacher));
            })
            .orElse(ResponseEntity.notFound().build());
            }

            @DeleteMapping("/{id}")
            public ResponseEntity<Void> deleteTeacher(@PathVariable Long id) {
                return teacherRepository.findById(id)
                .map(teacher -> {
                    teacherRepository.delete(teacher);
                    return ResponseEntity.ok().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
            }
}