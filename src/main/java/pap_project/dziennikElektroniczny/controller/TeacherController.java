package pap_project.dziennikElektroniczny.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import pap_project.dziennikElektroniczny.entity.Teacher;
import pap_project.dziennikElektroniczny.repository.TeacherRepository;
import pap_project.dziennikElektroniczny.repository.SubjectRepository;
import java.util.*;
import java.util.stream.Collectors;
import pap_project.dziennikElektroniczny.entity.Subject;

@RestController
@RequestMapping("/api/teachers")
@CrossOrigin(origins = "http://localhost:3000")
public class TeacherController {
    private final TeacherRepository teacherRepository;
    private final SubjectRepository subjectRepository;

        public TeacherController(TeacherRepository teacherRepository, SubjectRepository subjectRepository) {
            this.teacherRepository = teacherRepository;
            this.subjectRepository = subjectRepository;
        }
        
        @GetMapping("/{id}/subjects")
        public ResponseEntity<List<Map<String, Object>>> getTeacherSubjects(@PathVariable Long id) {
            List<Subject> subjects = subjectRepository.findByTeacherId(id);
            // Grupowanie klas pod konkretnymi przedmiotami (Lessons)
            Map<Long, Map<String, Object>> grouped = new HashMap<>();

            for (Subject s : subjects) {
                Long lessonId = s.getLesson().getId();
                String lessonName = s.getLesson().getName();
                
                grouped.putIfAbsent(lessonId, new HashMap<>(Map.of(
                    "id", lessonId,
                    "name", lessonName,
                    "classes", new ArrayList<Map<String, Object>>()
                )));

                List<Map<String, Object>> classes = (List<Map<String, Object>>) grouped.get(lessonId).get("classes");
                classes.add(Map.of(
                    "id", s.getGroup().getId(),
                    "sign", s.getGroup().getGroupSign(),
                    "number", s.getGroup().getGroupNumber()
                ));
            }

            return ResponseEntity.ok(new ArrayList<>(grouped.values()));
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