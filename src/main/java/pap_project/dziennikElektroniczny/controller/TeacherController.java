package pap_project.dziennikElektroniczny.controller;

import org.springframework.web.bind.annotation.*;

import jakarta.transaction.Transactional;

import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;

import pap_project.dziennikElektroniczny.entity.Teacher;
import pap_project.dziennikElektroniczny.entity.User;
import pap_project.dziennikElektroniczny.repository.UserRepository;
import pap_project.dziennikElektroniczny.repository.TeacherRepository;
import pap_project.dziennikElektroniczny.repository.SubjectRepository;
import java.util.*;
import pap_project.dziennikElektroniczny.entity.Subject;

@RestController
@RequestMapping("/api/teachers")
@CrossOrigin(origins = "http://localhost:3000")
public class TeacherController {
    private final TeacherRepository teacherRepository;
    private final SubjectRepository subjectRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public TeacherController(TeacherRepository teacherRepository, SubjectRepository subjectRepository, UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.teacherRepository = teacherRepository;
        this.subjectRepository = subjectRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @GetMapping("/{id}/subjects")
    public ResponseEntity<List<Map<String, Object>>> getTeacherSubjects(@PathVariable Long id) {
        List<Subject> subjects = subjectRepository.findByTeacherId(id);
        Map<Long, Map<String, Object>> grouped = new HashMap<>();

        for (Subject s : subjects) {
            Long lessonId = s.getLesson().getId();
            // String lessonName = s.getLesson().getName();

            // Map<String, Object> lessonData = grouped.computeIfAbsent(lessonId, k -> {
            //     Map<String, Object> newLesson = new HashMap<>();
            //     newLesson.put("id", lessonId);
            //     newLesson.put("name", lessonName);
            //     newLesson.put("classes", new ArrayList<Map<String, Object>>());
            //     return newLesson;
            // });
            @SuppressWarnings("unchecked")
            List<Map<String, Object>> classes = (List<Map<String, Object>>) grouped.get(lessonId).get("classes");
            
            boolean classExists = classes.stream().anyMatch(c -> c.get("id").equals(s.getGroup().getId()));
            
            if (!classExists) {
                classes.add(Map.of(
                    "id", s.getGroup().getId(),
                    "sign", s.getGroup().getGroupSign(),
                    "number", s.getGroup().getGroupNumber(),
                    "lessonId", lessonId,
                    "subjectId", s.getId()
                ));
            }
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
    @Transactional
    public ResponseEntity<Teacher> createTeacher(@RequestBody Teacher teacher) {
        String baseEmail = (teacher.getName().substring(0, 1) + 
                        (teacher.getSurname().length() > 7 ? teacher.getSurname().substring(0, 7) : teacher.getSurname()))
                        .toLowerCase()
                        .replaceAll("[^a-z]", "");

        String finalEmail = baseEmail + "@pap.com";
        int counter = 1;
        while (userRepository.findByEmail(finalEmail).isPresent()) {
            finalEmail = baseEmail + counter + "@pap.com";
            counter++;
        }

        User newUser = new User();
        newUser.setEmail(finalEmail);
        newUser.setPassword(passwordEncoder.encode("nowehaslo"));
        newUser.setRole("Teacher");
        User savedUser = userRepository.save(newUser);

        teacher.setUser(savedUser);
        return ResponseEntity.ok(teacherRepository.save(teacher));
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
    @Transactional
    public ResponseEntity<Void> deleteTeacher(@PathVariable Long id) {
        return teacherRepository.findById(id)
        .map(teacher -> {
            User userToDelete = teacher.getUser();
            teacherRepository.delete(teacher);
            if (userToDelete != null) {
                userRepository.delete(userToDelete);
            }
            return ResponseEntity.ok().<Void>build();
        })
        .orElse(ResponseEntity.notFound().build());
    }
}