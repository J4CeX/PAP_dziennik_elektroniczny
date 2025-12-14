package pap_project.dziennikElektroniczny.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class StudentParent {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "sp_id")
    private Long id;
    @Column(name = "parent_id")
    private Long parentID;
    @Column(name = "student_id")
    private Long studentID;
}