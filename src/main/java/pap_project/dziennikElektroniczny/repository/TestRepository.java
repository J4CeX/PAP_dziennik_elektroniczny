package pap_project.dziennikElektroniczny.repository;

import pap_project.dziennikElektroniczny.entity.Test;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TestRepository extends JpaRepository<Test, Long> {
}