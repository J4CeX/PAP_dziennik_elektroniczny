package pap_project.dziennikElektroniczny.repository;

import pap_project.dziennikElektroniczny.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import org.springframework.stereotype.Repository;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
    List<Student> findByNameContaining(String name);
}