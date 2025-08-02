# Gestion de Clinique Médicale

Une application web complète pour la gestion d'une clinique médicale, développée avec React et Tailwind CSS.

## Fonctionnalités

- **Gestion des patients** : Création, modification et suivi des dossiers patients
- **Gestion des rendez-vous** : Calendrier interactif pour la planification des rendez-vous
- **Tableaux de bord personnalisés** : Pour administrateurs, médecins et secrétaires
- **Messagerie interne** : Communication en temps réel entre le personnel
- **Système d'authentification** : Avec différents niveaux d'accès selon les rôles
- **Interface responsive** : Adaptée à tous les appareils

## Technologies utilisées

- **Frontend** : React, TypeScript, Tailwind CSS
- **Routing** : React Router
- **Calendrier** : FullCalendar
- **Formulaires** : React Hook Form
- **Tableaux** : TanStack Table
- **PDF** : React PDF
- **Communication en temps réel** : Socket.io

## Structure du projet

```
src/
├── components/         # Composants réutilisables
│   ├── dashboard/      # Composants spécifiques au tableau de bord
│   ├── layout/         # Composants de mise en page (Header, Footer, Sidebar)
│   ├── patients/       # Composants liés aux patients
│   ├── appointments/   # Composants liés aux rendez-vous
│   ├── chat/           # Composants de messagerie
│   ├── medical/        # Composants médicaux
│   ├── pharmacy/       # Composants liés à la pharmacie
│   ├── laboratory/     # Composants liés au laboratoire
│   ├── billing/        # Composants de facturation
│   └── ui/             # Composants UI génériques
├── context/            # Contextes React (auth, etc.)
├── hooks/              # Hooks personnalisés
├── pages/              # Pages de l'application
├── services/           # Services (API, etc.)
├── types/              # Types TypeScript
└── utils/              # Fonctions utilitaires
```

## Modules disponibles

- Gestion des patients
- Consultations
- Hospitalisations
- Accouchements
- Naissances
- Sorties patients
- Rendez-vous
- File d'attente
- Dossiers médicaux
- Gestion des stocks
- Gestion des produits
- Ventes
- Commandes et fournisseurs
- Résultats laboratoire et radiologie
- Assurances
- Gestion des lits
- Approvisionnements pharmacie et laboratoire

## Installation

1. Cloner le dépôt
   ```bash
   git clone https://github.com/votre-nom/clinique-medicale.git
   cd clinique-medicale
   ```

2. Installer les dépendances
   ```bash
   npm install
   ```

3. Lancer l'application en mode développement
   ```bash
   npm run dev
   ```

## Comptes de démonstration

- **Admin** : admin@clinique.com / password
- **Médecin** : doctor@clinique.com / password
- **Secrétaire** : secretary@clinique.com / password

## Captures d'écran

![Dashboard](https://placehold.co/600x400/e6f2ff/2563eb?text=Dashboard)
![Patients](https://placehold.co/600x400/e6f2ff/2563eb?text=Patients)
![Rendez-vous](https://placehold.co/600x400/e6f2ff/2563eb?text=Rendez-vous)
![Chat](https://placehold.co/600x400/e6f2ff/2563eb?text=Chat)

## Licence

Ce projet est sous licence MIT.