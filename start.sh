#!/bin/bash

echo "🏥 Démarrage de Geni Médicale..."

# Couleurs pour les messages
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Fonction pour afficher les messages colorés
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

# Vérification des prérequis
print_status "Vérification des prérequis..."

# Vérifier Java
if ! command -v java &> /dev/null; then
    print_error "Java n'est pas installé. Veuillez installer Java 17+"
    exit 1
fi

# Vérifier Maven
if ! command -v mvn &> /dev/null; then
    print_error "Maven n'est pas installé. Veuillez installer Maven 3.8+"
    exit 1
fi

# Vérifier Node.js
if ! command -v node &> /dev/null; then
    print_error "Node.js n'est pas installé. Veuillez installer Node.js 18+"
    exit 1
fi

# Vérifier npm
if ! command -v npm &> /dev/null; then
    print_error "npm n'est pas installé. Veuillez installer npm"
    exit 1
fi

print_success "Tous les prérequis sont installés ✓"

# Démarrage du backend
print_status "Démarrage du backend Spring Boot..."
cd back-end_gestion_clinique/gestion_clinic

# Compilation et démarrage du backend en arrière-plan
mvn clean install -q
if [ $? -eq 0 ]; then
    print_success "Backend compilé avec succès"
    mvn spring-boot:run &
    BACKEND_PID=$!
    print_success "Backend démarré (PID: $BACKEND_PID) sur http://localhost:8080"
else
    print_error "Erreur lors de la compilation du backend"
    exit 1
fi

# Attendre que le backend soit prêt
print_status "Attente du démarrage complet du backend..."
sleep 10

# Retour au répertoire racine
cd ../..

# Démarrage du frontend
print_status "Démarrage du frontend React..."
cd clinic-management-react

# Installation des dépendances si nécessaire
if [ ! -d "node_modules" ]; then
    print_status "Installation des dépendances npm..."
    npm install
fi

# Démarrage du frontend
npm run dev &
FRONTEND_PID=$!
print_success "Frontend démarré (PID: $FRONTEND_PID) sur http://localhost:5173"

# Retour au répertoire racine
cd ..

echo ""
print_success "🎉 Geni Médicale est maintenant en cours d'exécution !"
echo ""
echo "📋 Informations de connexion :"
echo "   🌐 Frontend: http://localhost:5173"
echo "   🔧 Backend:  http://localhost:8080"
echo ""
echo "👥 Comptes de démonstration :"
echo "   👨‍💼 Admin:      admin@clinique.com / password"
echo "   👨‍⚕️ Médecin:    doctor@clinique.com / password"
echo "   👩‍💼 Secrétaire: secretary@clinique.com / password"
echo ""
echo "⚠️  Pour arrêter l'application, utilisez Ctrl+C"
echo ""

# Fonction de nettoyage lors de l'arrêt
cleanup() {
    print_warning "Arrêt de l'application..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    print_success "Application arrêtée"
    exit 0
}

# Capturer le signal d'interruption
trap cleanup SIGINT SIGTERM

# Attendre indéfiniment
wait