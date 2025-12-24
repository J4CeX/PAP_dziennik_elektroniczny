package pap_project.dziennikElektroniczny.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "addresses")
public class Address {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "address_id")
    private Long id;

    @Column(nullable = false)
    private String city;

    @Column(nullable = false)
    private String city_code;

    @Column(nullable = false)
    private String street;

    @Column(nullable = false)
    private Integer department_id;
}
