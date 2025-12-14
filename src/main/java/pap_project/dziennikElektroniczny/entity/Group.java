package pap_project.dziennikElektroniczny.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Data
public class Group {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "group_id")
    private Long id;
    @Column(name = "group_sign")
    private String groupSign;
    @Column(name = "group_number")
    private Integer groupNumber;
    @Column(name = "class_tutor_id")
    private Integer classTutorId;
    @Column(name = "establishment_date")
    private LocalDate establishmentDate;
    @Column(name = "graduation_date")
    private LocalDate graduationDate;
}
