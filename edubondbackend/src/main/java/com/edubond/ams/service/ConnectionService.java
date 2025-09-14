package com.edubond.ams.service;

import com.edubond.ams.entity.Connection;
import com.edubond.ams.entity.User;
import com.edubond.ams.repository.ConnectionRepository;
import com.edubond.ams.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ConnectionService {
    private final ConnectionRepository connectionRepository;
    private final UserRepository userRepository;

    @Transactional
    public Connection sendConnectionRequest(Long senderId, Long receiverId) {
        User sender = userRepository.findById(senderId)
                .orElseThrow(() -> new RuntimeException("Sender not found"));
        User receiver = userRepository.findById(receiverId)
                .orElseThrow(() -> new RuntimeException("Receiver not found"));

        if (connectionRepository.findBySenderAndReceiver(sender, receiver).isPresent() ||
            connectionRepository.findBySenderAndReceiver(receiver, sender).isPresent()) {
            throw new RuntimeException("Connection request already exists");
        }

        Connection connection = new Connection();
        connection.setSender(sender);
        connection.setReceiver(receiver);
        connection.setStatus(Connection.ConnectionStatus.PENDING);

        return connectionRepository.save(connection);
    }

    @Transactional
    public Connection acceptConnectionRequest(Long connectionId) {
        Connection connection = connectionRepository.findById(connectionId)
                .orElseThrow(() -> new RuntimeException("Connection request not found"));

        connection.setStatus(Connection.ConnectionStatus.ACCEPTED);
        return connectionRepository.save(connection);
    }

    @Transactional
    public void rejectConnectionRequest(Long connectionId) {
        Connection connection = connectionRepository.findById(connectionId)
                .orElseThrow(() -> new RuntimeException("Connection request not found"));

        connection.setStatus(Connection.ConnectionStatus.REJECTED);
        connectionRepository.save(connection);
    }

    public List<Connection> getAcceptedConnections(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return connectionRepository.findByUserAndStatus(user, Connection.ConnectionStatus.ACCEPTED);
    }

    public List<Connection> getPendingRequests(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return connectionRepository.findPendingRequestsForUser(user);
    }

    public List<Connection> getSentRequests(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return connectionRepository.findSentRequestsByUser(user);
    }
}