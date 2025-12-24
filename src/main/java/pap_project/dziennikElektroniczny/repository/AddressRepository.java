package pap_project.dziennikElektroniczny.repository;

import pap_project.dziennikElektroniczny.entity.Address;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AddressRepository extends JpaRepository<Address, Long> {
}
