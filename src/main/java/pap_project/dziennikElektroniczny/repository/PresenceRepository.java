package pap_project.dziennikElektroniczny.repository;

import pap_project.dziennikElektroniczny.entity.Presence;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PresenceRepository extends JpaRepository<Presence, Long> {
    List<Presence> findByStudentIdAndSubjectId(Long studentId, Long subjectId);
    List<Presence> findBySubjectIdAndDate(Long subjectId, java.time.LocalDate date);
    List<Presence> findByStudentIdAndDate(Long studentId, java.time.LocalDate date);
    java.util.Optional<Presence> findByStudentIdAndSubjectIdAndDate(Long studentId, Long subjectId, java.time.LocalDate date);
}
