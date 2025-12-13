package pap_project.dziennikElektroniczny.repository;

import pap_project.dziennikElektroniczny.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {
    //List<Student> findById(Long id);
}