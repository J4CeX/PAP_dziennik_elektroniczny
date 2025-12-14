package pap_project.dziennikElektroniczny.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;
import pap_project.dziennikElektroniczny.entity.Lesson;
import pap_project.dziennikElektroniczny.repository.LessonRepository;

@RestController
@RequestMapping("/api/lessons")
public class LessonController {
    private final LessonRepository lessonRepository;

        public LessonController(LessonRepository lessonRepository) {
            this.lessonRepository = lessonRepository;
        }

        @GetMapping
        public List<Lesson> getAllLessons() {
            return lessonRepository.findAll();
        }

        @GetMapping("/{id}")
        public ResponseEntity<Lesson> getLessonById(@PathVariable Long id) {
            return lessonRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
        }

        @PostMapping
        public Lesson createLesson(@RequestBody Lesson lesson) {
            return lessonRepository.save(lesson);
        }

        @PutMapping("/{id}")
        public ResponseEntity<Lesson> updateLesson(@PathVariable Long id, @RequestBody Lesson lessonDetails) {
            return lessonRepository.findById(id)
            .map(existingLesson -> {
                existingLesson.setName(lessonDetails.getName());
                return ResponseEntity.ok(lessonRepository.save(existingLesson));
            })
            .orElse(ResponseEntity.notFound().build());
            }

            @DeleteMapping("/{id}")
            public ResponseEntity<Void> deleteLesson(@PathVariable Long id) {
                return lessonRepository.findById(id)
                .map(lesson -> {
                    lessonRepository.delete(lesson);
                    return ResponseEntity.ok().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
            }
}
