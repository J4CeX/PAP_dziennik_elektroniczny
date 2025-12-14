package pap_project.dziennikElektroniczny.repository;

import pap_project.dziennikElektroniczny.entity.Subject;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import org.springframework.stereotype.Repository;

@Repository
public interface SubjectRepository extends JpaRepository<Subject, Long> {
    List<Subject> findByNameContaining(String name);
}