package org.example.projectecommerce.service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendVerificationEmail(String to, String token) throws MessagingException {
        String subject = "Vérifiez votre compte";
        String confirmationUrl = "http://localhost:3000/verify-email?token=" + token;
        String message = "<h3>Bienvenue !</h3><p>Cliquez sur ce lien pour activer votre compte :<br>" +
                "<a href=\"" + confirmationUrl + "\">Activer mon compte</a></p>";

        MimeMessage mimeMessage = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, true, "UTF-8");
        helper.setTo(to);
        helper.setSubject(subject);
        helper.setText(message, true);
        mailSender.send(mimeMessage);
    }

    public void sendPasswordResetEmail(String to, String token) throws MessagingException {
        String subject = "Réinitialisation de mot de passe";
        String resetUrl = "http://localhost:3000/reset-password?token=" + token;
        String message = "<h3>Réinitialisation de mot de passe</h3><p>Cliquez sur ce lien :<br>" +
                "<a href=\"" + resetUrl + "\">Réinitialiser</a></p>";

        MimeMessage mimeMessage = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, true, "UTF-8");
        helper.setTo(to);
        helper.setSubject(subject);
        helper.setText(message, true);
        mailSender.send(mimeMessage);
    }
}