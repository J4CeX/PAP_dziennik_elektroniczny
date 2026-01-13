package pap_project.dziennikElektroniczny.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.List;
import pap_project.dziennikElektroniczny.entity.User;
import pap_project.dziennikElektroniczny.repository.UserRepository;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserController(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @GetMapping
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        return userRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> createUser(@RequestBody User user) {
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            return ResponseEntity.status(409).body("User with this email already exists");
        }

        user.setId(null);

        List<String> allowedRoles = List.of("Admin", "Teacher", "Parent", "Student");
        if (!allowedRoles.contains(user.getRole())) {
            return ResponseEntity.badRequest().body("Invalid role. Allowed: " + allowedRoles);
        }

        String encodedPassword = passwordEncoder.encode(user.getPassword());
        user.setPassword(encodedPassword);
        return ResponseEntity.ok(userRepository.save(user));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateUser(@PathVariable Long id, @RequestBody User userDetails) {
        return userRepository.findById(id)
            .map(existingUser -> {
                // Jeśli e-mail przyszedł w żądaniu, zaktualizuj go
                if (userDetails.getEmail() != null) {
                    existingUser.setEmail(userDetails.getEmail());
                }
                // Jeśli hasło przyszło, zahashuj je i zapisz
                if (userDetails.getPassword() != null && !userDetails.getPassword().isEmpty()) {
                    existingUser.setPassword(passwordEncoder.encode(userDetails.getPassword()));
                }
                // Jeśli rola przyszła, zaktualizuj ją
                if (userDetails.getRole() != null) {
                    existingUser.setRole(userDetails.getRole());
                }

                return ResponseEntity.ok((Object) userRepository.save(existingUser));
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginDetails) {
        return userRepository.findByEmail(loginDetails.getEmail())
            .map(user -> {
                if (passwordEncoder.matches(loginDetails.getPassword(), user.getPassword())) {
                    return ResponseEntity.ok("Login successful! Role: " + user.getRole());
                } else {
                    return ResponseEntity.status(401).body("Invalid email or password");
                }
            })
            .orElse(ResponseEntity.status(401).body("Invalid email or password"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        if (!userRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        userRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
