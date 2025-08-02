import { useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';

interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  dosage: string;
  stockQuantity: number;
  minStockLevel: number;
  expiryDate: string;
  unitPrice: number;
  supplier: string;
}

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Paracétamol',
    category: 'Analgésique',
    description: 'Comprimés 500mg',
    dosage: '1-2 comprimés toutes les 4-6 heures',
    stockQuantity: 150,
    minStockLevel: 50,
    expiryDate: '2024-06-30',
    unitPrice: 2.5,
    supplier: 'Pharma Plus',
  },
  {
    id: '2',
    name: 'Amoxicilline',
    category: 'Antibiotique',
    description: 'Gélules 500mg',
    dosage: '1 gélule 3 fois par jour',
    stockQuantity: 80,
    minStockLevel: 30,
    expiryDate: '2023-12-15',
    unitPrice: 5.75,
    supplier: 'MediStock',
  },
  {
    id: '3',
    name: 'Ibuprofène',
    category: 'Anti-inflammatoire',
    description: 'Comprimés 400mg',
    dosage: '1 comprimé 3 fois par jour',
    stockQuantity: 25,
    minStockLevel: 40,
    expiryDate: '2024-03-20',
    unitPrice: 3.2,
    supplier: 'Pharma Plus',
  },
  {
    id: '4',
    name: 'Oméprazole',
    category: 'Anti-acide',
    description: 'Gélules 20mg',
    dosage: '1 gélule par jour',
    stockQuantity: 60,
    minStockLevel: 20,
    expiryDate: '2024-08-10',
    unitPrice: 4.5,
    supplier: 'MediStock',
  },
  {
    id: '5',
    name: 'Loratadine',
    category: 'Antihistaminique',
    description: 'Comprimés 10mg',
    dosage: '1 comprimé par jour',
    stockQuantity: 45,
    minStockLevel: 15,
    expiryDate: '2024-05-25',
    unitPrice: 6.8,
    supplier: 'Pharma Plus',
  },
];

