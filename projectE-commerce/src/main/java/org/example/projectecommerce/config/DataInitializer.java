package org.example.projectecommerce.config;

import org.example.projectecommerce.entity.Role;
import org.example.projectecommerce.entity.User;
import org.example.projectecommerce.repository.RoleRepository;
import org.example.projectecommerce.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Set;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(UserRepository userRepository,
                                   RoleRepository roleRepository,
                                   PasswordEncoder passwordEncoder) {
        return args -> {
            /*
            // ----- Création des rôles -----
            Role superAdminRole = roleRepository.findByName("SUPERADMIN")
                    .orElseGet(() -> {
                        Role r = new Role();
                        r.setName("SUPERADMIN");
                        return roleRepository.save(r);
                    });

            Role adminRole = roleRepository.findByName("ADMIN")
                    .orElseGet(() -> {
                        Role r = new Role();
                        r.setName("ADMIN");
                        return roleRepository.save(r);
                    });

            Role clientRole = roleRepository.findByName("CLIENT")
                    .orElseGet(() -> {
                        Role r = new Role();
                        r.setName("CLIENT");
                        return roleRepository.save(r);
                    });

            // ----- Création du SuperAdmin (si inexistant) -----
            if (!userRepository.findByEmail("superadmin@example.com").isPresent()) {
                User superAdmin = new User();
                superAdmin.setFirstName("Super");
                superAdmin.setLastName("Admin");
                superAdmin.setEmail("superadmin@example.com");
                superAdmin.setPassword(passwordEncoder.encode("superadmin123"));
                superAdmin.setEnabled(true);
                superAdmin.setRoles(Set.of(superAdminRole));
                userRepository.save(superAdmin);
            }

             */
        };
    }
}