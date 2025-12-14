package pap_project.dziennikElektroniczny.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Data
public class Subject {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "subject_id")
    private Long id;
    @Column(name = "lesson_id")
    private Long lessonId;
    @Column(name = "teacher_id")
    private Long teacherId;
    @Column(name = "group_id")
    private Long groupId;
}