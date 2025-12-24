package pap_project.dziennikElektroniczny.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;
import pap_project.dziennikElektroniczny.entity.School;
import pap_project.dziennikElektroniczny.repository.SchoolRepository;

@RestController
@RequestMapping("/api/schools")
public class SchoolController {
    private final SchoolRepository schoolRepository;

    public SchoolController(SchoolRepository schooldRepository) {
        this.schoolRepository = schooldRepository;
    }

    @GetMapping
    public List<School> getAllSchools() {
        return schoolRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<School> getSchoolById(@PathVariable Long id) {
        return schoolRepository.findById(id)
        .map(ResponseEntity::ok)
        .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public School createSchool(@RequestBody School school) {
        return schoolRepository.save(school);
    }

    @PutMapping("/{id}")
    public ResponseEntity<School> updateSchool(@PathVariable Long id, @RequestBody School schoolDetails) {
        return schoolRepository.findById(id)
        .map(existingSchool -> {
            existingSchool.setName(schoolDetails.getName());
            existingSchool.setPrincipal(schoolDetails.getPrincipal());
            existingSchool.setAddress(schoolDetails.getAddress());
            return ResponseEntity.ok(schoolRepository.save(existingSchool));
        })
        .orElse(ResponseEntity.notFound().build());
    }
}
