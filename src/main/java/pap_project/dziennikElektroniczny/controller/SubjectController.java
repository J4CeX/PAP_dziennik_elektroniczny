package pap_project.dziennikElektroniczny.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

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
    public ResponseEntity<?> createSubject(@RequestBody Map<String, Object> payload) {
        try {
            // 1. Pobieranie danych z JSONa
            LocalTime newStart = LocalTime.parse(payload.get("startTime").toString());
            LocalTime newEnd = LocalTime.parse(payload.get("endTime").toString());
            String day = payload.get("dayOfWeek").toString();
            
            Long lessonId = Long.valueOf(((Map)payload.get("lesson")).get("id").toString());
            Long teacherId = Long.valueOf(((Map)payload.get("teacher")).get("id").toString());
            Long groupId = Long.valueOf(((Map)payload.get("group")).get("id").toString());

            // 2. Walidacja kolizji (logika, którą już masz - jest OK)
            List<Subject> daySubjects = subjectRepository.findByDayOfWeek(day);
            for (Subject s : daySubjects) {
                boolean timeOverlap = newStart.isBefore(s.getEndTime()) && newEnd.isAfter(s.getStartTime());
                if (timeOverlap) {
                    if (s.getGroup().getId().equals(groupId)) {
                        return ResponseEntity.badRequest().body("Klasa ma już w tym czasie inne zajęcia!");
                    }
                    if (s.getTeacher().getId().equals(teacherId)) {
                        return ResponseEntity.badRequest().body("Nauczyciel prowadzi już w tym czasie inną lekcję!");
                    }
                }
            }

            // 3. KLUCZOWE: Mapowanie pól do obiektu (TEGO BRAKOWAŁO)
            Subject subject = new Subject();
            subject.setStartTime(newStart);
            subject.setEndTime(newEnd);
            subject.setDayOfWeek(day); // To rozwiązuje błąd o null w dayOfWeek
            
            // Pobieranie pełnych encji z bazy danych
            subject.setLesson(lessonRepository.findById(lessonId).orElseThrow());
            subject.setTeacher(teacherRepository.findById(teacherId).orElseThrow());
            subject.setGroup(groupRepository.findById(groupId).orElseThrow());

            // 4. Zapis
            return ResponseEntity.ok(subjectRepository.save(subject));
            
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Błąd: " + e.getMessage());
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
    public ResponseEntity<Subject> updateSubject(
            @PathVariable Long id,
            @RequestParam Long lessonId,
            @RequestParam Long teacherId,
            @RequestParam Long groupId,
            @RequestParam LocalTime startTime,
            @RequestParam LocalTime endTime,
            @RequestParam String dayOfWeek) {

        return subjectRepository.findById(id)
                .map(existing -> {
                    existing.setLesson(lessonRepository.getReferenceById(lessonId));
                    existing.setTeacher(teacherRepository.getReferenceById(teacherId));
                    existing.setGroup(groupRepository.getReferenceById(groupId));
                    existing.setStartTime(startTime);
                    existing.setEndTime(endTime);
                    existing.setEndTime(endTime);
                    return ResponseEntity.ok(subjectRepository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSubject(@PathVariable Long id) {
        return subjectRepository.findById(id)
                .map(subject -> {
                    subjectRepository.delete(subject);
                    return ResponseEntity.ok().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
