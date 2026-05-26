package org.example.projectecommerce.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;

@Component
public class JwtFilter extends OncePerRequestFilter {

    @Autowired
    private JwtUtil jwtUtil;

    @Override

    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {
        System.out.println("======================================");
        System.out.println(">>> JwtFilter intercepte : " + request.getMethod() + " " + request.getRequestURI());

        String header = request.getHeader("Authorization");
        System.out.println("    Authorization header : " + header);

        if (header != null && header.startsWith("Bearer ")) {
            String token = header.substring(7);
            System.out.println("    Token extrait : " + token.substring(0, Math.min(30, token.length())) + "...");
            System.out.println("    Token valide ? " + jwtUtil.isTokenValid(token));

            if (jwtUtil.isTokenValid(token)) {
                String username = jwtUtil.extractUsername(token);
                List<String> roles = jwtUtil.extractRoles(token);
                System.out.println("    Username extrait : " + username);
                System.out.println("    Roles extraits : " + roles);

                List<SimpleGrantedAuthority> authorities = roles.stream()
                        .map(r -> new SimpleGrantedAuthority("ROLE_" + r))
                        .collect(Collectors.toList());

                UsernamePasswordAuthenticationToken auth =
                        new UsernamePasswordAuthenticationToken(username, null, authorities);
                SecurityContextHolder.getContext().setAuthentication(auth);
                System.out.println("    Authentication set in SecurityContext");
            } else {
                System.out.println("    Token INVALIDE");
            }
        } else {
            System.out.println("    Aucun header Authorization trouvé");
        }
        System.out.println("======================================");

        filterChain.doFilter(request, response);
    }
}
