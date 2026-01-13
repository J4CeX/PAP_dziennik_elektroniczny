package pap_project.dziennikElektroniczny.controller;

import org.springframework.web.bind.annotation.*;

import jakarta.transaction.Transactional;

import org.springframework.http.ResponseEntity;
import java.util.List;
import pap_project.dziennikElektroniczny.entity.Parent;
import pap_project.dziennikElektroniczny.entity.User;
import pap_project.dziennikElektroniczny.repository.ParentRepository;
import pap_project.dziennikElektroniczny.repository.UserRepository;

@RestController
@RequestMapping("/api/parents")
public class ParentController {
    private final ParentRepository parentRepository;
    private final UserRepository userRepository;

    public ParentController(ParentRepository parentRepository, UserRepository userRepository) {
        this.parentRepository = parentRepository;
        this.userRepository = userRepository;
    }

    @GetMapping
    public List<Parent> getAllParents() {
        return parentRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Parent> getParentById(@PathVariable Long id) {
        return parentRepository.findById(id)
        .map(ResponseEntity::ok)
        .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Parent createParent(@RequestBody Parent parent) {
        return parentRepository.save(parent);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Parent> updateParent(@PathVariable Long id, @RequestBody Parent parentDetails) {
        return parentRepository.findById(id)
        .map(existingParent -> {
            existingParent.setName(parentDetails.getName());
            existingParent.setSurname(parentDetails.getSurname());
            existingParent.setGender(parentDetails.getGender());
            existingParent.setBirthDate(parentDetails.getBirthDate());
            return ResponseEntity.ok(parentRepository.save(existingParent));
        })
        .orElse(ResponseEntity.notFound().build());
        }

    @DeleteMapping("/{id}")
    @Transactional
    public ResponseEntity<Void> deleteParent(@PathVariable Long id) {
        return parentRepository.findById(id)
            .map(parent -> {
                User userToDelete = parent.getUser();
                parentRepository.delete(parent);
                if (userToDelete != null) {
                    userRepository.delete(userToDelete);
                }
                return ResponseEntity.ok().<Void>build();
            })
            .orElse(ResponseEntity.notFound().build());
    }
}