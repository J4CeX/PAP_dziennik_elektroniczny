package pap_project.dziennikElektroniczny.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import pap_project.dziennikElektroniczny.entity.Grade;
import pap_project.dziennikElektroniczny.repository.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/grades")
public class GradeController {
    private final GradeRepository gradeRepository;
    private final StudentRepository studentRepository;
    private final TeacherRepository teacherRepository;
    private final SubjectRepository subjectRepository;

        public GradeController(GradeRepository gradeRepository, StudentRepository studentRepository, 
                           TeacherRepository teacherRepository, SubjectRepository subjectRepository) {
        this.gradeRepository = gradeRepository;
        this.studentRepository = studentRepository;
        this.teacherRepository = teacherRepository;
        this.subjectRepository = subjectRepository;
    }
        @PostMapping("/batch")
        public ResponseEntity<?> saveGrades(@RequestBody List<Map<String, Object>> gradesData) {
            try {
                for (Map<String, Object> data : gradesData) {
                    Grade grade = new Grade();
                    
                    // BEZPIECZNE POBIERANIE ID (Parsowanie ze Stringa)
                    Long sId = Long.valueOf(data.get("studentId").toString());
                    Long tId = Long.valueOf(data.get("teacherId").toString());
                    Long subId = Long.valueOf(data.get("subjectId").toString());
                    
                    // Pobieranie obiektów z repozytoriów
                    grade.setStudent(studentRepository.findById(sId)
                        .orElseThrow(() -> new RuntimeException("Nie znaleziono studenta o ID: " + sId)));
                    grade.setTeacher(teacherRepository.findById(tId)
                        .orElseThrow(() -> new RuntimeException("Nie znaleziono nauczyciela o ID: " + tId)));
                    grade.setSubject(subjectRepository.findById(subId)
                        .orElseThrow(() -> new RuntimeException("Nie znaleziono przedmiotu o ID: " + subId)));
                    
                    // BEZPIECZNE POBIERANIE WARTOŚCI OCENY I WAGI
                    grade.setGrade(Double.valueOf(data.get("value").toString()));
                    grade.setWeight(Long.valueOf(data.get("weight").toString()));
                    
                    gradeRepository.save(grade);
                }
                return ResponseEntity.ok().build();
            } catch (Exception e) {
                e.printStackTrace();
                return ResponseEntity.internalServerError().body("Błąd serwera: " + e.getMessage());
            }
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
                existingGrade.setStudent(gradeDetails.getStudent());
                existingGrade.setTeacher(gradeDetails.getTeacher());
                existingGrade.setSubject(gradeDetails.getSubject());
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