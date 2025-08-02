import { Link } from 'react-router-dom';

const Features = () => {
  const features = [
    {
      title: "Gestion des patients",
      description: "Création, modification et suivi des dossiers patients avec antécédents médicaux complets.",
      icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
      details: [
        "Dossiers patients complets avec historique médical",
        "Gestion des antécédents familiaux et personnels",
        "Suivi des allergies et contre-indications",
        "Photos et documents attachés",
        "Recherche avancée et filtres"
      ]
    },
    {
      title: "Gestion des rendez-vous",
      description: "Calendrier interactif pour la planification des rendez-vous avec rappels automatiques.",
      icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
      details: [
        "Calendrier interactif avec vue mensuelle, hebdomadaire et quotidienne",
        "Rappels automatiques par SMS et email",
        "Gestion des créneaux disponibles",
        "Réservation en ligne pour les patients",
        "Gestion des annulations et reports"
      ]
    },
    {
      title: "Tableaux de bord personnalisés",
      description: "Pour administrateurs, médecins et secrétaires avec statistiques en temps réel.",
      icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
      details: [
        "Dashboard administrateur avec vue d'ensemble complète",
        "Interface médecin avec accès aux dossiers patients",
        "Tableau de bord secrétaire pour la gestion des RDV",
        "Statistiques en temps réel et rapports",
        "Widgets personnalisables selon les besoins"
      ]
    },
    {
      title: "Messagerie interne",
      description: "Communication en temps réel entre le personnel avec notifications instantanées.",
      icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
      details: [
        "Chat en temps réel entre le personnel",
        "Notifications push instantanées",
        "Groupes de discussion par service",
        "Partage de fichiers et documents",
        "Historique des conversations"
      ]
    },
    {
      title: "Gestion des stocks",
      description: "Suivi de l'inventaire des médicaments et fournitures avec alertes.",
      icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
      details: [
        "Inventaire en temps réel des médicaments",
        "Alertes de stock faible automatiques",
        "Gestion des dates d'expiration",
        "Suivi des mouvements de stock",
        "Rapports de consommation"
      ]
    },
    {
      title: "Facturation et paiements",
      description: "Système complet de facturation avec suivi des paiements.",
      icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
      details: [
        "Génération automatique de factures",
        "Suivi des paiements et impayés",
        "Intégration avec les assurances",
        "Devis et estimations",
        "Rapports financiers détaillés"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-blue-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2 no-underline">
            <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M4.8 2.3A.3.3 0 105 2H4a2 2 0 00-2 2v5a6 6 0 006 6v0a6 6 0 006-6V4a2 2 0 00-2-2h-1a.2.2 0 10.3.3"></path>
              <path d="M8 15v1a6 6 0 006 6v0a6 6 0 006-6v-4"></path>
              <circle cx="20" cy="10" r="2"></circle>
            </svg>
            <span className="text-2xl font-bold text-blue-600">Genie Care</span>
          </Link>
          <nav className="flex space-x-6">
            <Link to="/" className="text-blue-600 hover:text-blue-800 no-underline">Accueil</Link>
            <Link to="/login" className="text-blue-600 hover:text-blue-800 no-underline">Connexion</Link>
            <Link to="/trial" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 no-underline">Essai gratuit</Link>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-blue-600 mb-4">Fonctionnalités complètes</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez toutes les fonctionnalités de Genie Care pour une gestion optimale de votre clinique
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-8">
              <div className="flex items-center mb-6">
                <div className="bg-blue-100 rounded-lg p-3 mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </div>
              
              <ul className="space-y-3">
                {feature.details.map((detail, detailIndex) => (
                  <li key={detailIndex} className="flex items-start">
                    <svg className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/trial" className="px-8 py-3 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-700 transition-colors no-underline">
            Commencer l'essai gratuit
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Features;