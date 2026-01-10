package pap_project.dziennikElektroniczny.repository;

import pap_project.dziennikElektroniczny.entity.Presence;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PresenceRepository extends JpaRepository<Presence, Long> {
    List<Presence> findByStudentId(Long studentId);
}
