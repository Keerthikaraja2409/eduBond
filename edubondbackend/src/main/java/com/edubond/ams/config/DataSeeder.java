package com.edubond.ams.config;

import com.edubond.ams.entity.User;
import com.edubond.ams.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Create admin user if not exists
        if (!userRepository.existsByEmail("admin@edubond.com")) {
            User admin = new User();
            admin.setEmail("admin@edubond.com");
            admin.setPasswordHash(passwordEncoder.encode("admin123"));
            admin.setFirstName("Admin");
            admin.setLastName("User");
            admin.setUserType(User.UserType.ADMIN);
            admin.setIsVerified(true);
            admin.setIsActive(true);
            
            userRepository.save(admin);
            System.out.println("Admin user created: admin@edubond.com / admin123");
        }
    }
}