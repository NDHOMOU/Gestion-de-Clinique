import { useState } from 'react';
import CustomLink from '../components/ui/CustomLink';

const Laboratory = () => {
  const [activeTab, setActiveTab] = useState('analyses');

  const analyses = [
    { id: 1, patient: 'Youzeu Clemence', typeAnalyse: 'Prise de sang', datePrelevement: '2024-01-15', dateResultat: '2024-01-16', technicien: 'Labo Fouda', statut: 'Terminé', resultat: 'Normal' },
    { id: 2, patient: 'Ngandio Arnaud', typeAnalyse: 'Urine', datePrelevement: '2024-01-14', dateResultat: null, technicien: 'Labo Essomba', statut: 'En cours', resultat: null },
  ];

  const radiologie = [
    { id: 1, patient: 'Assehe Marie-Claire', typeExamen: 'Radio thorax', dateExamen: '2024-01-15', radiologue: 'Dr. Tchoumi', statut: 'Terminé', resultat: 'RAS' },
    { id: 2, patient: 'Pierre Moreau', typeExamen: 'IRM cérébrale', dateExamen: '2024-01-16', radiologue: 'Dr. Tchoumi', statut: 'Programmé', resultat: null },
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
            <CustomLink to="/patients" className="text-blue-600 hover:text-blue-800">Patients</CustomLink>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-blue-600 mb-8">Laboratoire & Radiologie</h1>

        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg shadow-md p-1">
            <button
              onClick={() => setActiveTab('analyses')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'analyses' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-blue-600 hover:bg-blue-50'
              }`}
            >
              Analyses laboratoire
            </button>
            <button
              onClick={() => setActiveTab('radiologie')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'radiologie' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-blue-600 hover:bg-blue-50'
              }`}
            >
              Radiologie
            </button>
          </div>
        </div>

        {activeTab === 'analyses' && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="w-full">
              <thead className="bg-green-600 text-white">
                <tr>
                  <th className="px-6 py-3 text-left">Patient</th>
                  <th className="px-6 py-3 text-left">Type analyse</th>
                  <th className="px-6 py-3 text-left">Date prélèvement</th>
                  <th className="px-6 py-3 text-left">Date résultat</th>
                  <th className="px-6 py-3 text-left">Technicien</th>
                  <th className="px-6 py-3 text-left">Statut</th>
                  <th className="px-6 py-3 text-left">Résultat</th>
                </tr>
              </thead>
              <tbody>
                {analyses.map((analyse, index) => (
                  <tr key={analyse.id} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-6 py-4 font-semibold">{analyse.patient}</td>
                    <td className="px-6 py-4">{analyse.typeAnalyse}</td>
                    <td className="px-6 py-4">{analyse.datePrelevement}</td>
                    <td className="px-6 py-4">{analyse.dateResultat || 'En attente'}</td>
                    <td className="px-6 py-4">{analyse.technicien}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-sm ${
                        analyse.statut === 'Terminé' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {analyse.statut}
                      </span>
                    </td>
                    <td className="px-6 py-4">{analyse.resultat || 'En attente'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'radiologie' && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="w-full">
              <thead className="bg-purple-600 text-white">
                <tr>
                  <th className="px-6 py-3 text-left">Patient</th>
                  <th className="px-6 py-3 text-left">Type examen</th>
                  <th className="px-6 py-3 text-left">Date examen</th>
                  <th className="px-6 py-3 text-left">Radiologue</th>
                  <th className="px-6 py-3 text-left">Statut</th>
                  <th className="px-6 py-3 text-left">Résultat</th>
                </tr>
              </thead>
              <tbody>
                {radiologie.map((radio, index) => (
                  <tr key={radio.id} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-6 py-4 font-semibold">{radio.patient}</td>
                    <td className="px-6 py-4">{radio.typeExamen}</td>
                    <td className="px-6 py-4">{radio.dateExamen}</td>
                    <td className="px-6 py-4">{radio.radiologue}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-sm ${
                        radio.statut === 'Terminé' ? 'bg-green-100 text-green-800' : 
                        radio.statut === 'Programmé' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {radio.statut}
                      </span>
                    </td>
                    <td className="px-6 py-4">{radio.resultat || 'En attente'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Analyses en cours</h3>
            <p className="text-3xl font-bold text-yellow-600">{analyses.filter(a => a.statut === 'En cours').length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Analyses terminées</h3>
            <p className="text-3xl font-bold text-green-600">{analyses.filter(a => a.statut === 'Terminé').length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Examens radio</h3>
            <p className="text-3xl font-bold text-purple-600">{radiologie.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Résultats disponibles</h3>
            <p className="text-3xl font-bold text-blue-600">15</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Laboratory;