🛒 E-commerce fullstack | Spring Boot 4 + React 19 | JWT Auth | MySQL | Panier & Commandes
# 🛒 TempoZen E-Commerce

[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.0-6DB33F?logo=springboot)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?logo=mysql)](https://www.mysql.com)
[![JWT](https://img.shields.io/badge/Auth-JWT-000000?logo=jsonwebtokens)](https://jwt.io)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap)](https://getbootstrap.com)

**Application e-commerce fullstack** avec backend Spring Boot 4, frontend React 19, authentification JWT, gestion de panier et commandes.

---

## ✨ Fonctionnalités

### 👤 Gestion des utilisateurs
- **3 rôles** : SuperAdmin, Admin, Client
- Inscription avec **vérification email**
- Connexion par **email + mot de passe**
- **Mot de passe oublié** avec réinitialisation par email
- **JWT stateless** avec expiration configurable

### 🛍️ Catalogue produits
- Consultation publique des produits
- Filtrage par catégorie
- Détail produit

### 🛒 Panier
- Panier **invité** (localStorage) et **connecté** (base de données)
- Ajout / Suppression / Modification quantité
- Fusion du panier invité après connexion

### 📦 Commandes
- Création de commande depuis le panier
- Suivi des commandes par utilisateur

### 🔐 Administration
- **Admin** : Gestion des produits, catégories, fournisseurs
- **SuperAdmin** : Gestion des utilisateurs + droits Admin

---

## 🏗️ Architecture
┌─────────────────────────────────────────────────┐
│ Frontend │
│ React 19 + Bootstrap 5 │
│ Port : 3000 │
└──────────────────┬──────────────────────────────┘
│ REST API (Axios)
│ JWT Bearer Token
┌──────────────────▼──────────────────────────────┐
│ Backend │
│ Spring Boot 4 + Spring Security │
│ Port : 8080 │
│ ┌─────────────────────────────────────────────┐│
│ │ Controllers → Services → Repositories ││
│ │ → JPA/Hibernate → MySQL ││
│ └─────────────────────────────────────────────┘│
└──────────────────┬──────────────────────────────┘
│
┌──────────────────▼──────────────────────────────┐
│ Base de données │
│ MySQL / MariaDB │
│ Port : 3306 │
└─────────────────────────────────────────────────┘


---

## 🚀 Installation rapide

### Prérequis
- **Java 17** ou supérieur
- **Node.js 18** ou supérieur
- **MySQL** (ou XAMPP)
- **Maven** (inclus via Maven Wrapper)

### Backend (Spring Boot)

```bash
cd projectE-commerce

# Modifier application.properties avec vos identifiants MySQL
# spring.datasource.url=jdbc:mysql://localhost:3306/ecommerce?createDatabaseIfNotExist=true
# spring.datasource.username=root
# spring.datasource.password=

./mvnw spring-boot:run

 ### Base de données
-- Les tables sont créées automatiquement par Hibernate
-- Insérer les rôles
INSERT INTO role (name) VALUES ('SUPERADMIN'), ('ADMIN'), ('CLIENT');

-- Créer un SuperAdmin (mot de passe : Admin123!)
INSERT INTO users (first_name, last_name, email, password, enabled) 
VALUES ('Super', 'Admin', 'admin@example.com', 
'$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', true);

INSERT INTO user_roles (user_id, role_id) VALUES (1, 1);

📁 Structure du projet
ProjectFEe-commerce-main/
│
├── projectE-commerce/          # Backend Spring Boot
│   ├── src/main/java/org/example/projectecommerce/
│   │   ├── config/             # SecurityConfig, WebConfig, DataInitializer
│   │   ├── controller/         # AuthController, ProductController, CartController...
│   │   ├── dto/                # LoginRequest, RegisterRequest, AuthResponse...
│   │   ├── entity/             # User, Product, Category, Supplier, Cart, Order...
│   │   ├── repository/         # Interfaces JPA
│   │   ├── security/           # JwtFilter, JwtUtil, UserDetailsService
│   │   └── service/            # EmailService
│   └── src/main/resources/
│       └── application.properties
│
├── ecommerce-frontend/          # Frontend React
│   └── src/
│       ├── components/         # ProductCard, ProductList, Cart, Admin...
│       ├── contexts/           # AuthContext, CartContext
│       ├── services/           # AuthService, ProductService, CartService...
│       └── App.js
│
└── .gitignore

🛠️ Stack technique
Technologie	Version
Spring Boot	4.0.5
Spring Security	7.0
Hibernate	7.2
React	19
React Router	7
Bootstrap	5.3
Axios	1.14
MySQL	8.0 / MariaDB 10.4
JWT (jjwt)	0.11
Lombok	1.18
📝 Licence
Ce projet est sous licence MIT. Voir le fichier LICENSE pour plus de détails. 
