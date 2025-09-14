package com.edubond.ams.repository;

import com.edubond.ams.entity.Connection;
import com.edubond.ams.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ConnectionRepository extends JpaRepository<Connection, Long> {
    Optional<Connection> findBySenderAndReceiver(User sender, User receiver);
    
    @Query("SELECT c FROM Connection c WHERE (c.sender = :user OR c.receiver = :user) AND c.status = :status")
    List<Connection> findByUserAndStatus(@Param("user") User user, @Param("status") Connection.ConnectionStatus status);
    
    @Query("SELECT c FROM Connection c WHERE c.receiver = :user AND c.status = 'PENDING'")
    List<Connection> findPendingRequestsForUser(@Param("user") User user);
    
    @Query("SELECT c FROM Connection c WHERE c.sender = :user AND c.status = 'PENDING'")
    List<Connection> findSentRequestsByUser(@Param("user") User user);
}