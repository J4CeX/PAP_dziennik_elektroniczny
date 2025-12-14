package pap_project.dziennikElektroniczny.repository;

import pap_project.dziennikElektroniczny.entity.Group;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import org.springframework.stereotype.Repository;

@Repository
public interface GroupRepository extends JpaRepository<Group, Long> {
    List<Group> findByNameContaining(String name);
}