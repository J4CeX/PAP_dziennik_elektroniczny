package pap_project.dziennikElektroniczny.repository;

import pap_project.dziennikElektroniczny.entity.Teacher;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import org.springframework.stereotype.Repository;

@Repository
public interface TeacherRepository extends JpaRepository<Teacher, Long> {
    List<Teacher> findByNameContaining(String name);
}