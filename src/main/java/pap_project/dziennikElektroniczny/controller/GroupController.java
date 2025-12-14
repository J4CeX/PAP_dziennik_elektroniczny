package pap_project.dziennikElektroniczny.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;
import pap_project.dziennikElektroniczny.entity.Group;
import pap_project.dziennikElektroniczny.repository.GroupRepository;

@RestController
@RequestMapping("/api/grades")
public class GroupController {
    private final GroupRepository groupRepository;

        public GroupController(GroupRepository groupRepository) {
            this.groupRepository = groupRepository;
        }

        @GetMapping
        public List<Group> getAllGroups() {
            return groupRepository.findAll();
        }

        @GetMapping("/{id}")
        public ResponseEntity<Group> getGroupById(@PathVariable Long id) {
            return groupRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
        }

        @PostMapping
        public Group createGroup(@RequestBody Group group) {
            return groupRepository.save(group);
        }

        @PutMapping("/{id}")
        public ResponseEntity<Group> updateGroup(@PathVariable Long id, @RequestBody Group groupDetails) {
            return groupRepository.findById(id)
            .map(existingGroup -> {
                existingGroup.setGroupSign(groupDetails.getGroupSign());
                existingGroup.setGroupNumber(groupDetails.getGroupNumber());
                existingGroup.setClassTutorId(groupDetails.getClassTutorId());
                existingGroup.setEstablishmentDate(groupDetails.getEstablishmentDate());
                existingGroup.setGraduationDate(groupDetails.getGraduationDate());
                return ResponseEntity.ok(groupRepository.save(existingGroup));
            })
            .orElse(ResponseEntity.notFound().build());
            }

            @DeleteMapping("/{id}")
            public ResponseEntity<Void> deleteGroup(@PathVariable Long id) {
                return groupRepository.findById(id)
                .map(group -> {
                    groupRepository.delete(group);
                    return ResponseEntity.ok().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
            }
}
