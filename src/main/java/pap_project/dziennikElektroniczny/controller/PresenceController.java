package pap_project.dziennikElektroniczny.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.stream.Collectors;
import java.util.Map;

import pap_project.dziennikElektroniczny.entity.Presence;
import pap_project.dziennikElektroniczny.repository.PresenceRepository;
import pap_project.dziennikElektroniczny.repository.StudentRepository;
import pap_project.dziennikElektroniczny.repository.SubjectRepository;

@RestController
@RequestMapping("/api/presence")
public class PresenceController {
    private final PresenceRepository presenceRepository;
    private final SubjectRepository subjectRepository;
    private final StudentRepository studentRepository;

        public PresenceController(PresenceRepository presenceRepository, SubjectRepository subjectRepository, StudentRepository studentRepository) {
            this.presenceRepository = presenceRepository;
            this.subjectRepository = subjectRepository;
            this.studentRepository = studentRepository;
        }

        @GetMapping
        public List<Presence> getAllPresences() {
            return presenceRepository.findAll();
        }

        @GetMapping("/{id}")
        public ResponseEntity<Presence> getPresenceById(@PathVariable Long id) {
            return presenceRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
        }

        @PostMapping
        public Presence createPresence(@RequestBody Presence presence) {
            return presenceRepository.save(presence);
        }
        
        @PostMapping("/batch")
        public ResponseEntity<?> savePresenceBatch(@RequestBody List<Map<String, Object>> payload) {
            try {
                List<Presence> presences = payload.stream().map(data -> {
                    Presence p = new Presence();
                    p.setSubject(subjectRepository.findById(Long.valueOf(data.get("subjectId").toString())).orElseThrow());
                    p.setStudent(studentRepository.findById(Long.valueOf(data.get("studentId").toString())).orElseThrow());
                    p.setDate(LocalDate.parse(data.get("date").toString()));
                    p.setType(data.get("type").toString());
                    return p;
                }).collect(Collectors.toList());
                
                presenceRepository.saveAll(presences);
                return ResponseEntity.ok("Obecność zapisana");
            } catch (Exception e) {
                return ResponseEntity.badRequest().body(e.getMessage());
            }
        }
        
        @GetMapping("/student/{studentId}/summary")
        public ResponseEntity<?> getStudentAttendanceSummary(@PathVariable Long studentId) {
            List<Presence> allPresence = presenceRepository.findByStudentId(studentId);
            
            long total = allPresence.size();
            long presences = allPresence.stream().filter(p -> "Presence".equals(p.getType())).count();
            long absences = allPresence.stream().filter(p -> "Absence".equals(p.getType())).count();

            Map<String, Object> stats = new HashMap<>();
            stats.put("totalClasses", total);
            stats.put("presences", presences);
            stats.put("absences", absences);

            List<Map<String, Object>> history = allPresence.stream()
                .filter(p -> "Absence".equals(p.getType())) // W historii pokazujemy tylko nieobecności
                .map(p -> {
                    Map<String, Object> item = new HashMap<>();
                    // Używamy metody .put(klucz, wartość) zamiast przypisania kropką
                    item.put("id", p.getId());
                    item.put("date", p.getDate());
                    item.put("subjectName", p.getSubject().getLesson().getName());
                    item.put("type", p.getType());
                    return item;
                })
                .collect(Collectors.toList());

            Map<String, Object> response = new HashMap<>();
            response.put("stats", stats);
            response.put("history", history);

            return ResponseEntity.ok(response);
        }

        @PutMapping("/{id}")
        public ResponseEntity<Presence> updateLesson(@PathVariable Long id, @RequestBody Presence presenceDetails) {
            return presenceRepository.findById(id)
            .map(existingPresence -> {
                existingPresence.setSubject(presenceDetails.getSubject());
                existingPresence.setStudent(presenceDetails.getStudent());
                existingPresence.setType(presenceDetails.getType());
                return ResponseEntity.ok(presenceRepository.save(existingPresence));
            })
            .orElse(ResponseEntity.notFound().build());
            }

            @DeleteMapping("/{id}")
            public ResponseEntity<Void> deletePresence(@PathVariable Long id) {
                return presenceRepository.findById(id)
                .map(presence -> {
                    presenceRepository.delete(presence);
                    return ResponseEntity.ok().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
            }
}
