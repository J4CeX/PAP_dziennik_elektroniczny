package pap_project.dziennikElektroniczny.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Remark {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "remark_id")
    private Long id;
    @Column(name = "student_id")
    private Long studentId;
    @Column(name = "teacher_id")
    private Long teacherId;
    private String description;
}