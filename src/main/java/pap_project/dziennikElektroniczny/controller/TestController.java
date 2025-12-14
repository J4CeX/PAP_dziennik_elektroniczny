package pap_project.dziennikElektroniczny.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;
import pap_project.dziennikElektroniczny.entity.Test;
import pap_project.dziennikElektroniczny.repository.TestRepository;

@RestController
@RequestMapping("/api/tests")
public class TestController {
    private final TestRepository testRepository;

        public TestController(TestRepository testRepository) {
            this.testRepository = testRepository;
        }

        @GetMapping
        public List<Test> getAlltests() {
            return testRepository.findAll();
        }

        @GetMapping("/{id}")
        public ResponseEntity<Test> getTestById(@PathVariable Long id) {
            return testRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
        }

        @PostMapping
        public Test createTest(@RequestBody Test test) {
            return testRepository.save(test);
        }

        @PutMapping("/{id}")
        public ResponseEntity<Test> updateTest(@PathVariable Long id, @RequestBody Test testDetails) {
            return testRepository.findById(id)
            .map(existingTest -> {
                existingTest.setName(testDetails.getName());
                existingTest.setSubjectId(testDetails.getSubjectId());
                existingTest.setGroupId(testDetails.getGroupId());
                existingTest.setTestDate(testDetails.getTestDate());
                return ResponseEntity.ok(testRepository.save(existingTest));
            })
            .orElse(ResponseEntity.notFound().build());
            }

            @DeleteMapping("/{id}")
            public ResponseEntity<Void> deleteTest(@PathVariable Long id) {
                return testRepository.findById(id)
                .map(test -> {
                    testRepository.delete(test);
                    return ResponseEntity.ok().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
            }
}