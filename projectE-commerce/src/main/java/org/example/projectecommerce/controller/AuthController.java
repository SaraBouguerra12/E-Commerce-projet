package org.example.projectecommerce.controller;

import org.example.projectecommerce.dto.AuthRequest;
import org.example.projectecommerce.dto.AuthResponse;
import org.example.projectecommerce.dto.RegisterRequest;
import org.example.projectecommerce.entity.Role;
import org.example.projectecommerce.entity.User;
import org.example.projectecommerce.repository.RoleRepository;
import org.example.projectecommerce.repository.UserRepository;
import org.example.projectecommerce.security.JwtUtil;
import org.example.projectecommerce.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private EmailService emailService;

    // ------------- Connexion par email -------------
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest request) {
        try {
            Authentication auth = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
            );

            List<String> roles = auth.getAuthorities().stream()
                    .map(GrantedAuthority::getAuthority)
                    .map(r -> r.replace("ROLE_", ""))
                    .collect(Collectors.toList());

            // Récupération de l'email depuis le principal
            String email = auth.getName();
            String token = jwtUtil.generateToken(email, roles);
            return ResponseEntity.ok(new AuthResponse(token, email, roles));
        } catch (BadCredentialsException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Identifiants incorrects"));
        }
    }

    // ------------- Inscription client (avec envoi mail de vérification) -------------
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        // Vérifier si l'email existe déjà
        if (userRepository.existsByEmail(request.getEmail())) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Cet email est déjà utilisé"));
        }

        // Création de l'utilisateur
        User user = new User();
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        // Rôle CLIENT par défaut
        Role clientRole = roleRepository.findByName("CLIENT")
                .orElseGet(() -> {
                    Role r = new Role();
                    r.setName("CLIENT");
                    return roleRepository.save(r);
                });
        user.setRoles(Set.of(clientRole));

        // Génération du token de vérification email
        String verificationToken = UUID.randomUUID().toString();
        user.setVerificationToken(verificationToken);
        user.setEnabled(false); // compte inactif tant que non vérifié

        userRepository.save(user);

        // Envoi du mail de vérification (de façon asynchrone)
        new Thread(() -> {
            try {
                emailService.sendVerificationEmail(user.getEmail(), verificationToken);
            } catch (Exception e) {
                e.printStackTrace(); // logger serait mieux
            }
        }).start();

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("message", "Compte créé avec succès. Veuillez vérifier votre email pour activer votre compte."));
    }

    // ------------- Vérification de l'email -------------
    @GetMapping("/verify-email")
    public ResponseEntity<?> verifyEmail(@RequestParam("token") String token) {
        User user = userRepository.findByVerificationToken(token)
                .orElse(null);
        if (user == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Lien de vérification invalide."));
        }
        user.setEnabled(true);
        user.setVerificationToken(null); // on supprime le token après usage
        userRepository.save(user);
        return ResponseEntity.ok(Map.of("message", "Email vérifié avec succès. Vous pouvez maintenant vous connecter."));
    }

    // ------------- Mot de passe oublié (envoi token) -------------
    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestParam("email") String email) {
        User user = userRepository.findByEmail(email).orElse(null);
        if (user == null) {
            // Pour ne pas divulguer d'information, on renvoie toujours un message positif
            return ResponseEntity.ok(Map.of("message", "Si un compte existe, un email de réinitialisation vient d'être envoyé."));
        }
        String resetToken = UUID.randomUUID().toString();
        user.setResetToken(resetToken);
        user.setResetTokenExpiry(LocalDateTime.now().plusHours(1)); // expire dans 1 heure
        userRepository.save(user);

        // Envoi du mail de réinitialisation
        new Thread(() -> {
            try {
                emailService.sendPasswordResetEmail(user.getEmail(), resetToken);
            } catch (Exception e) {
                e.printStackTrace();
            }
        }).start();

        return ResponseEntity.ok(Map.of("message", "Si un compte existe, un email de réinitialisation vient d'être envoyé."));
    }

    // ------------- Réinitialisation du mot de passe avec le token -------------
    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestParam("token") String token,
                                           @RequestParam("newPassword") String newPassword) {
        User user = userRepository.findByResetToken(token).orElse(null);
        if (user == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Lien de réinitialisation invalide."));
        }
        if (user.getResetTokenExpiry() != null && user.getResetTokenExpiry().isBefore(LocalDateTime.now())) {
            return ResponseEntity.badRequest().body(Map.of("error", "Le lien a expiré. Veuillez refaire une demande."));
        }
        user.setPassword(passwordEncoder.encode(newPassword));
        user.setResetToken(null);
        user.setResetTokenExpiry(null);
        userRepository.save(user);
        return ResponseEntity.ok(Map.of("message", "Mot de passe modifié avec succès. Vous pouvez vous connecter."));
    }
}