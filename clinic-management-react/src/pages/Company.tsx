import { Link } from 'react-router-dom';

const Company = () => {
  const team = [
    {
      name: "Dr. Jean Mballa",
      role: "Fondateur & CEO",
      description: "Médecin avec 15 ans d'expérience en gestion hospitalière",
      initial: "J"
    },
    {
      name: "Marie Nguyen",
      role: "CTO",
      description: "Ingénieure logiciel spécialisée en systèmes de santé",
      initial: "M"
    },
    {
      name: "Paul Essomba",
      role: "Directeur Produit",
      description: "Expert en UX/UI pour applications médicales",
      initial: "P"
    },
    {
      name: "Sophie Atangana",
      role: "Responsable Support",
      description: "Spécialiste en formation et support client",
      initial: "S"
    }
  ];

  const blogPosts = [
    {
      title: "L'avenir de la digitalisation des cliniques en Afrique",
      excerpt: "Comment la technologie transforme les soins de santé sur le continent africain...",
      date: "15 janvier 2024",
      author: "Dr. Jean Mballa"
    },
    {
      title: "5 conseils pour optimiser la gestion de votre clinique",
      excerpt: "Des stratégies éprouvées pour améliorer l'efficacité de votre établissement...",
      date: "10 janvier 2024",
      author: "Marie Nguyen"
    },
    {
      title: "Sécurité des données médicales : nos engagements",
      excerpt: "Comment nous protégeons vos données sensibles avec les dernières technologies...",
      date: "5 janvier 2024",
      author: "Paul Essomba"
    }
  ];

  const values = [
    {
      title: "Innovation",
      description: "Nous développons des solutions technologiques de pointe pour révolutionner la gestion des soins de santé.",
      icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
    },
    {
      title: "Accessibilité",
      description: "Nous rendons les technologies de santé accessibles à tous les établissements, quelle que soit leur taille.",
      icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
    },
    {
      title: "Fiabilité",
      description: "Nos solutions sont conçues pour être robustes, sécurisées et disponibles 24h/24, 7j/7.",
      icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
    },
    {
      title: "Support",
      description: "Nous accompagnons nos clients avec un support technique de qualité et une formation complète.",
      icon: "M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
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
        {/* About Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-blue-600 mb-4">À propos de Genie Care</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nous révolutionnons la gestion des établissements de santé en Afrique grâce à des solutions technologiques innovantes et accessibles.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold text-blue-600 mb-6">Notre mission</h2>
                <p className="text-gray-700 mb-4">
                  Chez Genie Care, nous croyons que chaque établissement de santé, quelle que soit sa taille, mérite d'avoir accès aux meilleures technologies pour offrir des soins de qualité à ses patients.
                </p>
                <p className="text-gray-700 mb-4">
                  Notre mission est de démocratiser l'accès aux outils de gestion numérique pour les cliniques, hôpitaux et centres de santé en Afrique, en proposant des solutions adaptées aux réalités locales.
                </p>
                <p className="text-gray-700">
                  Nous nous engageons à accompagner nos clients dans leur transformation digitale avec des outils intuitifs, fiables et abordables.
                </p>
              </div>
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-blue-600 mb-4">Nos chiffres</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">50+</div>
                    <div className="text-gray-600">Cliniques partenaires</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">10 000+</div>
                    <div className="text-gray-600">Patients gérés</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">99.9%</div>
                    <div className="text-gray-600">Disponibilité</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">24/7</div>
                    <div className="text-gray-600">Support client</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center text-blue-600 mb-12">Nos valeurs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 text-center">
                <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={value.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center text-blue-600 mb-12">Notre équipe</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 text-center">
                <div className="h-20 w-20 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {member.initial}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Blog Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center text-blue-600 mb-12">Blog</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{post.title}</h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{post.author}</span>
                    <span>{post.date}</span>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button className="text-blue-600 font-medium hover:text-blue-800">
                    Lire la suite →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Careers Section */}
        <section className="mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <h2 className="text-3xl font-bold text-blue-600 mb-4">Rejoignez notre équipe</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Nous recherchons des talents passionnés pour nous aider à transformer le secteur de la santé en Afrique.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="p-4 border border-gray-200 rounded-lg">
                <h3 className="font-bold text-gray-800 mb-2">Développeur Full-Stack</h3>
                <p className="text-gray-600 text-sm">React, Node.js, TypeScript</p>
              </div>
              <div className="p-4 border border-gray-200 rounded-lg">
                <h3 className="font-bold text-gray-800 mb-2">UX/UI Designer</h3>
                <p className="text-gray-600 text-sm">Design d'interfaces médicales</p>
              </div>
              <div className="p-4 border border-gray-200 rounded-lg">
                <h3 className="font-bold text-gray-800 mb-2">Consultant Médical</h3>
                <p className="text-gray-600 text-sm">Expertise en gestion hospitalière</p>
              </div>
            </div>
            <button 
              onClick={() => window.location.href = 'mailto:careers@genimedicale.com?subject=Candidature'}
              className="px-8 py-3 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-700 transition-colors"
            >
              Postuler maintenant
            </button>
          </div>
        </section>

        {/* Legal Section */}
        <section>
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-blue-600 mb-6">Mentions légales</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Informations légales</h3>
                <p className="text-gray-700 mb-2"><strong>Raison sociale :</strong> Genie Care SARL</p>
                <p className="text-gray-700 mb-2"><strong>Siège social :</strong> Douala, Cameroun</p>
                <p className="text-gray-700 mb-2"><strong>Email :</strong> contact@genimedicale.com</p>
                <p className="text-gray-700 mb-2"><strong>Téléphone :</strong> +237 699 862 245</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Politique de confidentialité</h3>
                <p className="text-gray-700 mb-4">
                  Nous nous engageons à protéger vos données personnelles et médicales selon les standards internationaux les plus stricts.
                </p>
                <button className="text-blue-600 font-medium hover:text-blue-800">
                  Consulter notre politique complète →
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Company;