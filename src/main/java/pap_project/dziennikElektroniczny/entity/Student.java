package pap_project.dziennikElektroniczny.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Data
@Table(name = "students")
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "student_id")
    private Long id;
    @Column(name = "group_id")
    private Long groupId;
    
    private String name;
    private String surname;
    private String gender;
    @Column(name = "birth_date")
    private LocalDate birthDate;
    @Column(name = "admission_date")
    private LocalDate admissionDate;
}