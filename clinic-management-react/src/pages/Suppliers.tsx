import { useState } from 'react';
import CustomLink from '../components/ui/CustomLink';

const Suppliers = () => {
  const [activeTab, setActiveTab] = useState('fournisseurs');

  const fournisseurs = [
    { id: 1, nom: 'Pharma Distribution', contact: 'Jean Mballa', telephone: '+237 699 123 456', email: 'contact@pharma.cm', specialite: 'Médicaments', statut: 'Actif' },
    { id: 2, nom: 'Medical Supplies Co', contact: 'Marie Nguyen', telephone: '+237 677 987 654', email: 'info@medical.cm', specialite: 'Matériel médical', statut: 'Actif' },
    { id: 3, nom: 'Lab Equipment Ltd', contact: 'Paul Essomba', telephone: '+237 655 456 789', email: 'sales@labequip.cm', specialite: 'Équipement laboratoire', statut: 'Inactif' },
  ];

  const commandes = [
    { id: 1, fournisseur: 'Pharma Distribution', produits: 'Paracétamol, Amoxicilline', quantite: 500, montant: 250000, dateCommande: '2024-01-10', dateLivraison: '2024-01-15', statut: 'Livrée' },
    { id: 2, fournisseur: 'Medical Supplies Co', produits: 'Seringues, Gants', quantite: 1000, montant: 150000, dateCommande: '2024-01-12', dateLivraison: '2024-01-18', statut: 'En transit' },
    { id: 3, fournisseur: 'Lab Equipment Ltd', produits: 'Tubes à essai', quantite: 200, montant: 75000, dateCommande: '2024-01-14', dateLivraison: '2024-01-20', statut: 'Commandée' },
  ];

  return (
    <div className="min-h-screen bg-blue-50">
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <CustomLink to="/" className="flex items-center space-x-2">
            <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M4.8 2.3A.3.3 0 105 2H4a2 2 0 00-2 2v5a6 6 0 006 6v0a6 6 0 006-6V4a2 2 0 00-2-2h-1a.2.2 0 10.3.3"></path>
              <path d="M8 15v1a6 6 0 006 6v0a6 6 0 006-6v-4"></path>
              <circle cx="20" cy="10" r="2"></circle>
            </svg>
            <span className="text-2xl font-bold text-blue-600">Genie Care</span>
          </CustomLink>
          <nav className="flex space-x-6">
            <CustomLink to="/dashboard" className="text-blue-600 hover:text-blue-800">Dashboard</CustomLink>
            <CustomLink to="/inventory" className="text-blue-600 hover:text-blue-800">Stocks</CustomLink>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-blue-600 mb-8">Commandes et Fournisseurs</h1>

        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg shadow-md p-1">
            <button
              onClick={() => setActiveTab('fournisseurs')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'fournisseurs' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-blue-600 hover:bg-blue-50'
              }`}
            >
              Fournisseurs
            </button>
            <button
              onClick={() => setActiveTab('commandes')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'commandes' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-blue-600 hover:bg-blue-50'
              }`}
            >
              Commandes
            </button>
          </div>
        </div>

        {activeTab === 'fournisseurs' && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="px-6 py-4 bg-blue-600 text-white flex justify-between items-center">
              <h2 className="text-xl font-bold">Liste des fournisseurs</h2>
              <button className="bg-blue-500 hover:bg-blue-400 px-4 py-2 rounded">
                Nouveau fournisseur
              </button>
            </div>
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left">Nom</th>
                  <th className="px-6 py-3 text-left">Contact</th>
                  <th className="px-6 py-3 text-left">Téléphone</th>
                  <th className="px-6 py-3 text-left">Email</th>
                  <th className="px-6 py-3 text-left">Spécialité</th>
                  <th className="px-6 py-3 text-left">Statut</th>
                  <th className="px-6 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {fournisseurs.map((fournisseur, index) => (
                  <tr key={fournisseur.id} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-6 py-4 font-semibold">{fournisseur.nom}</td>
                    <td className="px-6 py-4">{fournisseur.contact}</td>
                    <td className="px-6 py-4">{fournisseur.telephone}</td>
                    <td className="px-6 py-4">{fournisseur.email}</td>
                    <td className="px-6 py-4">{fournisseur.specialite}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-sm ${
                        fournisseur.statut === 'Actif' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {fournisseur.statut}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-200">
                          Modifier
                        </button>
                        <button className="bg-green-100 text-green-600 px-3 py-1 rounded text-sm hover:bg-green-200">
                          Commander
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'commandes' && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="px-6 py-4 bg-green-600 text-white flex justify-between items-center">
              <h2 className="text-xl font-bold">Commandes</h2>
              <button className="bg-green-500 hover:bg-green-400 px-4 py-2 rounded">
                Nouvelle commande
              </button>
            </div>
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left">Fournisseur</th>
                  <th className="px-6 py-3 text-left">Produits</th>
                  <th className="px-6 py-3 text-left">Quantité</th>
                  <th className="px-6 py-3 text-left">Montant</th>
                  <th className="px-6 py-3 text-left">Date commande</th>
                  <th className="px-6 py-3 text-left">Livraison prévue</th>
                  <th className="px-6 py-3 text-left">Statut</th>
                </tr>
              </thead>
              <tbody>
                {commandes.map((commande, index) => (
                  <tr key={commande.id} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-6 py-4 font-semibold">{commande.fournisseur}</td>
                    <td className="px-6 py-4">{commande.produits}</td>
                    <td className="px-6 py-4">{commande.quantite}</td>
                    <td className="px-6 py-4 font-semibold text-green-600">{commande.montant.toLocaleString()} FCFA</td>
                    <td className="px-6 py-4">{commande.dateCommande}</td>
                    <td className="px-6 py-4">{commande.dateLivraison}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-sm ${
                        commande.statut === 'Livrée' ? 'bg-green-100 text-green-800' :
                        commande.statut === 'En transit' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {commande.statut}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Fournisseurs actifs</h3>
            <p className="text-3xl font-bold text-green-600">{fournisseurs.filter(f => f.statut === 'Actif').length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Commandes en cours</h3>
            <p className="text-3xl font-bold text-blue-600">{commandes.filter(c => c.statut !== 'Livrée').length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Montant total</h3>
            <p className="text-2xl font-bold text-purple-600">{commandes.reduce((sum, c) => sum + c.montant, 0).toLocaleString()} FCFA</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Livraisons ce mois</h3>
            <p className="text-3xl font-bold text-orange-600">{commandes.filter(c => c.statut === 'Livrée').length}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Suppliers;