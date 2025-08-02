import { Link } from 'react-router-dom';
import { useState } from 'react';

const Support = () => {
  const [activeTab, setActiveTab] = useState('help');

  const faqItems = [
    {
      question: "Comment créer un nouveau dossier patient ?",
      answer: "Pour créer un nouveau dossier patient, allez dans le menu 'Patients', cliquez sur 'Nouveau patient' et remplissez le formulaire avec les informations requises."
    },
    {
      question: "Comment planifier un rendez-vous ?",
      answer: "Dans le module 'Rendez-vous', cliquez sur une date dans le calendrier, sélectionnez l'heure, le patient et le médecin, puis confirmez la création."
    },
    {
      question: "Comment générer une facture ?",
      answer: "Allez dans le module 'Facturation', sélectionnez le patient, ajoutez les services fournis et cliquez sur 'Générer la facture'."
    },
    {
      question: "Comment sauvegarder mes données ?",
      answer: "Les données sont automatiquement sauvegardées en temps réel. Vous pouvez également créer des sauvegardes manuelles dans les paramètres système."
    },
    {
      question: "Comment ajouter un nouvel utilisateur ?",
      answer: "Seuls les administrateurs peuvent ajouter des utilisateurs. Allez dans 'Gestion des utilisateurs' et cliquez sur 'Nouvel utilisateur'."
    }
  ];

  const guides = [
    {
      title: "Guide de démarrage rapide",
      description: "Apprenez les bases de Genie Care en 10 minutes",
      duration: "10 min",
      type: "Vidéo"
    },
    {
      title: "Gestion des patients",
      description: "Guide complet pour la gestion des dossiers patients",
      duration: "15 min",
      type: "Article"
    },
    {
      title: "Configuration du système",
      description: "Comment configurer votre clinique dans l'application",
      duration: "20 min",
      type: "Vidéo"
    },
    {
      title: "Rapports et statistiques",
      description: "Générer et interpréter les rapports de votre clinique",
      duration: "12 min",
      type: "Article"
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
          <h1 className="text-4xl font-bold text-blue-600 mb-4">Centre d'aide</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Trouvez rapidement les réponses à vos questions et apprenez à utiliser Genie Care
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg shadow-md p-1">
            <button
              onClick={() => setActiveTab('help')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'help' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-blue-600 hover:bg-blue-50'
              }`}
            >
              Centre d'aide
            </button>
            <button
              onClick={() => setActiveTab('documentation')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'documentation' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-blue-600 hover:bg-blue-50'
              }`}
            >
              Documentation
            </button>
            <button
              onClick={() => setActiveTab('status')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'status' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-blue-600 hover:bg-blue-50'
              }`}
            >
              Statut du système
            </button>
          </div>
        </div>

        {/* Help Tab */}
        {activeTab === 'help' && (
          <div className="space-y-8">
            {/* Search */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Rechercher dans l'aide..."
                    className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <svg className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold text-blue-600 mb-6">Questions fréquentes</h2>
              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg">
                    <button className="w-full px-6 py-4 text-left font-medium text-gray-800 hover:bg-gray-50 focus:outline-none">
                      {item.question}
                    </button>
                    <div className="px-6 pb-4 text-gray-600">
                      {item.answer}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Support */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold text-blue-600 mb-6">Contactez le support</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 border border-gray-200 rounded-lg">
                  <svg className="h-12 w-12 text-blue-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <h3 className="text-lg font-semibold mb-2">Email</h3>
                  <p className="text-gray-600 mb-4">Réponse sous 24h</p>
                  <button 
                    onClick={() => window.location.href = 'mailto:support@genimedicale.com'}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Envoyer un email
                  </button>
                </div>
                <div className="text-center p-6 border border-gray-200 rounded-lg">
                  <svg className="h-12 w-12 text-blue-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <h3 className="text-lg font-semibold mb-2">Téléphone</h3>
                  <p className="text-gray-600 mb-4">Lun-Ven 8h-18h</p>
                  <button 
                    onClick={() => window.location.href = 'tel:+237699862245'}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Appeler
                  </button>
                </div>
                <div className="text-center p-6 border border-gray-200 rounded-lg">
                  <svg className="h-12 w-12 text-blue-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <h3 className="text-lg font-semibold mb-2">Chat en direct</h3>
                  <p className="text-gray-600 mb-4">Réponse immédiate</p>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                    Démarrer le chat
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Documentation Tab */}
        {activeTab === 'documentation' && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-blue-600 mb-6">Documentation</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {guides.map((guide, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">{guide.title}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      guide.type === 'Vidéo' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                    }`}>
                      {guide.type}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{guide.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{guide.duration}</span>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm">
                      Consulter
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Status Tab */}
        {activeTab === 'status' && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-blue-600 mb-6">Statut du système</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <div className="h-3 w-3 bg-green-500 rounded-full mr-3"></div>
                  <span className="font-medium">Application web</span>
                </div>
                <span className="text-green-600 font-medium">Opérationnel</span>
              </div>
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <div className="h-3 w-3 bg-green-500 rounded-full mr-3"></div>
                  <span className="font-medium">Base de données</span>
                </div>
                <span className="text-green-600 font-medium">Opérationnel</span>
              </div>
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <div className="h-3 w-3 bg-green-500 rounded-full mr-3"></div>
                  <span className="font-medium">API</span>
                </div>
                <span className="text-green-600 font-medium">Opérationnel</span>
              </div>
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <div className="h-3 w-3 bg-yellow-500 rounded-full mr-3"></div>
                  <span className="font-medium">Notifications</span>
                </div>
                <span className="text-yellow-600 font-medium">Maintenance programmée</span>
              </div>
            </div>
            <div className="mt-8 p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-blue-800 mb-2">Maintenance programmée</h3>
              <p className="text-blue-700">
                Une maintenance du système de notifications est prévue le 15 janvier 2024 de 2h à 4h (heure locale).
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Support;