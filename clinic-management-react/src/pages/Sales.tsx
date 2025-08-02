import { useState } from 'react';
import CustomLink from '../components/ui/CustomLink';

const Sales = () => {
  const [sales, setSales] = useState([
    { id: 1, produit: 'Paracétamol 500mg', quantite: 2, prixUnitaire: 500, total: 1000, client: 'Youzeu Clemence', date: '2024-01-15', vendeur: 'Pharmacien Nkomo' },
    { id: 2, produit: 'Amoxicilline 250mg', quantite: 1, prixUnitaire: 2500, total: 2500, client: 'Ngandio Arnaud', date: '2024-01-15', vendeur: 'Pharmacien Biya' },
    { id: 3, produit: 'Vitamine C', quantite: 3, prixUnitaire: 1200, total: 3600, client: 'Assehe Marie-Claire', date: '2024-01-14', vendeur: 'Pharmacien Nkomo' },
  ]);

  const [newSale, setNewSale] = useState({
    produit: '',
    quantite: 1,
    prixUnitaire: 0,
    client: ''
  });

  const handleAddSale = (e: React.FormEvent) => {
    e.preventDefault();
    const sale = {
      id: sales.length + 1,
      ...newSale,
      total: newSale.quantite * newSale.prixUnitaire,
      date: new Date().toISOString().split('T')[0],
      vendeur: 'Pharmacien Nkomo'
    };
    setSales([...sales, sale]);
    setNewSale({ produit: '', quantite: 1, prixUnitaire: 0, client: '' });
  };

  const totalVentes = sales.reduce((sum, sale) => sum + sale.total, 0);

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
            <CustomLink to="/pharmacy" className="text-blue-600 hover:text-blue-800">Pharmacie</CustomLink>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-blue-600 mb-8">Ventes</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Nouvelle vente */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Nouvelle vente</h2>
            <form onSubmit={handleAddSale} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Produit</label>
                <select
                  value={newSale.produit}
                  onChange={(e) => setNewSale({...newSale, produit: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Sélectionner un produit</option>
                  <option value="Paracétamol 500mg">Paracétamol 500mg</option>
                  <option value="Amoxicilline 250mg">Amoxicilline 250mg</option>
                  <option value="Vitamine C">Vitamine C</option>
                  <option value="Aspirine 100mg">Aspirine 100mg</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Quantité</label>
                <input
                  type="number"
                  min="1"
                  value={newSale.quantite}
                  onChange={(e) => setNewSale({...newSale, quantite: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Prix unitaire (FCFA)</label>
                <input
                  type="number"
                  min="0"
                  value={newSale.prixUnitaire}
                  onChange={(e) => setNewSale({...newSale, prixUnitaire: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Client</label>
                <input
                  type="text"
                  value={newSale.client}
                  onChange={(e) => setNewSale({...newSale, client: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div className="bg-gray-50 p-3 rounded">
                <p className="text-lg font-semibold">Total: {(newSale.quantite * newSale.prixUnitaire).toLocaleString()} FCFA</p>
              </div>
              <button
                type="submit"
                className="w-full bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
              >
                Enregistrer la vente
              </button>
            </form>
          </div>

          {/* Liste des ventes */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="px-6 py-4 bg-green-600 text-white">
                <h2 className="text-xl font-bold">Ventes récentes</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Produit</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Qté</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Prix unit.</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {sales.map((sale, index) => (
                      <tr key={sale.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{sale.produit}</td>
                        <td className="px-6 py-4 text-sm text-gray-500">{sale.quantite}</td>
                        <td className="px-6 py-4 text-sm text-gray-500">{sale.prixUnitaire.toLocaleString()} FCFA</td>
                        <td className="px-6 py-4 text-sm font-semibold text-green-600">{sale.total.toLocaleString()} FCFA</td>
                        <td className="px-6 py-4 text-sm text-gray-500">{sale.client}</td>
                        <td className="px-6 py-4 text-sm text-gray-500">{sale.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Ventes aujourd'hui</h3>
            <p className="text-3xl font-bold text-green-600">{sales.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Chiffre d'affaires</h3>
            <p className="text-2xl font-bold text-blue-600">{totalVentes.toLocaleString()} FCFA</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Produit le plus vendu</h3>
            <p className="text-lg font-bold text-purple-600">Paracétamol</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Vente moyenne</h3>
            <p className="text-2xl font-bold text-orange-600">{Math.round(totalVentes / sales.length).toLocaleString()} FCFA</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sales;