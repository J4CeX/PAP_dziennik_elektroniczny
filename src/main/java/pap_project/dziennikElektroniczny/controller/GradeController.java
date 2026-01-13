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
    private final LessonRepository lessonRepository;

    public GradeController(GradeRepository gradeRepository, StudentRepository studentRepository,
                        TeacherRepository teacherRepository, LessonRepository lessonRepository) {
        this.gradeRepository = gradeRepository;
        this.studentRepository = studentRepository;
        this.teacherRepository = teacherRepository;
        this.lessonRepository = lessonRepository;
    }
    @PostMapping("/batch")
    public ResponseEntity<?> saveGrades(@RequestBody List<Map<String, Object>> gradesData) {
        try {
            for (Map<String, Object> data : gradesData) {
                Grade grade = new Grade();

                // Pobieranie ID z kluczy wysyłanych przez frontend
                Long sId = Long.valueOf(data.get("studentId").toString());
                Long tId = Long.valueOf(data.get("teacherId").toString());
                Long lessonId = Long.valueOf(data.get("lessonId").toString()); // Zmienione z subjectId

                grade.setStudent(studentRepository.findById(sId)
                    .orElseThrow(() -> new RuntimeException("Nie znaleziono studenta: " + sId)));
                grade.setTeacher(teacherRepository.findById(tId)
                    .orElseThrow(() -> new RuntimeException("Nie znaleziono nauczyciela: " + tId)));
                grade.setLesson(lessonRepository.findById(lessonId)
                    .orElseThrow(() -> new RuntimeException("Nie znaleziono lekcji: " + lessonId)));

                // Frontend wysyła klucz 'value', encja ma 'grade'
                grade.setGrade(Double.valueOf(data.get("value").toString()));
                grade.setWeight(Long.valueOf(data.get("weight").toString()));

                gradeRepository.save(grade);
            }
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            e.printStackTrace(); // Zobaczysz dokładny błąd w konsoli serwera
            return ResponseEntity.status(500).body("Błąd serwera: " + e.getMessage());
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
            existingGrade.setLesson(gradeDetails.getLesson());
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