import { useState } from 'react';
import { Link } from 'react-router-dom';

const CreateUser = () => {
  const [formData, setFormData] = useState({
    prenom: '',
    nom: '',
    email: '',
    telephone: '',
    role: '',
    domaine: '',
    matricule: '',
    motDePasse: '',
    confirmerMotDePasse: ''
  });

  const roles = [
    { value: 'admin', label: 'Administrateur', prefix: 'ADM' },
    { value: 'doctor', label: 'Médecin', prefix: 'MED' },
    { value: 'nurse', label: 'Infirmier', prefix: 'INF' },
    { value: 'secretary', label: 'Secrétaire', prefix: 'SEC' },
    { value: 'pharmacist', label: 'Pharmacien', prefix: 'PHA' },
    { value: 'lab', label: 'Laborantin', prefix: 'LAB' }
  ];

  const domaines = [
    'Médecine générale',
    'Cardiologie',
    'Pédiatrie',
    'Gynécologie',
    'Chirurgie',
    'Radiologie',
    'Laboratoire',
    'Pharmacie',
    'Administration',
    'Secrétariat'
  ];

  const generateMatricule = (role: string) => {
    const roleData = roles.find(r => r.value === role);
    if (!roleData) return '';
    
    const year = new Date().getFullYear().toString().slice(-2);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `${roleData.prefix}${year}${random}`;
  };

  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newRole = e.target.value;
    setFormData({
      ...formData,
      role: newRole,
      matricule: generateMatricule(newRole)
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.motDePasse !== formData.confirmerMotDePasse) {
      alert('Les mots de passe ne correspondent pas');
      return;
    }
    console.log('Création utilisateur:', formData);
    alert('Utilisateur créé avec succès !');
  };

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
            <Link to="/dashboard" className="text-blue-600 hover:text-blue-800 no-underline">Dashboard</Link>
            <Link to="/users" className="text-blue-600 hover:text-blue-800 no-underline">Gestion utilisateurs</Link>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center mb-8">
          <div className="h-12 w-12 rounded-full bg-blue-500 flex items-center justify-center text-white text-xl font-bold mr-4">
            A
          </div>
          <div>
            <h1 className="text-3xl font-bold text-blue-600">Création d'un nouvel utilisateur</h1>
            <p className="text-gray-600">Administrateur - Matriculation par domaine</p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Informations personnelles */}
              <div className="border-b border-gray-200 pb-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Informations personnelles</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Prénom *</label>
                    <input
                      type="text"
                      name="prenom"
                      value={formData.prenom}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nom *</label>
                    <input
                      type="text"
                      name="nom"
                      value={formData.nom}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email professionnel *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                    <input
                      type="tel"
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Informations professionnelles */}
              <div className="border-b border-gray-200 pb-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Informations professionnelles</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Rôle *</label>
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleRoleChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Sélectionner un rôle</option>
                      {roles.map(role => (
                        <option key={role.value} value={role.value}>{role.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Domaine de spécialité</label>
                    <select
                      name="domaine"
                      value={formData.domaine}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Sélectionner un domaine</option>
                      {domaines.map(domaine => (
                        <option key={domaine} value={domaine}>{domaine}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Matricule (généré automatiquement)</label>
                    <input
                      type="text"
                      name="matricule"
                      value={formData.matricule}
                      readOnly
                      className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 text-gray-600"
                      placeholder="Sélectionnez un rôle pour générer"
                    />
                  </div>
                </div>
              </div>

              {/* Sécurité */}
              <div className="pb-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Sécurité</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Mot de passe temporaire *</label>
                    <input
                      type="password"
                      name="motDePasse"
                      value={formData.motDePasse}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Confirmer le mot de passe *</label>
                    <input
                      type="password"
                      name="confirmerMotDePasse"
                      value={formData.confirmerMotDePasse}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Matriculation par domaine */}
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-lg font-bold text-blue-800 mb-3">Système de matriculation</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                  <div><strong>ADM:</strong> Administrateur</div>
                  <div><strong>MED:</strong> Médecin</div>
                  <div><strong>INF:</strong> Infirmier</div>
                  <div><strong>SEC:</strong> Secrétaire</div>
                  <div><strong>PHA:</strong> Pharmacien</div>
                  <div><strong>LAB:</strong> Laborantin</div>
                </div>
                <p className="text-blue-700 mt-3 text-sm">
                  Format: [PRÉFIXE][ANNÉE][NUMÉRO] - Ex: MED24001 pour le premier médecin de 2024
                </p>
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-4 pt-6">
                <Link
                  to="/users"
                  className="px-6 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 no-underline"
                >
                  Annuler
                </Link>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Créer l'utilisateur
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateUser;