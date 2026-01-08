package pap_project.dziennikElektroniczny.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;
import pap_project.dziennikElektroniczny.entity.Presence;
import pap_project.dziennikElektroniczny.repository.PresenceRepository;

@RestController
@RequestMapping("/api/presence")
public class PresenceController {
    private final PresenceRepository presenceRepository;

        public PresenceController(PresenceRepository presenceRepository) {
            this.presenceRepository = presenceRepository;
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

        @PutMapping("/{id}")
        public ResponseEntity<Presence> updateLesson(@PathVariable Long id, @RequestBody Presence presenceDetails) {
            return presenceRepository.findById(id)
            .map(existingPresence -> {
                existingPresence.setSubject(presenceDetails.getSubject());
                existingPresence.setStudent(presenceDetails.getStudent());
                existingPresence.setType(presenceDetails.getType());
                existingPresence.setDate(presenceDetails.getDate());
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
