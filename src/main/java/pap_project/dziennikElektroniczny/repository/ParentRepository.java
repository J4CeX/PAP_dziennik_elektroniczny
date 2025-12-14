package pap_project.dziennikElektroniczny.repository;

import pap_project.dziennikElektroniczny.entity.Parent;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import org.springframework.stereotype.Repository;

@Repository
public interface ParentRepository extends JpaRepository<Parent, Long> {
    List<Parent> findByNameContaining(String name);
}
