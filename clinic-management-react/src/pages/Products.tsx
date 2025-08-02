import { useState } from 'react';
import CustomLink from '../components/ui/CustomLink';

const Products = () => {
  const [products, setProducts] = useState([
    { id: 1, nom: 'Paracétamol 500mg', description: 'Antalgique et antipyrétique', categorie: 'Médicament', prix: 500, unite: 'comprimé', prescription: true, actif: true },
    { id: 2, nom: 'Amoxicilline 250mg', description: 'Antibiotique à large spectre', categorie: 'Antibiotique', prix: 2500, unite: 'gélule', prescription: true, actif: true },
    { id: 3, nom: 'Seringues 5ml', description: 'Seringues jetables stériles', categorie: 'Matériel médical', prix: 150, unite: 'pièce', prescription: false, actif: true },
    { id: 4, nom: 'Consultation générale', description: 'Consultation médecine générale', categorie: 'Service', prix: 15000, unite: 'consultation', prescription: false, actif: true },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newProduct, setNewProduct] = useState({
    nom: '',
    description: '',
    categorie: '',
    prix: 0,
    unite: '',
    prescription: false
  });

  const categories = ['Médicament', 'Antibiotique', 'Matériel médical', 'Service', 'Consommable'];
  const unites = ['comprimé', 'gélule', 'ml', 'pièce', 'consultation', 'séance'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const product = {
      id: products.length + 1,
      ...newProduct,
      actif: true
    };
    setProducts([...products, product]);
    setNewProduct({ nom: '', description: '', categorie: '', prix: 0, unite: '', prescription: false });
    setShowForm(false);
  };

  const toggleStatus = (id: number) => {
    setProducts(products.map(p => 
      p.id === id ? { ...p, actif: !p.actif } : p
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
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-blue-600">Gestion des produits</h1>
          <button 
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
          >
            Nouveau produit
          </button>
        </div>

        {/* Formulaire nouveau produit */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
              <h2 className="text-2xl font-bold text-blue-600 mb-6">Nouveau produit</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nom du produit</label>
                  <input
                    type="text"
                    value={newProduct.nom}
                    onChange={(e) => setNewProduct({...newProduct, nom: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
                  <select
                    value={newProduct.categorie}
                    onChange={(e) => setNewProduct({...newProduct, categorie: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Sélectionner</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Prix (FCFA)</label>
                    <input
                      type="number"
                      value={newProduct.prix}
                      onChange={(e) => setNewProduct({...newProduct, prix: parseInt(e.target.value)})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Unité</label>
                    <select
                      value={newProduct.unite}
                      onChange={(e) => setNewProduct({...newProduct, unite: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">Sélectionner</option>
                      {unites.map(unite => (
                        <option key={unite} value={unite}>{unite}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={newProduct.prescription}
                    onChange={(e) => setNewProduct({...newProduct, prescription: e.target.checked})}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label className="ml-2 block text-sm text-gray-700">
                    Nécessite une prescription
                  </label>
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
                    Créer
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Liste des produits */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-6 py-3 text-left">Nom</th>
                <th className="px-6 py-3 text-left">Description</th>
                <th className="px-6 py-3 text-left">Catégorie</th>
                <th className="px-6 py-3 text-left">Prix</th>
                <th className="px-6 py-3 text-left">Unité</th>
                <th className="px-6 py-3 text-left">Prescription</th>
                <th className="px-6 py-3 text-left">Statut</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product, index) => (
                <tr key={product.id} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                  <td className="px-6 py-4 font-semibold">{product.nom}</td>
                  <td className="px-6 py-4 text-sm">{product.description}</td>
                  <td className="px-6 py-4">{product.categorie}</td>
                  <td className="px-6 py-4 font-semibold">{product.prix.toLocaleString()} FCFA</td>
                  <td className="px-6 py-4">{product.unite}</td>
                  <td className="px-6 py-4">
                    {product.prescription ? (
                      <span className="px-2 py-1 bg-red-100 text-red-800 rounded text-sm">Oui</span>
                    ) : (
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">Non</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-sm ${
                      product.actif ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {product.actif ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-200">
                        Modifier
                      </button>
                      <button 
                        onClick={() => toggleStatus(product.id)}
                        className={`px-3 py-1 rounded text-sm ${
                          product.actif 
                            ? 'bg-red-100 text-red-600 hover:bg-red-200' 
                            : 'bg-green-100 text-green-600 hover:bg-green-200'
                        }`}
                      >
                        {product.actif ? 'Désactiver' : 'Activer'}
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
            <h3 className="text-lg font-semibold text-gray-800">Produits actifs</h3>
            <p className="text-3xl font-bold text-green-600">{products.filter(p => p.actif).length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Avec prescription</h3>
            <p className="text-3xl font-bold text-red-600">{products.filter(p => p.prescription).length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Catégories</h3>
            <p className="text-3xl font-bold text-purple-600">{categories.length}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;