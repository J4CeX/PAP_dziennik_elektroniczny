package pap_project.dziennikElektroniczny.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import pap_project.dziennikElektroniczny.entity.Remark;
import pap_project.dziennikElektroniczny.repository.RemarkRepository;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/remarks")
@CrossOrigin(origins = "http://localhost:3000") // Umożliwia komunikację z Twoim Reactem
public class RemarkController {

    private final RemarkRepository remarkRepository;

    public RemarkController(RemarkRepository remarkRepository) {
        this.remarkRepository = remarkRepository;
    }

    
    /**
     * Pobiera wszystkie uwagi dla konkretnego studenta w formacie oczekiwanym przez frontend.
     */
    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Map<String, Object>>> getRemarksByStudent(@PathVariable Long studentId) {
        List<Remark> remarks = remarkRepository.findByStudentId(studentId);

        // Mapujemy encje na "płaski" JSON, aby uniknąć problemów z rekurencją i uprościć Reacta
        List<Map<String, Object>> response = remarks.stream().map(r -> Map.<String, Object>of(
            "id", r.getId(),
            "type", r.getType(),
            "description", r.getDescription(),
            "date", r.getDate() != null ? r.getDate().toString() : "",
            // Pobieramy nazwę przedmiotu przez relację Subject -> Lesson
            "subjectName", (r.getSubject() != null && r.getSubject().getLesson() != null) 
                            ? r.getSubject().getLesson().getName() : "Brak przedmiotu",
            // Łączymy imię i nazwisko nauczyciela
            "teacher", r.getTeacher() != null 
                        ? r.getTeacher().getName() + " " + r.getTeacher().getSurname() : "Nieznany nauczyciel"
        )).collect(Collectors.toList());

        return ResponseEntity.ok(response);
    }

    /**
     * Pobiera listę wszystkich uwag (surowe dane encji).
     */
    @GetMapping
    public List<Remark> getAllRemarks() {
        return remarkRepository.findAll();
    }

    /**
     * Pobiera pojedynczą uwagę po ID.
     */
    @GetMapping("/{id}")
    public ResponseEntity<Remark> getRemarkById(@PathVariable Long id) {
        return remarkRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Dodaje nową uwagę do bazy.
     */
    @PostMapping
    public Remark createRemark(@RequestBody Remark remark) {
        return remarkRepository.save(remark);
    }

    /**
     * Aktualizuje istniejącą uwagę.
     */
    @PutMapping("/{id}")
    public ResponseEntity<Remark> updateRemark(@PathVariable Long id, @RequestBody Remark remarkDetails) {
        return remarkRepository.findById(id)
                .map(existingRemark -> {
                    existingRemark.setStudent(remarkDetails.getStudent());
                    existingRemark.setTeacher(remarkDetails.getTeacher());
                    existingRemark.setSubject(remarkDetails.getSubject());
                    existingRemark.setType(remarkDetails.getType());
                    existingRemark.setDescription(remarkDetails.getDescription());
                    existingRemark.setDate(remarkDetails.getDate());
                    return ResponseEntity.ok(remarkRepository.save(existingRemark));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Usuwa uwagę z bazy.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRemark(@PathVariable Long id) {
        return remarkRepository.findById(id)
                .map(remark -> {
                    remarkRepository.delete(remark);
                    return ResponseEntity.ok().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}