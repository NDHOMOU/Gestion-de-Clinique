import { useState } from 'react';
import CustomLink from '../components/ui/CustomLink';

const Supply = () => {
  const [supplies, setSupplies] = useState([
    { id: 1, produit: 'Paracétamol 500mg', quantiteCommande: 500, quantiteRecue: 500, fournisseur: 'Pharma Cameroun', dateCommande: '2024-01-10', dateLivraison: '2024-01-15', statut: 'Livré', prixTotal: 250000 },
    { id: 2, produit: 'Seringues 5ml', quantiteCommande: 1000, quantiteRecue: 800, fournisseur: 'Medical Supplies Douala', dateCommande: '2024-01-12', dateLivraison: '2024-01-18', statut: 'Partiel', prixTotal: 150000 },
    { id: 3, produit: 'Gants latex', quantiteCommande: 200, quantiteRecue: 0, fournisseur: 'Safety Yaoundé', dateCommande: '2024-01-14', dateLivraison: null, statut: 'En attente', prixTotal: 75000 },
  ]);

  const [newSupply, setNewSupply] = useState({
    produit: '',
    quantiteCommande: 0,
    fournisseur: '',
    dateCommande: '',
    prixTotal: 0
  });

  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const supply = {
      id: supplies.length + 1,
      ...newSupply,
      quantiteRecue: 0,
      dateLivraison: null,
      statut: 'En attente'
    };
    setSupplies([...supplies, supply]);
    setNewSupply({ produit: '', quantiteCommande: 0, fournisseur: '', dateCommande: '', prixTotal: 0 });
    setShowForm(false);
  };

  const updateStatus = (id: number, newStatus: string, quantiteRecue?: number) => {
    setSupplies(supplies.map(supply => 
      supply.id === id 
        ? { 
            ...supply, 
            statut: newStatus, 
            quantiteRecue: quantiteRecue !== undefined ? quantiteRecue : supply.quantiteRecue,
            dateLivraison: newStatus === 'Livré' ? new Date().toISOString().split('T')[0] : supply.dateLivraison
          }
        : supply
    ));
  };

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
            <CustomLink to="/suppliers" className="text-blue-600 hover:text-blue-800">Fournisseurs</CustomLink>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-blue-600">Approvisionnements</h1>
          <button 
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
          >
            Nouvel approvisionnement
          </button>
        </div>

        {/* Formulaire */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
              <h2 className="text-2xl font-bold text-blue-600 mb-6">Nouvel approvisionnement</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Produit</label>
                  <select
                    value={newSupply.produit}
                    onChange={(e) => setNewSupply({...newSupply, produit: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Sélectionner un produit</option>
                    <option value="Paracétamol 500mg">Paracétamol 500mg</option>
                    <option value="Amoxicilline 250mg">Amoxicilline 250mg</option>
                    <option value="Seringues 5ml">Seringues 5ml</option>
                    <option value="Gants latex">Gants latex</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Quantité commandée</label>
                  <input
                    type="number"
                    min="1"
                    value={newSupply.quantiteCommande}
                    onChange={(e) => setNewSupply({...newSupply, quantiteCommande: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Fournisseur</label>
                  <select
                    value={newSupply.fournisseur}
                    onChange={(e) => setNewSupply({...newSupply, fournisseur: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Sélectionner un fournisseur</option>
                    <option value="Pharma Cameroun">Pharma Cameroun</option>
                    <option value="Medical Supplies Douala">Medical Supplies Douala</option>
                    <option value="Safety Yaoundé">Safety Yaoundé</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date de commande</label>
                  <input
                    type="date"
                    value={newSupply.dateCommande}
                    onChange={(e) => setNewSupply({...newSupply, dateCommande: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Prix total (FCFA)</label>
                  <input
                    type="number"
                    min="0"
                    value={newSupply.prixTotal}
                    onChange={(e) => setNewSupply({...newSupply, prixTotal: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div className="flex justify-end space-x-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Commander
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Liste des approvisionnements */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-6 py-3 text-left">Produit</th>
                <th className="px-6 py-3 text-left">Qté commandée</th>
                <th className="px-6 py-3 text-left">Qté reçue</th>
                <th className="px-6 py-3 text-left">Fournisseur</th>
                <th className="px-6 py-3 text-left">Date commande</th>
                <th className="px-6 py-3 text-left">Date livraison</th>
                <th className="px-6 py-3 text-left">Prix total</th>
                <th className="px-6 py-3 text-left">Statut</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {supplies.map((supply, index) => (
                <tr key={supply.id} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                  <td className="px-6 py-4 font-semibold">{supply.produit}</td>
                  <td className="px-6 py-4">{supply.quantiteCommande}</td>
                  <td className="px-6 py-4 font-semibold">{supply.quantiteRecue}</td>
                  <td className="px-6 py-4">{supply.fournisseur}</td>
                  <td className="px-6 py-4">{supply.dateCommande}</td>
                  <td className="px-6 py-4">{supply.dateLivraison || 'En attente'}</td>
                  <td className="px-6 py-4 font-semibold text-green-600">{supply.prixTotal.toLocaleString()} FCFA</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-sm ${
                      supply.statut === 'Livré' ? 'bg-green-100 text-green-800' :
                      supply.statut === 'Partiel' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {supply.statut}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      {supply.statut === 'En attente' && (
                        <button 
                          onClick={() => updateStatus(supply.id, 'Livré', supply.quantiteCommande)}
                          className="bg-green-100 text-green-600 px-3 py-1 rounded text-sm hover:bg-green-200"
                        >
                          Réceptionner
                        </button>
                      )}
                      <button className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-200">
                        Détails
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Commandes ce mois</h3>
            <p className="text-3xl font-bold text-blue-600">{supplies.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Livrées</h3>
            <p className="text-3xl font-bold text-green-600">{supplies.filter(s => s.statut === 'Livré').length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">En attente</h3>
            <p className="text-3xl font-bold text-yellow-600">{supplies.filter(s => s.statut === 'En attente').length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Montant total</h3>
            <p className="text-2xl font-bold text-purple-600">{supplies.reduce((sum, s) => sum + s.prixTotal, 0).toLocaleString()} FCFA</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Supply;