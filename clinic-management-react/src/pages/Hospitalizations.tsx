import { useState } from 'react';
import CustomLink from '../components/ui/CustomLink';

const Hospitalizations = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const hospitalizations = [
    { id: 1, patient: 'Youzeu Clemence', chambre: '101', dateEntree: '2024-01-10', dateSortie: '2024-01-15', medecin: 'Dr. Kouamen', diagnostic: 'Pneumonie', statut: 'Sortie' },
    { id: 2, patient: 'Ngandio Arnaud', chambre: '205', dateEntree: '2024-01-12', dateSortie: null, medecin: 'Dr. Mballa', diagnostic: 'Fracture fémur', statut: 'Hospitalisé' },
    { id: 3, patient: 'Assehe Marie-Claire', chambre: '103', dateEntree: '2024-01-14', dateSortie: '2024-01-16', medecin: 'Dr. Assehe', diagnostic: 'Appendicite', statut: 'Programmée' },
  ];

  const filteredHospitalizations = hospitalizations.filter(hosp =>
    hosp.patient.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
        <h1 className="text-3xl font-bold text-blue-600 mb-8">Hospitalisations</h1>

        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <input
            type="text"
            placeholder="Rechercher une hospitalisation..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-6 py-3 text-left">Patient</th>
                <th className="px-6 py-3 text-left">Chambre</th>
                <th className="px-6 py-3 text-left">Date entrée</th>
                <th className="px-6 py-3 text-left">Date sortie</th>
                <th className="px-6 py-3 text-left">Médecin</th>
                <th className="px-6 py-3 text-left">Diagnostic</th>
                <th className="px-6 py-3 text-left">Statut</th>
              </tr>
            </thead>
            <tbody>
              {filteredHospitalizations.map((hosp, index) => (
                <tr key={hosp.id} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                  <td className="px-6 py-4 font-semibold">{hosp.patient}</td>
                  <td className="px-6 py-4">{hosp.chambre}</td>
                  <td className="px-6 py-4">{hosp.dateEntree}</td>
                  <td className="px-6 py-4">{hosp.dateSortie || 'En cours'}</td>
                  <td className="px-6 py-4">{hosp.medecin}</td>
                  <td className="px-6 py-4">{hosp.diagnostic}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-sm ${
                      hosp.statut === 'Sortie' ? 'bg-green-100 text-green-800' :
                      hosp.statut === 'Hospitalisé' ? 'bg-red-100 text-red-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {hosp.statut}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Patients hospitalisés</h3>
            <p className="text-3xl font-bold text-red-600">{hospitalizations.filter(h => h.statut === 'Hospitalisé').length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Sorties ce mois</h3>
            <p className="text-3xl font-bold text-green-600">{hospitalizations.filter(h => h.statut === 'Sortie').length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Lits disponibles</h3>
            <p className="text-3xl font-bold text-blue-600">15</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hospitalizations;