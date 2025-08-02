import { useState } from 'react';
import CustomLink from '../components/ui/CustomLink';

const Births = () => {
  const [activeTab, setActiveTab] = useState('accouchements');
  const [selectedPeriod, setSelectedPeriod] = useState('mois');
  const [editingItem, setEditingItem] = useState(null);

  const [accouchements, setAccouchements] = useState([
    { id: 1, mere: 'Ouandji Ariane', dateAccouchement: '2024-01-15', heureAccouchement: '14:30', medecin: 'Dr. Kouamen Gael', typeAccouchement: 'Naturel', complications: 'Aucune' },
    { id: 2, mere: 'Mekedjou Madeleine', dateAccouchement: '2024-01-14', heureAccouchement: '08:15', medecin: 'Dr. Sandjong Linda', typeAccouchement: 'Césarienne', complications: 'Hémorragie contrôlée' },
    { id: 3, mere: 'Tchoumi Sandrine', dateAccouchement: '2023-12-20', heureAccouchement: '16:45', medecin: 'Dr. William Tamgue', typeAccouchement: 'Naturel', complications: 'Aucune' },
  ]);

  const [naissances, setNaissances] = useState([
    { id: 1, bebe: 'Bébé Ouandji', mere: 'Ouandji Ariane', dateNaissance: '2024-01-15', heureNaissance: '14:30', poids: '3.2kg', taille: '50cm', sexe: 'Fille', etatSante: 'Excellent' },
    { id: 2, bebe: 'Bébé Mekedjou', mere: 'Mekedjou Madeleine', dateNaissance: '2024-01-14', heureNaissance: '08:15', poids: '3.5kg', taille: '52cm', sexe: 'Garçon', etatSante: 'Bon' },
    { id: 3, bebe: 'Bébé Tchoumi', mere: 'Tchoumi Sandrine', dateNaissance: '2023-12-20', heureNaissance: '16:45', poids: '3.0kg', taille: '48cm', sexe: 'Fille', etatSante: 'Excellent' },
  ]);

  const handleEdit = (item, type) => {
    setEditingItem({ ...item, type });
  };

  const handleSave = () => {
    if (editingItem.type === 'accouchement') {
      setAccouchements(accouchements.map(a => a.id === editingItem.id ? editingItem : a));
    } else {
      setNaissances(naissances.map(n => n.id === editingItem.id ? editingItem : n));
    }
    setEditingItem(null);
  };

  const getStatsByPeriod = () => {
    const now = new Date();
    let filteredAccouchements, filteredNaissances;
    
    if (selectedPeriod === 'semaine') {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      filteredAccouchements = accouchements.filter(a => new Date(a.dateAccouchement) >= weekAgo);
      filteredNaissances = naissances.filter(n => new Date(n.dateNaissance) >= weekAgo);
    } else if (selectedPeriod === 'mois') {
      const monthAgo = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
      filteredAccouchements = accouchements.filter(a => new Date(a.dateAccouchement) >= monthAgo);
      filteredNaissances = naissances.filter(n => new Date(n.dateNaissance) >= monthAgo);
    } else {
      const yearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
      filteredAccouchements = accouchements.filter(a => new Date(a.dateAccouchement) >= yearAgo);
      filteredNaissances = naissances.filter(n => new Date(n.dateNaissance) >= yearAgo);
    }
    
    return { filteredAccouchements, filteredNaissances };
  };

  const { filteredAccouchements, filteredNaissances } = getStatsByPeriod();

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
            <CustomLink to="/patients" className="text-blue-600 hover:text-blue-800">Patients</CustomLink>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-blue-600 mb-8">Accouchements & Naissances</h1>

        <div className="flex justify-between items-center mb-8">
          <div className="bg-white rounded-lg shadow-md p-1">
            <button
              onClick={() => setActiveTab('accouchements')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'accouchements' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-blue-600 hover:bg-blue-50'
              }`}
            >
              Accouchements
            </button>
            <button
              onClick={() => setActiveTab('naissances')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'naissances' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-blue-600 hover:bg-blue-50'
              }`}
            >
              Naissances
            </button>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-1">
            <button
              onClick={() => setSelectedPeriod('semaine')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedPeriod === 'semaine' 
                  ? 'bg-green-600 text-white' 
                  : 'text-green-600 hover:bg-green-50'
              }`}
            >
              Semaine
            </button>
            <button
              onClick={() => setSelectedPeriod('mois')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedPeriod === 'mois' 
                  ? 'bg-green-600 text-white' 
                  : 'text-green-600 hover:bg-green-50'
              }`}
            >
              Mois
            </button>
            <button
              onClick={() => setSelectedPeriod('année')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedPeriod === 'année' 
                  ? 'bg-green-600 text-white' 
                  : 'text-green-600 hover:bg-green-50'
              }`}
            >
              Année
            </button>
          </div>
        </div>

        {activeTab === 'accouchements' && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="w-full">
              <thead className="bg-pink-600 text-white">
                <tr>
                  <th className="px-6 py-3 text-left">Mère</th>
                  <th className="px-6 py-3 text-left">Date</th>
                  <th className="px-6 py-3 text-left">Heure</th>
                  <th className="px-6 py-3 text-left">Médecin</th>
                  <th className="px-6 py-3 text-left">Type</th>
                  <th className="px-6 py-3 text-left">Complications</th>
                  <th className="px-6 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {accouchements.map((acc, index) => (
                  <tr key={acc.id} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-6 py-4 font-semibold">{acc.mere}</td>
                    <td className="px-6 py-4">{acc.dateAccouchement}</td>
                    <td className="px-6 py-4">{acc.heureAccouchement}</td>
                    <td className="px-6 py-4">{acc.medecin}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-sm ${
                        acc.typeAccouchement === 'Naturel' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                      }`}>
                        {acc.typeAccouchement}
                      </span>
                    </td>
                    <td className="px-6 py-4">{acc.complications}</td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => handleEdit(acc, 'accouchement')}
                          className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-200"
                        >
                          Modifier
                        </button>
                        <button 
                          onClick={() => alert(`Imprimer le certificat d'accouchement de ${acc.mere}`)}
                          className="bg-green-100 text-green-600 px-3 py-1 rounded text-sm hover:bg-green-200"
                        >
                          Imprimer
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'naissances' && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="w-full">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="px-6 py-3 text-left">Bébé</th>
                  <th className="px-6 py-3 text-left">Mère</th>
                  <th className="px-6 py-3 text-left">Date/Heure</th>
                  <th className="px-6 py-3 text-left">Poids</th>
                  <th className="px-6 py-3 text-left">Taille</th>
                  <th className="px-6 py-3 text-left">Sexe</th>
                  <th className="px-6 py-3 text-left">État santé</th>
                  <th className="px-6 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {naissances.map((naissance, index) => (
                  <tr key={naissance.id} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-6 py-4 font-semibold">{naissance.bebe}</td>
                    <td className="px-6 py-4">{naissance.mere}</td>
                    <td className="px-6 py-4">{naissance.dateNaissance} {naissance.heureNaissance}</td>
                    <td className="px-6 py-4">{naissance.poids}</td>
                    <td className="px-6 py-4">{naissance.taille}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-sm ${
                        naissance.sexe === 'Fille' ? 'bg-pink-100 text-pink-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {naissance.sexe}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 rounded text-sm bg-green-100 text-green-800">
                        {naissance.etatSante}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => handleEdit(naissance, 'naissance')}
                          className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-200"
                        >
                          Modifier
                        </button>
                        <button 
                          onClick={() => alert(`Imprimer l'acte de naissance de ${naissance.bebe}`)}
                          className="bg-green-100 text-green-600 px-3 py-1 rounded text-sm hover:bg-green-200"
                        >
                          Imprimer
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Accouchements ({selectedPeriod})</h3>
            <p className="text-3xl font-bold text-pink-600">{filteredAccouchements.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Naissances ({selectedPeriod})</h3>
            <p className="text-3xl font-bold text-blue-600">{filteredNaissances.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Accouchements naturels</h3>
            <p className="text-3xl font-bold text-green-600">{filteredAccouchements.filter(a => a.typeAccouchement === 'Naturel').length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Césariennes</h3>
            <p className="text-3xl font-bold text-orange-600">{filteredAccouchements.filter(a => a.typeAccouchement === 'Césarienne').length}</p>
          </div>
        </div>

        {/* Modal d'édition */}
        {editingItem && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
              <h2 className="text-2xl font-bold text-blue-600 mb-6">
                Modifier {editingItem.type === 'accouchement' ? 'l\'accouchement' : 'la naissance'}
              </h2>
              <div className="space-y-4">
                {editingItem.type === 'accouchement' ? (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Type d'accouchement</label>
                      <select
                        value={editingItem.typeAccouchement}
                        onChange={(e) => setEditingItem({...editingItem, typeAccouchement: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="Naturel">Naturel</option>
                        <option value="Césarienne">Césarienne</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Complications</label>
                      <input
                        type="text"
                        value={editingItem.complications}
                        onChange={(e) => setEditingItem({...editingItem, complications: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Poids</label>
                      <input
                        type="text"
                        value={editingItem.poids}
                        onChange={(e) => setEditingItem({...editingItem, poids: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Taille</label>
                      <input
                        type="text"
                        value={editingItem.taille}
                        onChange={(e) => setEditingItem({...editingItem, taille: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">État de santé</label>
                      <select
                        value={editingItem.etatSante}
                        onChange={(e) => setEditingItem({...editingItem, etatSante: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="Excellent">Excellent</option>
                        <option value="Bon">Bon</option>
                        <option value="Moyen">Moyen</option>
                        <option value="Critique">Critique</option>
                      </select>
                    </div>
                  </>
                )}
              </div>
              <div className="flex justify-end space-x-4 pt-6">
                <button
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Annuler
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Sauvegarder
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Births;