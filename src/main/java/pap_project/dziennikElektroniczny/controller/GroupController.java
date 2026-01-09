package pap_project.dziennikElektroniczny.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;
import pap_project.dziennikElektroniczny.entity.Group;
import pap_project.dziennikElektroniczny.repository.GroupRepository;
import pap_project.dziennikElektroniczny.repository.StudentRepository;

@RestController
@RequestMapping("/api/groups")
public class GroupController {
    private final GroupRepository groupRepository;
    private final StudentRepository studentRepository;

    public GroupController(GroupRepository groupRepository, StudentRepository studentRepository) {
        this.groupRepository = groupRepository;
        this.studentRepository = studentRepository;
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
                if (groupDetails.getGroupSign() != null)
                    existingGroup.setGroupSign(groupDetails.getGroupSign());

                if (groupDetails.getGroupNumber() != null)
                    existingGroup.setGroupNumber(groupDetails.getGroupNumber());

                if (groupDetails.getClassTutor() != null)
                    existingGroup.setClassTutor(groupDetails.getClassTutor());

                if (groupDetails.getEstablishmentDate() != null)
                    existingGroup.setEstablishmentDate(groupDetails.getEstablishmentDate());

                if (groupDetails.getGraduationDate() != null)
                    existingGroup.setGraduationDate(groupDetails.getGraduationDate());

                return ResponseEntity.ok(groupRepository.save(existingGroup));
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteGroup(@PathVariable Long id) {
        return groupRepository.findById(id)
            .map(group -> {
                boolean hasStudents = studentRepository.existsByGroupId(id);

                if (hasStudents) {
                    return ResponseEntity.badRequest()
                        .body("Nie można usunąć grupy: w bazie danych istnieją uczniowie przypisani do tej klasy.");
                }

                groupRepository.delete(group);
                return ResponseEntity.noContent().build();
            })
            .orElse(ResponseEntity.notFound().build());
    }
}
