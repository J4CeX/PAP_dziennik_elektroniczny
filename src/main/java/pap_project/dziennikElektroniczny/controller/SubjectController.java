package pap_project.dziennikElektroniczny.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;
import pap_project.dziennikElektroniczny.entity.Subject;
import pap_project.dziennikElektroniczny.repository.SubjectRepository;

@RestController
@RequestMapping("/api/subjects")
public class SubjectController {
    private final SubjectRepository subjectRepository;

        public SubjectController(SubjectRepository subjectRepository) {
            this.subjectRepository = subjectRepository;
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
        public Subject createSubject(@RequestBody Subject subject) {
            return subjectRepository.save(subject);
        }

        @PutMapping("/{id}")
        public ResponseEntity<Subject> updateSubject(@PathVariable Long id, @RequestBody Subject subjectDetails) {
            return subjectRepository.findById(id)
            .map(existingSubject -> {
                existingSubject.setLesson(subjectDetails.getLesson());
                existingSubject.setTeacher(subjectDetails.getTeacher());
                existingSubject.setGroup(subjectDetails.getGroup());

                existingSubject.setStartTime(subjectDetails.getStartTime());
                existingSubject.setEndTime(subjectDetails.getEndTime());
                existingSubject.setDayOfWeek(subjectDetails.getDayOfWeek());
                return ResponseEntity.ok(subjectRepository.save(existingSubject));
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