const Pharmacy = () => {
  const [products] = useState<Product[]>(mockProducts);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [stockFilter, setStockFilter] = useState<'all' | 'low' | 'normal'>('all');

  const categories = Array.from(new Set(products.map(product => product.category)));

  const filteredProducts = products.filter(product => {
    // Search filter
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Category filter
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    
    // Stock level filter
    const matchesStock = stockFilter === 'all' ||
                        (stockFilter === 'low' && product.stockQuantity < product.minStockLevel) ||
                        (stockFilter === 'normal' && product.stockQuantity >= product.minStockLevel);
    
    return matchesSearch && matchesCategory && matchesStock;
  });

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Pharmacie</h1>
        <p className="text-gray-600">Gérez les médicaments et les stocks de la pharmacie.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 text-blue-800 mr-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <div>
              <p className="text-sm text-gray-500">Total produits</p>
              <p className="text-2xl font-bold text-gray-900">{products.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-red-100 text-red-800 mr-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div>
              <p className="text-sm text-gray-500">Stock faible</p>
              <p className="text-2xl font-bold text-gray-900">
                {products.filter(p => p.stockQuantity < p.minStockLevel).length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-yellow-100 text-yellow-800 mr-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-sm text-gray-500">Bientôt expirés</p>
              <p className="text-2xl font-bold text-gray-900">
                {products.filter(p => {
                  const expiryDate = new Date(p.expiryDate);
                  const threeMonthsFromNow = new Date();
                  threeMonthsFromNow.setMonth(threeMonthsFromNow.getMonth() + 3);
                  return expiryDate <= threeMonthsFromNow;
                }).length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 text-green-800 mr-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-sm text-gray-500">Valeur du stock</p>
              <p className="text-2xl font-bold text-gray-900">
                {products.reduce((total, p) => total + (p.unitPrice * p.stockQuantity), 0).toFixed(2)} €
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div className="flex flex-col md:flex-row md:space-x-4 space-y-2 md:space-y-0 mb-4 md:mb-0">
            <div className="relative">
              <input
                type="text"
                placeholder="Rechercher un produit..."
                className="form-input pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            
            <select
              className="form-input"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">Toutes les catégories</option>
              {categories.map((category, index) => (
                <option key={index} value={category}>{category}</option>
              ))}
            </select>
            
            <select
              className="form-input"
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value as 'all' | 'low' | 'normal')}
            >
              <option value="all">Tous les niveaux de stock</option>
              <option value="low">Stock faible</option>
              <option value="normal">Stock normal</option>
            </select>
          </div>
          
          <button
            className="btn btn-primary"
            onClick={() => {
              setSelectedProduct(null);
              setIsModalOpen(true);
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            Nouveau produit
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Produit
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Catégorie
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stock
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Prix unitaire
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date d'expiration
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.map((product) => {
                const isLowStock = product.stockQuantity < product.minStockLevel;
                const expiryDate = new Date(product.expiryDate);
                const threeMonthsFromNow = new Date();
                threeMonthsFromNow.setMonth(threeMonthsFromNow.getMonth() + 3);
                const isNearExpiry = expiryDate <= threeMonthsFromNow;
                
                return (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{product.name}</div>
                      <div className="text-xs text-gray-500">{product.description}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{product.category}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`text-sm font-medium ${isLowStock ? 'text-red-600' : 'text-gray-900'}`}>
                        {product.stockQuantity} unités
                      </div>
                      <div className="text-xs text-gray-500">Min: {product.minStockLevel}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{product.unitPrice.toFixed(2)} €</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`text-sm ${isNearExpiry ? 'text-yellow-600 font-medium' : 'text-gray-900'}`}>
                        {new Date(product.expiryDate).toLocaleDateString('fr-FR')}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => {
                          setSelectedProduct(product);
                          setIsModalOpen(true);
                          alert(`Édition de ${product.name}`);
                        }}
                        className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-200 mr-3"
                      >
                        Éditer
                      </button>
                      <button
                        onClick={() => {
                          setSelectedProduct(product);
                          alert(`Affichage des détails de ${product.name}`);
                        }}
                        className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-200"
                      >
                        Voir
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500">
                    Aucun produit trouvé
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedProduct && !isModalOpen && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Détails du produit</h2>
            <button
              onClick={() => setSelectedProduct(null)}
              className="text-gray-500 hover:text-gray-700"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Informations générales</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-500">Nom du produit</p>
                  <p className="font-medium">{selectedProduct.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Description</p>
                  <p className="font-medium">{selectedProduct.description}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Catégorie</p>
                  <p className="font-medium">{selectedProduct.category}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Dosage</p>
                  <p className="font-medium">{selectedProduct.dosage}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Fournisseur</p>
                  <p className="font-medium">{selectedProduct.supplier}</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Informations de stock</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-500">Quantité en stock</p>
                  <p className={`font-medium ${selectedProduct.stockQuantity < selectedProduct.minStockLevel ? 'text-red-600' : 'text-gray-900'}`}>
                    {selectedProduct.stockQuantity} unités
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Niveau minimum de stock</p>
                  <p className="font-medium">{selectedProduct.minStockLevel} unités</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Date d'expiration</p>
                  <p className="font-medium">
                    {new Date(selectedProduct.expiryDate).toLocaleDateString('fr-FR')}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Prix unitaire</p>
                  <p className="font-medium">{selectedProduct.unitPrice.toFixed(2)} €</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Valeur totale</p>
                  <p className="font-medium">{(selectedProduct.unitPrice * selectedProduct.stockQuantity).toFixed(2)} €</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Historique des mouvements</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Type
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Quantité
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Utilisateur
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Notes
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">15/06/2023</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        Entrée
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">+50</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Marie (Pharmacien)</td>
                    <td className="px-6 py-4 text-sm text-gray-900">Réapprovisionnement</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">12/06/2023</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                        Sortie
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">-10</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Dr. Kouamen</td>
                    <td className="px-6 py-4 text-sm text-gray-900">Prescription patient Ngandio Arnaud</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">10/06/2023</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                        Sortie
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">-5</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Dr. Bernard</td>
                    <td className="px-6 py-4 text-sm text-gray-900">Prescription patient Tchoumi Sandrine</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 flex space-x-4">
            <button 
              onClick={() => alert(`Éditer ${selectedProduct?.name}`)}
              className="btn btn-primary"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
              Éditer
            </button>
            <button className="btn btn-secondary">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              Ajouter au stock
            </button>
            <button className="btn bg-red-600 text-white hover:bg-red-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
              Retirer du stock
            </button>
          </div>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                {selectedProduct ? 'Modifier le produit' : 'Nouveau produit'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="form-label">Nom du produit</label>
                  <input
                    type="text"
                    id="name"
                    className="form-input"
                    defaultValue={selectedProduct?.name || ''}
                  />
                </div>
                <div>
                  <label htmlFor="category" className="form-label">Catégorie</label>
                  <input
                    type="text"
                    id="category"
                    className="form-input"
                    defaultValue={selectedProduct?.category || ''}
                    list="categories"
                  />
                  <datalist id="categories">
                    {categories.map((category, index) => (
                      <option key={index} value={category} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label htmlFor="description" className="form-label">Description</label>
                  <input
                    type="text"
                    id="description"
                    className="form-input"
                    defaultValue={selectedProduct?.description || ''}
                  />
                </div>
                <div>
                  <label htmlFor="dosage" className="form-label">Dosage</label>
                  <input
                    type="text"
                    id="dosage"
                    className="form-input"
                    defaultValue={selectedProduct?.dosage || ''}
                  />
                </div>
                <div>
                  <label htmlFor="stockQuantity" className="form-label">Quantité en stock</label>
                  <input
                    type="number"
                    id="stockQuantity"
                    className="form-input"
                    defaultValue={selectedProduct?.stockQuantity || 0}
                    min="0"
                  />
                </div>
                <div>
                  <label htmlFor="minStockLevel" className="form-label">Niveau minimum de stock</label>
                  <input
                    type="number"
                    id="minStockLevel"
                    className="form-input"
                    defaultValue={selectedProduct?.minStockLevel || 0}
                    min="0"
                  />
                </div>
                <div>
                  <label htmlFor="expiryDate" className="form-label">Date d'expiration</label>
                  <input
                    type="date"
                    id="expiryDate"
                    className="form-input"
                    defaultValue={selectedProduct?.expiryDate || ''}
                  />
                </div>
                <div>
                  <label htmlFor="unitPrice" className="form-label">Prix unitaire (€)</label>
                  <input
                    type="number"
                    id="unitPrice"
                    className="form-input"
                    defaultValue={selectedProduct?.unitPrice || 0}
                    min="0"
                    step="0.01"
                  />
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="supplier" className="form-label">Fournisseur</label>
                  <input
                    type="text"
                    id="supplier"
                    className="form-input"
                    defaultValue={selectedProduct?.supplier || ''}
                  />
                </div>
              </div>

              <div className="mt-8 flex justify-end space-x-4">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setIsModalOpen(false)}
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  {selectedProduct ? 'Mettre à jour' : 'Créer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default Pharmacy;