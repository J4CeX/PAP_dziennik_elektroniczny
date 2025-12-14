package pap_project.dziennikElektroniczny.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;
import pap_project.dziennikElektroniczny.entity.Grade;
import pap_project.dziennikElektroniczny.repository.GradeRepository;

@RestController
@RequestMapping("/api/grades")
public class GradeController {
    private final GradeRepository gradeRepository;

        public GradeController(GradeRepository gradeRepository) {
            this.gradeRepository = gradeRepository;
        }

        @GetMapping
        public List<Grade> getAllGrades() {
            return gradeRepository.findAll();
        }

        @GetMapping("/{id}")
        public ResponseEntity<Grade> getGradeById(@PathVariable Long id) {
            return gradeRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
        }

        @PostMapping
        public Grade createGrade(@RequestBody Grade grade) {
            return gradeRepository.save(grade);
        }

        @PutMapping("/{id}")
        public ResponseEntity<Grade> updateGrade(@PathVariable Long id, @RequestBody Grade gradeDetails) {
            return gradeRepository.findById(id)
            .map(existingGrade -> {
                existingGrade.setStudentId(gradeDetails.getStudentId());
                existingGrade.setTeacherId(gradeDetails.getTeacherId());
                existingGrade.setSubjectId(gradeDetails.getSubjectId());
                return ResponseEntity.ok(gradeRepository.save(existingGrade));
            })
            .orElse(ResponseEntity.notFound().build());
            }

            @DeleteMapping("/{id}")
            public ResponseEntity<Void> deleteGrade(@PathVariable Long id) {
                return gradeRepository.findById(id)
                .map(grade -> {
                    gradeRepository.delete(grade);
                    return ResponseEntity.ok().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
            }
}