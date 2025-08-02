# Geni Médicale - Système de Gestion de Clinique

## 🏥 Description

Geni Médicale est une application complète de gestion de clinique qui permet de suivre en temps réel et en toute aisance votre établissement de santé. Cette solution pragmatique offre une gestion efficace et optimale avec un processus digitalisé, apportant un gain considérable de temps et une marge d'erreur minimale.

## 🚀 Architecture

### Backend (Spring Boot + Java)
- **Framework** : Spring Boot 3.x
- **Base de données** : JPA/Hibernate
- **Sécurité** : Spring Security + JWT
- **API** : REST API
- **WebSocket** : Pour la messagerie temps réel

### Frontend (React + TypeScript)
- **Framework** : React 18 avec TypeScript
- **Styling** : Tailwind CSS
- **Routing** : React Router v6
- **State Management** : Context API
- **Build Tool** : Vite

## 📋 Fonctionnalités

### 👥 Gestion des Utilisateurs (Basée sur les Rôles)
- **Administrateur** : Accès complet au système
- **Médecin** : Accès aux dossiers médicaux et consultations
- **Secrétaire** : Gestion des rendez-vous et patients

### 🏥 Modules Disponibles
- 📋 Gestion des Patients
- 📅 Gestion des Rendez-vous
- 💬 Messagerie Interne
- 📊 Tableaux de Bord Adaptatifs
- 💊 Prescriptions
- 👤 Gestion des Utilisateurs

## 🛠️ Installation et Configuration

### Prérequis
- Node.js 18+
- Java 17+
- Maven 3.8+
- Base de données (PostgreSQL/MySQL)

### Installation Backend

```bash
cd back-end_gestion_clinique/gestion_clinic
mvn clean install
mvn spring-boot:run
```

Le backend sera accessible sur `http://localhost:8080`

### Installation Frontend

```bash
cd clinic-management-react
npm install
npm run dev
```

Le frontend sera accessible sur `http://localhost:5173`

## 🔐 Comptes de Démonstration

### Administrateur
- **Email** : admin@clinique.com
- **Mot de passe** : password
- **Accès** : Complet au système

### Médecin
- **Email** : doctor@clinique.com
- **Mot de passe** : password
- **Accès** : Dossiers médicaux, consultations

### Secrétaire
- **Email** : secretary@clinique.com
- **Mot de passe** : password
- **Accès** : Rendez-vous, patients

## 📁 Structure du Projet

```
gestion-clinique/
├── back-end_gestion_clinique/          # Backend Spring Boot
│   └── gestion_clinic/
│       ├── src/main/java/
│       │   └── com/groupe/gestion_clinic/
│       │       ├── controllers/        # Contrôleurs REST
│       │       ├── services/          # Logique métier
│       │       ├── model/             # Entités JPA
│       │       ├── repositories/      # Repositories JPA
│       │       ├── dto/               # Data Transfer Objects
│       │       ├── security/          # Configuration sécurité
│       │       └── exceptions/        # Gestion des exceptions
│       └── src/main/resources/
├── clinic-management-react/            # Frontend React
│   ├── src/
│   │   ├── components/               # Composants réutilisables
│   │   ├── pages/                   # Pages principales
│   │   ├── services/                # Services API
│   │   ├── context/                 # Context React
│   │   └── types/                   # Types TypeScript
│   └── public/
└── README.md
```

## 🔗 API Endpoints

### Authentification
- `POST /api/auth/login` - Connexion
- `POST /api/auth/logout` - Déconnexion
- `GET /api/auth/me` - Utilisateur actuel

### Patients
- `GET /api/patients` - Liste des patients
- `POST /api/patients` - Créer un patient
- `PUT /api/patients/{id}` - Modifier un patient
- `DELETE /api/patients/{id}` - Supprimer un patient

### Rendez-vous
- `GET /api/rendezvous` - Liste des rendez-vous
- `POST /api/rendezvous` - Créer un rendez-vous
- `PUT /api/rendezvous/{id}` - Modifier un rendez-vous
- `DELETE /api/rendezvous/{id}` - Supprimer un rendez-vous

### Messages
- `GET /api/chat/messages` - Liste des messages
- `POST /api/chat/send` - Envoyer un message
- `PUT /api/chat/messages/{id}/read` - Marquer comme lu

### Dashboard
- `GET /api/dashboard/stats` - Statistiques du tableau de bord

## 🗄️ Modèles de Données

### Utilisateur (Classe Parent)
```java
@Entity
@Inheritance(strategy = InheritanceType.SINGLE_TABLE)
@DiscriminatorColumn(name = "role")
public abstract class Utilisateur {
    private String nom;
    private String prenom;
    private String email;
    private String motDePasse;
}
```

### Patient
```java
@Entity
public class Patient {
    private String nom;
    private String prenom;
    private String email;
    private LocalDate dateNaissance;
    private String telephone;
    private String antecedents;
    private String allergies;
    @Embedded
    private Adresse adresse;
}
```

### Rendez-vous
```java
@Entity
public class Rendezvous {
    private LocalDateTime dateHeureDebut;
    private LocalDateTime dateHeureFin;
    private LocalDateTime dateAnnulation;
    private String motif;
    private String salle;
    private StatutRendezVous statut;
    @ManyToOne
    private Patient patient;
    @ManyToOne
    private Medecin medecin;
}
```

## 🔒 Sécurité

- Authentification JWT
- Autorisation basée sur les rôles
- Validation des données côté client et serveur
- Protection CSRF
- Chiffrement des mots de passe
- Sessions sécurisées

## 🚀 Déploiement

### Développement
```bash
# Backend
cd back-end_gestion_clinique/gestion_clinic
mvn spring-boot:run

# Frontend
cd clinic-management-react
npm run dev
```

### Production
```bash
# Backend
mvn clean package
java -jar target/gestion-clinic-1.0.0.jar

# Frontend
npm run build
```

## 🌟 Fonctionnalités Clés

### 🔐 Authentification et Autorisation
- Connexion sécurisée avec JWT
- Permissions basées sur les rôles
- Session persistante
- Déconnexion sécurisée

### 📱 Interface Responsive
- Design adaptatif mobile/desktop
- Navigation intuitive
- Composants réutilisables
- Expérience utilisateur optimisée

### 🔄 Intégration API Robuste
- Fallback automatique vers données mock
- Gestion d'erreurs centralisée
- Retry automatique
- Cache intelligent

### 📊 Tableaux de Bord Personnalisés
- Métriques adaptées au rôle utilisateur
- Graphiques et statistiques
- Actions rapides contextuelles
- Notifications en temps réel

## 📞 Support et Contact

- **Email** : contact@genimedicale.com
- **Support** : support@genimedicale.com
- **Démonstration** : demo@genimedicale.com

## 📄 Licence

© 2024 Geni Médicale. Tous droits réservés.

---

**Geni Médicale** - L'efficacité, le pragmatisme et la transparence au service de votre clinique.