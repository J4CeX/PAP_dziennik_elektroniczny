package pap_project.dziennikElektroniczny.repository;

import pap_project.dziennikElektroniczny.entity.StudentParent;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import org.springframework.stereotype.Repository;

@Repository
public interface StudentParentRepository extends JpaRepository<StudentParent, Long> {
    List<StudentParent> findByNameContaining(String name);
}
