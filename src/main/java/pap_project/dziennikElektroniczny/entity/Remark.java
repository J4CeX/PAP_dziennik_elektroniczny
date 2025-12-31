package pap_project.dziennikElektroniczny.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Data
@Table(name = "remarks")
public class Remark {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "remark_id")
    private Long id;

    @ManyToOne
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    @ManyToOne
    @JoinColumn(name = "teacher_id", nullable = false)
    private Teacher teacher;

    @ManyToOne
    @JoinColumn(name = "subject_id") // Powiązanie z przedmiotem
    private Subject subject;

    @Column(nullable = false)
    private String type; // "Pozytywna" lub "Negatywna"

    @Column(nullable = false)
    private String description;

    @Column(nullable = false)
    private LocalDate date = LocalDate.now();
}