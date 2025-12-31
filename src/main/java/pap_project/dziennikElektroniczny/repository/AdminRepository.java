package pap_project.dziennikElektroniczny.repository;

import pap_project.dziennikElektroniczny.entity.Admin;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AdminRepository extends JpaRepository<Admin, Long> {
}
