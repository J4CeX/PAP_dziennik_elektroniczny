package pap_project.dziennikElektroniczny.repository;

import pap_project.dziennikElektroniczny.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
}