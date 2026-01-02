package pap_project.dziennikElektroniczny.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;
import pap_project.dziennikElektroniczny.entity.Remark;
import pap_project.dziennikElektroniczny.repository.RemarkRepository;

@RestController
@RequestMapping("/api/remarks")
public class RemarkController {
    private final RemarkRepository remarkRepository;

        public RemarkController(RemarkRepository remarkRepository) {
            this.remarkRepository = remarkRepository;
        }

        @GetMapping
        public List<Remark> getAllRemarks() {
            return remarkRepository.findAll();
        }

        @GetMapping("/{id}")
        public ResponseEntity<Remark> getRemarkById(@PathVariable Long id) {
            return remarkRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
        }

        @PostMapping
        public Remark createRemark(@RequestBody Remark remark) {
            return remarkRepository.save(remark);
        }

        @PutMapping("/{id}")
        public ResponseEntity<Remark> updateRemark(@PathVariable Long id, @RequestBody Remark remarkDetails) {
            return remarkRepository.findById(id)
            .map(existingRemark -> {
                existingRemark.setStudent(remarkDetails.getStudent());
                existingRemark.setTeacher(remarkDetails.getTeacher());
                existingRemark.setSubject(remarkDetails.getSubject());
                existingRemark.setType(remarkDetails.getType());
                existingRemark.setDescription(remarkDetails.getDescription());
                return ResponseEntity.ok(remarkRepository.save(existingRemark));
            })
            .orElse(ResponseEntity.notFound().build());
            }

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