package com.edubond.ams.repository;

import com.edubond.ams.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    boolean existsByEmail(String email);
    
    @Query("SELECT u FROM User u WHERE u.userType != 'ADMIN' AND u.isActive = true AND " +
           "(:userType IS NULL OR u.userType = :userType) AND " +
           "(:name IS NULL OR LOWER(CONCAT(u.firstName, ' ', u.lastName)) LIKE LOWER(CONCAT('%', :name, '%')))")
    Page<User> findUsersWithFilters(@Param("userType") User.UserType userType, 
                                   @Param("name") String name, 
                                   Pageable pageable);
}