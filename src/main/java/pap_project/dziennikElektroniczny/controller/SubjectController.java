package pap_project.dziennikElektroniczny.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;

import pap_project.dziennikElektroniczny.entity.Subject;
import pap_project.dziennikElektroniczny.repository.SubjectRepository;
import pap_project.dziennikElektroniczny.repository.LessonRepository;
import pap_project.dziennikElektroniczny.repository.TeacherRepository;
import pap_project.dziennikElektroniczny.repository.GroupRepository;

import java.time.LocalTime;
import java.util.List;
import java.util.Map;


@RestController
@RequestMapping("/api/subjects")
public class SubjectController {

    private final SubjectRepository subjectRepository;
    private final LessonRepository lessonRepository;
    private final TeacherRepository teacherRepository;
    private final GroupRepository groupRepository;

    public SubjectController(
            SubjectRepository subjectRepository,
            LessonRepository lessonRepository,
            TeacherRepository teacherRepository,
            GroupRepository groupRepository) {

        this.subjectRepository = subjectRepository;
        this.lessonRepository = lessonRepository;
        this.teacherRepository = teacherRepository;
        this.groupRepository = groupRepository;
    }

    @GetMapping
    public List<Subject> getAllSubjects() {
        return subjectRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Subject> getSubjectById(@PathVariable Long id) {
        return subjectRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @Transactional
    public ResponseEntity<?> createSubject(@RequestBody Map<String, Object> payload) {
        try {
            // Logowanie dla debugowania - zobaczysz w konsoli co przyszło z frontendu
            System.out.println("Otrzymany payload: " + payload);

            Subject subject = new Subject();
            
            // Bezpieczne pobieranie ID z obiektów zagnieżdżonych
            Map<String, Object> lessonMap = (Map<String, Object>) payload.get("lesson");
            Map<String, Object> teacherMap = (Map<String, Object>) payload.get("teacher");
            Map<String, Object> groupMap = (Map<String, Object>) payload.get("group");

            if (lessonMap == null || teacherMap == null || groupMap == null) {
                return ResponseEntity.badRequest().body("Błąd: Brak danych lekcji, nauczyciela lub grupy w żądaniu.");
            }

            Long lessonId = Long.valueOf(lessonMap.get("id").toString());
            Long teacherId = Long.valueOf(teacherMap.get("id").toString());
            Long groupId = Long.valueOf(groupMap.get("id").toString());

            // Bezpieczne pobieranie pól tekstowych i czasu
            if (payload.get("startTime") == null || payload.get("endTime") == null) {
                return ResponseEntity.badRequest().body("Błąd: Brak godziny startu lub końca.");
            }
            
            boolean exists = subjectRepository.existsByGroupIdAndDayOfWeekAndStartTime(
                groupId, 
                payload.get("dayOfWeek").toString(), 
                LocalTime.parse(payload.get("startTime").toString())
            );

            if (exists) {
                return ResponseEntity.status(409).body("Taka lekcja już istnieje w planie!");
            }
            subject.setStartTime(LocalTime.parse(payload.get("startTime").toString()));
            subject.setEndTime(LocalTime.parse(payload.get("endTime").toString()));
            subject.setDayOfWeek(payload.get("dayOfWeek").toString());
            
            // Obsługa pokoju - jeśli null, ustawiamy "Sala ?"
            Object roomObj = payload.get("room");
            subject.setRoom(roomObj != null ? roomObj.toString() : "Sala ?");

            subject.setLesson(lessonRepository.findById(lessonId).orElseThrow());
            subject.setTeacher(teacherRepository.findById(teacherId).orElseThrow());
            subject.setGroup(groupRepository.findById(groupId).orElseThrow());

            return ResponseEntity.ok(subjectRepository.save(subject));
        } catch (Exception e) {
            e.printStackTrace(); // To wypisze dokładny błąd w konsoli IntelliJ/Eclipse
            return ResponseEntity.badRequest().body("Błąd serwera: " + e.getMessage());
        }
    }

    @GetMapping("/group/{groupId}")
    public ResponseEntity<List<Subject>> getSubjectsByGroupId(@PathVariable Long groupId) {
        List<Subject> subjects = subjectRepository.findByGroupId(groupId);
        return ResponseEntity.ok(subjects);
    }

    @GetMapping("/teacher/{teacherId}")
    public ResponseEntity<List<Subject>> getSubjectsByTeacherId(@PathVariable Long teacherId) {
        List<Subject> subjects = subjectRepository.findByTeacherId(teacherId);
        return ResponseEntity.ok(subjects);
    }

    @PutMapping("/{id}")
    @Transactional
    public ResponseEntity<Subject> updateSubject(
            @PathVariable Long id,
            @RequestParam Long lessonId,
            @RequestParam Long teacherId,
            @RequestParam Long groupId,
            @RequestParam LocalTime startTime,
            @RequestParam LocalTime endTime,
            @RequestParam String dayOfWeek,
            @RequestParam String room) {

        return subjectRepository.findById(id)
                .map(existing -> {
                    existing.setLesson(lessonRepository.findById(lessonId).orElseThrow());
                    existing.setTeacher(teacherRepository.findById(teacherId).orElseThrow());
                    existing.setGroup(groupRepository.findById(groupId).orElseThrow());
                    existing.setStartTime(startTime);
                    existing.setEndTime(endTime);
                    existing.setDayOfWeek(dayOfWeek);
                    existing.setRoom(room);
                    return ResponseEntity.ok(subjectRepository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @Transactional
    public ResponseEntity<Void> deleteSubject(@PathVariable Long id) {
        if (subjectRepository.existsById(id)) {
            subjectRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
