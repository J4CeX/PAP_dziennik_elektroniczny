package pap_project.dziennikElektroniczny.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Data
public class Teacher {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "teacher_id")
    private Long id;
    @Column(name = "group_id")
    private Long groupId;

    private String name;
    private String surname;
    private String gender;
    @Column(name = "birth_date")
    private LocalDate birthDate;

    private String degree;
}