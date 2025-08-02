import { useState } from 'react';
import CustomLink from '../components/ui/CustomLink';

const Inventory = () => {
  const [products, setProducts] = useState([
    { id: 1, nom: 'Paracétamol 500mg', categorie: 'Médicament', stock: 150, stockMin: 50, prixUnitaire: 500, fournisseur: 'Pharma Distribution', dateExpiration: '2025-06-15', statut: 'En stock' },
    { id: 2, nom: 'Amoxicilline 250mg', categorie: 'Antibiotique', stock: 25, stockMin: 30, prixUnitaire: 2500, fournisseur: 'Medical Supplies', dateExpiration: '2024-12-20', statut: 'Stock faible' },
    { id: 3, nom: 'Seringues 5ml', categorie: 'Matériel médical', stock: 500, stockMin: 100, prixUnitaire: 150, fournisseur: 'Medical Supplies', dateExpiration: '2026-03-10', statut: 'En stock' },
    { id: 4, nom: 'Gants latex', categorie: 'Protection', stock: 5, stockMin: 20, prixUnitaire: 50, fournisseur: 'Safety First', dateExpiration: '2025-01-30', statut: 'Rupture' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.nom.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === '' || product.categorie === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusColor = (statut: string) => {
    switch (statut) {
      case 'En stock': return 'bg-green-100 text-green-800';
      case 'Stock faible': return 'bg-yellow-100 text-yellow-800';
      case 'Rupture': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const categories = ['Médicament', 'Antibiotique', 'Matériel médical', 'Protection'];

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
            <CustomLink to="/suppliers" className="text-blue-600 hover:text-blue-800">Fournisseurs</CustomLink>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-blue-600">Gestion des stocks</h1>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">
            Nouveau produit
          </button>
        </div>

        {/* Filtres */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Rechercher un produit..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Toutes les catégories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">
              Filtrer
            </button>
          </div>
        </div>

        {/* Tableau des stocks */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-6 py-3 text-left">Produit</th>
                <th className="px-6 py-3 text-left">Catégorie</th>
                <th className="px-6 py-3 text-left">Stock actuel</th>
                <th className="px-6 py-3 text-left">Stock min</th>
                <th className="px-6 py-3 text-left">Prix unitaire</th>
                <th className="px-6 py-3 text-left">Expiration</th>
                <th className="px-6 py-3 text-left">Statut</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product, index) => (
                <tr key={product.id} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                  <td className="px-6 py-4 font-semibold">{product.nom}</td>
                  <td className="px-6 py-4">{product.categorie}</td>
                  <td className="px-6 py-4 font-bold">{product.stock}</td>
                  <td className="px-6 py-4">{product.stockMin}</td>
                  <td className="px-6 py-4">{product.prixUnitaire} FCFA</td>
                  <td className="px-6 py-4">{product.dateExpiration}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-sm font-medium ${getStatusColor(product.statut)}`}>
                      {product.statut}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-200">
                        Modifier
                      </button>
                      <button className="bg-green-100 text-green-600 px-3 py-1 rounded text-sm hover:bg-green-200">
                        Réapprovisionner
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
            <h3 className="text-lg font-semibold text-gray-800">Total produits</h3>
            <p className="text-3xl font-bold text-blue-600">{products.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Stock faible</h3>
            <p className="text-3xl font-bold text-yellow-600">{products.filter(p => p.statut === 'Stock faible').length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Ruptures</h3>
            <p className="text-3xl font-bold text-red-600">{products.filter(p => p.statut === 'Rupture').length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Valeur stock</h3>
            <p className="text-2xl font-bold text-green-600">{products.reduce((sum, p) => sum + (p.stock * p.prixUnitaire), 0).toLocaleString()} FCFA</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Inventory;