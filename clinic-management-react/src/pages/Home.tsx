import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Home = () => {
  const navigate = useNavigate();
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top contact bar */}
      <div className="bg-blue-600 text-white py-2 px-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <button 
              onClick={() => window.location.href = 'tel:+237699862245'} 
              className="flex items-center bg-transparent border-none text-white hover:text-blue-200 cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 inline mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +237 699862245
            </button>
            <button 
              onClick={() => window.location.href = 'mailto:contact@genimedicale.com'} 
              className="flex items-center bg-transparent border-none text-white hover:text-blue-200 cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 inline mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              contact@genimedicale.com
            </button>
            <button 
              onClick={() => window.open('https://facebook.com', '_blank')} 
              className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 hover:bg-blue-200 transition-colors border-none cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white shadow-md text-blue-600 py-4">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Link to="/" className="flex items-center no-underline">
            <div className="flex items-center">
              <svg className="h-8 w-8 text-blue-600 mr-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M4.8 2.3A.3.3 0 105 2H4a2 2 0 00-2 2v5a6 6 0 006 6v0a6 6 0 006-6V4a2 2 0 00-2-2h-1a.2.2 0 10.3.3"></path>
                <path d="M8 15v1a6 6 0 006 6v0a6 6 0 006-6v-4"></path>
                <circle cx="20" cy="10" r="2"></circle>
              </svg>
              <div>
                <span className="text-2xl font-bold text-blue-500">Genie Care</span>
              </div>
            </div>
          </Link>
          
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-blue-500 hover:text-blue-400 font-bold text-lg no-underline">Accueil</Link>
            <Link to="/login" className="text-blue-600 hover:text-blue-400 font-bold text-lg no-underline">
              Connexion
            </Link>
            <Link to="/trial" className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-500 transition-colors font-bold no-underline">
              Tester gratuitement
            </Link>
          </nav>
          
          <button 
            className="md:hidden text-blue-600"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
        
        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="md:hidden bg-white border-t border-gray-200 py-4 px-4">
            <nav className="flex flex-col space-y-4">
              <Link to="/" className="text-blue-500 hover:text-blue-400 font-bold text-lg no-underline">Accueil</Link>
              <Link to="/login" className="text-blue-600 hover:text-blue-400 font-bold text-lg no-underline" onClick={() => setShowMobileMenu(false)}>
                Connexion
              </Link>
              <Link to="/trial" className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-500 transition-colors font-bold w-fit no-underline" onClick={() => setShowMobileMenu(false)}>
                Tester gratuitement
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-400 to-blue-600 text-white py-0">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-stretch">
            <div className="md:w-1/2 cursor-pointer py-5" onClick={() => scrollToSection('demo-accounts')}>
              <img 
                src="/acceuil.jpg" 
                alt="Medical Professional" 
                className="w-full h-full object-cover hover:opacity-90 transition-opacity"
              />
            </div>
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Vivez une expérience inédite en gérant votre clinique !
              </h1>
              <p className="text-lg mb-4">
                Genie Care est une application de gestion de clinique qui vous permet de suivre en temps réel et en toute aisance votre clinique. C'est une solution pragmatique offrant une gestion efficace et optimale de votre structure sanitaire avec un processus plus que digitalisé, vous apportiendrez un gain considérable de temps et une marge d'erreur inexistante.
              </p>
              <p className="text-lg mb-8">
                L'efficacité, le pragmatisme et la transparence sont les impératifs de Genie Care.
              </p>
              <Link to="/trial" className="px-6 py-3 bg-white text-blue-600 font-bold rounded-md hover:bg-gray-100 transition-colors inline-flex items-center uppercase no-underline">
                ESSAYEZ GRATUITEMENT PENDANT 30 JOURS ! 
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-white text-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-600 mb-4">Fonctionnalités principales</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Notre application vous offre tout ce dont vous avez besoin pour gérer efficacement votre clinique médicale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Gestion des patients",
                description: "Création, modification et suivi des dossiers patients avec antécédents médicaux complets.",
                icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              },
              {
                title: "Gestion des rendez-vous",
                description: "Calendrier interactif pour la planification des rendez-vous avec rappels automatiques.",
                icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              },
              {
                title: "Tableaux de bord personnalisés",
                description: "Pour administrateurs, médecins et secrétaires avec statistiques en temps réel.",
                icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              },
              {
                title: "Messagerie interne",
                description: "Communication en temps réel entre le personnel avec notifications instantanées.",
                icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              },
              {
                title: "Consultations",
                description: "Suivi des consultations médicales, diagnostics et traitements prescrits.",
                icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              },
              {
                title: "Hospitalisations",
                description: "Gestion des admissions, séjours hospitaliers et sorties des patients.",
                icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
              },
              {
                title: "Accouchements",
                description: "Gestion complète des accouchements et enregistrement des naissances.",
                icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              },
              {
                title: "Naissances",
                description: "Enregistrement et suivi des naissances avec tous les détails médicaux.",
                icon: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
              },
              {
                title: "Sorties patients",
                description: "Gestion des procédures de sortie et suivi post-hospitalisation.",
                icon: "M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              },
              {
                title: "File d'attente",
                description: "Organisation efficace des files d'attente pour réduire les temps d'attente.",
                icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              },
              {
                title: "Dossiers médicaux",
                description: "Gestion complète des dossiers médicaux avec historique et documents.",
                icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              },
              {
                title: "Gestion des stocks",
                description: "Suivi de l'inventaire des médicaments et fournitures avec alertes.",
                icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
              },
              {
                title: "Gestion des produits",
                description: "Catalogue complet des produits médicaux et pharmaceutiques.",
                icon: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              },
              {
                title: "Ventes",
                description: "Suivi des ventes de médicaments et services médicaux avec facturation.",
                icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              },
              {
                title: "Commandes et fournisseurs",
                description: "Gestion des relations avec les fournisseurs et suivi des commandes.",
                icon: "M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"
              },
              {
                title: "Résultats laboratoire et radiologie",
                description: "Gestion des analyses de laboratoire et examens radiologiques.",
                icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
              },
              {
                title: "Assurances",
                description: "Gestion des relations avec les compagnies d'assurance et remboursements.",
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              },
              {
                title: "Gestion des lits",
                description: "Optimisation de l'occupation des lits et planification des admissions.",
                icon: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
              },
              {
                title: "Approvisionnements pharmacie et laboratoire",
                description: "Gestion des stocks et approvisionnements pour pharmacie et laboratoire.",
                icon: "M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2h4a1 1 0 011 1v2a1 1 0 01-1 1h-1v12a2 2 0 01-2 2H6a2 2 0 01-2-2V8H3a1 1 0 01-1-1V5a1 1 0 011-1h4z"
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="bg-blue-50 rounded-lg p-6 hover:bg-blue-100 transition-colors shadow-md cursor-pointer" 
                onClick={() => scrollToSection('demo-accounts')}
              >
                <div className="flex justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-blue-600 mb-2 text-center">{feature.title}</h3>
                <p className="text-gray-600 text-center">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/features" className="px-6 py-3 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-500 transition-colors no-underline">
              Voir toutes les fonctionnalités
            </Link>
          </div>
        </div>
      </section>



      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-600 mb-4">Ce que disent nos clients</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Découvrez pourquoi les professionnels de santé font confiance à Genie Care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Dr. Kouamen Gael", role: "Clinique Saint-Joseph", initial: "D", quote: "Genie Care a révolutionné la gestion de notre clinique." },
              { name: "Mekedjou Madeleine", role: "Directrice administrative", initial: "S", quote: "L'interface intuitive nous a permis d'optimiser nos processus." },
              { name: "Dr. Sandjong Linda", role: "Centre médical des Alpes", initial: "P", quote: "La gestion des rendez-vous n'a jamais été aussi simple." }
            ].map((testimonial, index) => (
              <div key={index} className="bg-blue-50 p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <div className="h-12 w-12 rounded-full bg-blue-500 flex items-center justify-center text-white text-xl font-bold mr-4">
                    {testimonial.initial}
                  </div>
                  <div>
                    <h4 className="text-gray-800 font-semibold">{testimonial.name}</h4>
                    <p className="text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>





      {/* Demo Accounts Section */}
      <section id="demo-accounts" className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-600 mb-4">Prêt à transformer la gestion de votre clinique ?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Essayez notre application avec ces comptes de démonstration pour explorer toutes les fonctionnalités.
            </p>
          </div>

          <div className="relative bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl p-8 overflow-hidden">
            <div className="relative flex justify-center items-center mb-8" style={{minHeight: '300px'}}>
              {/* Image centrale - doc1 */}
              <div className="absolute z-10">
                <img
                  src="/doc1.jpg"
                  alt="Docteur principal"
                  className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
                  onError={(e) => {
                    e.currentTarget.src = 'https://placehold.co/128x128/ffffff/2563eb?text=Dr1';
                  }}
                />
              </div>
              
              {/* Images autour - doc2 à doc12 */}
              {[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num, index) => {
                const positions = [
                  { top: '10%', left: '15%' },    // doc2 - haut gauche
                  { top: '10%', right: '15%' },   // doc3 - haut droite
                  { bottom: '20%', left: '10%' }, // doc4 - bas gauche
                  { bottom: '20%', right: '10%' }, // doc5 - bas droite
                  { top: '50%', left: '5%', transform: 'translateY(-50%)' }, // doc6 - milieu gauche
                  { top: '50%', right: '5%', transform: 'translateY(-50%)' }, // doc7 - milieu droite
                  { top: '5%', left: '50%', transform: 'translateX(-50%)' }, // doc8 - haut centre
                  { bottom: '5%', left: '50%', transform: 'translateX(-50%)' }, // doc9 - bas centre
                  { top: '25%', left: '8%' },     // doc10 - quart haut gauche
                  { top: '25%', right: '8%' },    // doc11 - quart haut droite
                  { bottom: '35%', left: '50%', transform: 'translateX(-50%)' } // doc12 - bas centre haut
                ];
                
                return (
                  <div key={num} className="absolute" style={positions[index]}>
                    <img
                      src={`/doc${num}.jpg`}
                      alt={`Docteur ${num}`}
                      className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
                      onError={(e) => {
                        e.currentTarget.src = `https://placehold.co/80x80/ffffff/2563eb?text=Dr${num}`;
                      }}
                    />
                  </div>
                );
              })}
              
              {/* Lignes de connexion */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{zIndex: 1}}>
                <defs>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                    <feMerge> 
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/> 
                    </feMerge>
                  </filter>
                </defs>
                {/* Lignes connectant le centre aux autres images */}
                <line x1="50%" y1="50%" x2="25%" y2="25%" stroke="rgba(255,255,255,0.3)" strokeWidth="2" filter="url(#glow)"/>
                <line x1="50%" y1="50%" x2="75%" y2="25%" stroke="rgba(255,255,255,0.3)" strokeWidth="2" filter="url(#glow)"/>
                <line x1="50%" y1="50%" x2="20%" y2="75%" stroke="rgba(255,255,255,0.3)" strokeWidth="2" filter="url(#glow)"/>
                <line x1="50%" y1="50%" x2="80%" y2="75%" stroke="rgba(255,255,255,0.3)" strokeWidth="2" filter="url(#glow)"/>
                <line x1="50%" y1="50%" x2="15%" y2="50%" stroke="rgba(255,255,255,0.3)" strokeWidth="2" filter="url(#glow)"/>
                <line x1="50%" y1="50%" x2="85%" y2="50%" stroke="rgba(255,255,255,0.3)" strokeWidth="2" filter="url(#glow)"/>
                <line x1="50%" y1="50%" x2="50%" y2="15%" stroke="rgba(255,255,255,0.3)" strokeWidth="2" filter="url(#glow)"/>
                <line x1="50%" y1="50%" x2="50%" y2="85%" stroke="rgba(255,255,255,0.3)" strokeWidth="2" filter="url(#glow)"/>
                <line x1="50%" y1="50%" x2="18%" y2="35%" stroke="rgba(255,255,255,0.3)" strokeWidth="2" filter="url(#glow)"/>
                <line x1="50%" y1="50%" x2="82%" y2="35%" stroke="rgba(255,255,255,0.3)" strokeWidth="2" filter="url(#glow)"/>
                <line x1="50%" y1="50%" x2="50%" y2="65%" stroke="rgba(255,255,255,0.3)" strokeWidth="2" filter="url(#glow)"/>
              </svg>
            </div>
            
            <div className="text-center text-white">
              <h3 className="text-2xl font-bold mb-2">Transformez votre pratique médicale</h3>
              <p className="text-blue-100 mb-6">Rejoignez des milliers de professionnels qui font confiance à notre plateforme</p>
            </div>
            

          </div>

          <div className="mt-12 text-center">
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/trial" className="px-8 py-3 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-700 transition-colors no-underline">
                Essai gratuit de 30 jours
              </Link>
              <Link to="/demo" className="px-8 py-3 bg-transparent border-2 border-blue-600 text-blue-600 font-bold rounded-md hover:bg-blue-600 hover:text-white transition-colors no-underline">
                Demander une démo
              </Link>
            </div>
            <div className="mt-6">
              <Link to="/login" className="text-blue-600 hover:text-blue-800 font-medium no-underline">
                Déjà un compte ? Se connecter →
              </Link>
            </div>
          </div>
          
          {/* Bouton WhatsApp flottant */}
          <div className="fixed bottom-6 right-6 z-50">
            <a 
              href="https://wa.me/237699862245" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg transition-all duration-300 hover:scale-110 no-underline"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white text-gray-600 py-12 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <Link to="/" className="flex items-center mb-4">
                <svg className="h-8 w-8 text-blue-600 mr-2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M4.8 2.3A.3.3 0 105 2H4a2 2 0 00-2 2v5a6 6 0 006 6v0a6 6 0 006-6V4a2 2 0 00-2-2h-1a.2.2 0 10.3.3"></path><path d="M8 15v1a6 6 0 006 6v0a6 6 0 006-6v-4"></path><circle cx="20" cy="10" r="2"></circle>/>
                </svg>
                <div className="text-2xl font-bold text-blue-500">Genie Care</div>
              </Link>
              <div className="flex space-x-3 mb-4">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center text-pink-600 hover:bg-pink-200 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 hover:bg-blue-200 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 hover:bg-blue-200 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="https://wa.me/237699862245" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600 hover:bg-green-200 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                  </svg>
                </a>
              </div>
              <p className="text-gray-500 mb-4">
                Solution complète de gestion pour cliniques et établissements de santé.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Produit</h3>
              <ul className="space-y-2">
                <li><Link to="/features" className="text-gray-500 hover:text-blue-500 no-underline">Fonctionnalités</Link></li>
                <li><Link to="/product" className="text-gray-500 hover:text-blue-500 no-underline">Produit</Link></li>
                <li><Link to="/demo" className="text-gray-500 hover:text-blue-500 no-underline">Démonstration</Link></li>
                <li><Link to="/trial" className="text-gray-500 hover:text-blue-500 no-underline">Essai gratuit</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Support</h3>
              <ul className="space-y-2">
                <li><Link to="/support" className="text-gray-500 hover:text-blue-500 no-underline">Centre d'aide</Link></li>
                <li><Link to="/support" className="text-gray-500 hover:text-blue-500 no-underline">Documentation</Link></li>
                <li><button onClick={() => window.location.href = 'mailto:contact@genimedicale.com'} className="text-gray-500 hover:text-blue-500 bg-transparent border-none cursor-pointer text-left p-0">Contact</button></li>
                <li><Link to="/support" className="text-gray-500 hover:text-blue-500 no-underline">Statut du système</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Entreprise</h3>
              <ul className="space-y-2">
                <li><Link to="/company" className="text-gray-500 hover:text-blue-500 no-underline">À propos</Link></li>
                <li><Link to="/company" className="text-gray-500 hover:text-blue-500 no-underline">Blog</Link></li>
                <li><button onClick={() => window.location.href = 'mailto:careers@genimedicale.com?subject=Opportunités de carrière'} className="text-gray-500 hover:text-blue-500 bg-transparent border-none cursor-pointer text-left p-0">Carrières</button></li>
                <li><Link to="/company" className="text-gray-500 hover:text-blue-500 no-underline">Mentions légales</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-200 mt-8 pt-8 text-sm text-gray-500 text-center">
            <p>© {new Date().getFullYear()} Genie Care. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;