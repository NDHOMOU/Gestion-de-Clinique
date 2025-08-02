import { Link } from 'react-router-dom';

const Product = () => {
  const modules = [
    {
      name: "Module Patients",
      description: "Gestion complète des dossiers patients",
      features: ["Création de dossiers", "Historique médical", "Antécédents", "Documents attachés"]
    },
    {
      name: "Module Consultations",
      description: "Suivi des consultations médicales",
      features: ["Prise de notes", "Diagnostics", "Prescriptions", "Examens complémentaires"]
    },
    {
      name: "Module Hospitalisations",
      description: "Gestion des séjours hospitaliers",
      features: ["Admissions", "Suivi des lits", "Soins infirmiers", "Sorties"]
    },
    {
      name: "Module Pharmacie",
      description: "Gestion de la pharmacie interne",
      features: ["Stock médicaments", "Dispensation", "Inventaire", "Commandes"]
    },
    {
      name: "Module Laboratoire",
      description: "Gestion des analyses de laboratoire",
      features: ["Prélèvements", "Analyses", "Résultats", "Rapports"]
    },
    {
      name: "Module Facturation",
      description: "Système de facturation intégré",
      features: ["Factures automatiques", "Paiements", "Assurances", "Comptabilité"]
    }
  ];

  const plans = [
    {
      name: "Starter",
      price: "50 000",
      period: "/mois",
      description: "Parfait pour les petites cliniques",
      features: [
        "Jusqu'à 100 patients",
        "2 utilisateurs",
        "Modules de base",
        "Support email",
        "Sauvegarde quotidienne"
      ],
      popular: false
    },
    {
      name: "Professional",
      price: "120 000",
      period: "/mois",
      description: "Idéal pour les cliniques moyennes",
      features: [
        "Patients illimités",
        "10 utilisateurs",
        "Tous les modules",
        "Support prioritaire",
        "Sauvegarde en temps réel",
        "Rapports avancés"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "Sur devis",
      period: "",
      description: "Pour les grandes structures",
      features: [
        "Solution personnalisée",
        "Utilisateurs illimités",
        "Intégrations sur mesure",
        "Support dédié 24/7",
        "Formation du personnel",
        "Maintenance incluse"
      ],
      popular: false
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
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-blue-600 mb-4">Notre Produit</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Une solution complète et modulaire pour la gestion de votre établissement de santé
          </p>
        </div>

        {/* Modules Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center text-blue-600 mb-12">Modules disponibles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {modules.map((module, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{module.name}</h3>
                <p className="text-gray-600 mb-4">{module.description}</p>
                <ul className="space-y-2">
                  {module.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <svg className="h-4 w-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center text-blue-600 mb-12">Nos tarifs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div key={index} className={`bg-white rounded-lg shadow-lg p-8 relative ${plan.popular ? 'ring-2 ring-blue-500' : ''}`}>
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-bold">Populaire</span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="text-3xl font-bold text-blue-600">
                    {plan.price} FCFA<span className="text-lg text-gray-500">{plan.period}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <svg className="h-5 w-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link 
                  to="/trial" 
                  className={`block w-full text-center py-3 px-6 rounded-md font-bold transition-colors no-underline ${
                    plan.popular 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'bg-gray-100 text-blue-600 hover:bg-gray-200'
                  }`}
                >
                  {plan.name === 'Enterprise' ? 'Nous contacter' : 'Commencer l\'essai'}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <div className="text-center bg-white rounded-lg shadow-lg p-12">
          <h2 className="text-3xl font-bold text-blue-600 mb-4">Prêt à commencer ?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Essayez Genie Care gratuitement pendant 30 jours, sans engagement
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/trial" className="px-8 py-3 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-700 transition-colors no-underline">
              Essai gratuit de 30 jours
            </Link>
            <Link to="/demo" className="px-8 py-3 bg-transparent border-2 border-blue-600 text-blue-600 font-bold rounded-md hover:bg-blue-600 hover:text-white transition-colors no-underline">
              Demander une démo
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;