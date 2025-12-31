package pap_project.dziennikElektroniczny.repository;

import pap_project.dziennikElektroniczny.entity.School;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SchoolRepository extends JpaRepository<School, Long> {
}
