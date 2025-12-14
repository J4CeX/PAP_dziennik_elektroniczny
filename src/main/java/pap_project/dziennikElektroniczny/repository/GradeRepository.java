package pap_project.dziennikElektroniczny.repository;

import pap_project.dziennikElektroniczny.entity.Grade;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import org.springframework.stereotype.Repository;

@Repository
public interface GradeRepository extends JpaRepository<Grade, Long> {
    List<Grade> findByNameContaining(String name);
}