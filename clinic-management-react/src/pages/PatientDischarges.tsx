import { useState } from 'react';
import CustomLink from '../components/ui/CustomLink';

const PatientDischarges = () => {
  const [discharges, setDischarges] = useState([
    { id: 1, patient: 'Amina Bello', dateEntree: '2024-01-10', dateSortie: '2024-01-15', medecin: 'Dr. Ngozi Okafor', diagnostic: 'Pneumonie', typeSortie: 'Guérison', instructions: 'Repos 7 jours, médicaments prescrits' },
    { id: 2, patient: 'Kwame Asante', dateEntree: '2024-01-12', dateSortie: '2024-01-18', medecin: 'Dr. Fatou Diallo', diagnostic: 'Fracture fémur', typeSortie: 'Transfert', instructions: 'Suivi orthopédique, kinésithérapie' },
    { id: 3, patient: 'Aisha Musa', dateEntree: '2024-01-14', dateSortie: '2024-01-16', medecin: 'Dr. Kofi Mensah', diagnostic: 'Appendicite', typeSortie: 'Guérison', instructions: 'Contrôle dans 1 semaine' },
  ]);

  const [newDischarge, setNewDischarge] = useState({
    patient: '',
    dateEntree: '',
    dateSortie: '',
    medecin: '',
    diagnostic: '',
    typeSortie: '',
    instructions: ''
  });

  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const discharge = {
      id: discharges.length + 1,
      ...newDischarge
    };
    setDischarges([...discharges, discharge]);
    setNewDischarge({ patient: '', dateEntree: '', dateSortie: '', medecin: '', diagnostic: '', typeSortie: '', instructions: '' });
    setShowForm(false);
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
            <CustomLink to="/hospitalizations" className="text-blue-600 hover:text-blue-800">Hospitalisations</CustomLink>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-blue-600">Sorties patients</h1>
          <button 
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
          >
            Nouvelle sortie
          </button>
        </div>

        {/* Formulaire nouvelle sortie */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-2xl w-full mx-4 max-h-screen overflow-y-auto">
              <h2 className="text-2xl font-bold text-blue-600 mb-6">Nouvelle sortie patient</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Patient</label>
                    <select
                      value={newDischarge.patient}
                      onChange={(e) => setNewDischarge({...newDischarge, patient: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">Sélectionner un patient</option>
                      <option value="Amina Bello">Amina Bello</option>
                      <option value="Kwame Asante">Kwame Asante</option>
                      <option value="Aisha Musa">Aisha Musa</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Médecin</label>
                    <select
                      value={newDischarge.medecin}
                      onChange={(e) => setNewDischarge({...newDischarge, medecin: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">Sélectionner un médecin</option>
                      <option value="Dr. Ngozi Okafor">Dr. Ngozi Okafor</option>
                      <option value="Dr. Fatou Diallo">Dr. Fatou Diallo</option>
                      <option value="Dr. Kofi Mensah">Dr. Kofi Mensah</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date d'entrée</label>
                    <input
                      type="date"
                      value={newDischarge.dateEntree}
                      onChange={(e) => setNewDischarge({...newDischarge, dateEntree: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date de sortie</label>
                    <input
                      type="date"
                      value={newDischarge.dateSortie}
                      onChange={(e) => setNewDischarge({...newDischarge, dateSortie: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Diagnostic</label>
                  <input
                    type="text"
                    value={newDischarge.diagnostic}
                    onChange={(e) => setNewDischarge({...newDischarge, diagnostic: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type de sortie</label>
                  <select
                    value={newDischarge.typeSortie}
                    onChange={(e) => setNewDischarge({...newDischarge, typeSortie: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Sélectionner</option>
                    <option value="Guérison">Guérison</option>
                    <option value="Transfert">Transfert</option>
                    <option value="Sortie contre avis médical">Sortie contre avis médical</option>
                    <option value="Décès">Décès</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Instructions de sortie</label>
                  <textarea
                    value={newDischarge.instructions}
                    onChange={(e) => setNewDischarge({...newDischarge, instructions: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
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
                    Enregistrer
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Liste des sorties */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-6 py-3 text-left">Patient</th>
                <th className="px-6 py-3 text-left">Date entrée</th>
                <th className="px-6 py-3 text-left">Date sortie</th>
                <th className="px-6 py-3 text-left">Médecin</th>
                <th className="px-6 py-3 text-left">Diagnostic</th>
                <th className="px-6 py-3 text-left">Type sortie</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {discharges.map((discharge, index) => (
                <tr key={discharge.id} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                  <td className="px-6 py-4 font-semibold">{discharge.patient}</td>
                  <td className="px-6 py-4">{discharge.dateEntree}</td>
                  <td className="px-6 py-4">{discharge.dateSortie}</td>
                  <td className="px-6 py-4">{discharge.medecin}</td>
                  <td className="px-6 py-4">{discharge.diagnostic}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-sm ${
                      discharge.typeSortie === 'Guérison' ? 'bg-green-100 text-green-800' :
                      discharge.typeSortie === 'Transfert' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {discharge.typeSortie}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => alert(`Voir les détails de la sortie ${discharge.id}`)}
                        className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-200"
                      >
                        Voir
                      </button>
                      <button 
                        onClick={() => alert(`Imprimer le rapport de sortie de ${discharge.patient}`)}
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

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Sorties ce mois</h3>
            <p className="text-3xl font-bold text-blue-600">{discharges.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Guérisons</h3>
            <p className="text-3xl font-bold text-green-600">{discharges.filter(d => d.typeSortie === 'Guérison').length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Transferts</h3>
            <p className="text-3xl font-bold text-blue-600">{discharges.filter(d => d.typeSortie === 'Transfert').length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Durée moyenne</h3>
            <p className="text-3xl font-bold text-purple-600">5 jours</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDischarges;