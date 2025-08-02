import { useState } from 'react';
import CustomLink from '../components/ui/CustomLink';

const Consultations = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const consultations = [
    { id: 1, patient: 'Youzeu Clemence', medecin: 'Dr. Kouamen', date: '2024-01-15', heure: '09:00', motif: 'Douleurs thoraciques', diagnostic: 'Angine de poitrine', statut: 'Terminée' },
    { id: 2, patient: 'Ngandio Arnaud', medecin: 'Dr. Mballa', date: '2024-01-15', heure: '10:30', motif: 'Contrôle routine', diagnostic: 'RAS', statut: 'En cours' },
    { id: 3, patient: 'Assehe Marie-Claire', medecin: 'Dr. Assehe', date: '2024-01-15', heure: '14:00', motif: 'Vaccination', diagnostic: 'Vaccination COVID', statut: 'Programmée' },
  ];

  const filteredConsultations = consultations.filter(consultation =>
    consultation.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
    consultation.medecin.toLowerCase().includes(searchTerm.toLowerCase())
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
            <CustomLink to="/appointments" className="text-blue-600 hover:text-blue-800">Rendez-vous</CustomLink>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-blue-600 mb-8">Consultations</h1>

        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <input
            type="text"
            placeholder="Rechercher une consultation..."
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
                <th className="px-6 py-3 text-left">Médecin</th>
                <th className="px-6 py-3 text-left">Date/Heure</th>
                <th className="px-6 py-3 text-left">Motif</th>
                <th className="px-6 py-3 text-left">Diagnostic</th>
                <th className="px-6 py-3 text-left">Statut</th>
              </tr>
            </thead>
            <tbody>
              {filteredConsultations.map((consultation, index) => (
                <tr key={consultation.id} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                  <td className="px-6 py-4 font-semibold">{consultation.patient}</td>
                  <td className="px-6 py-4">{consultation.medecin}</td>
                  <td className="px-6 py-4">{consultation.date} {consultation.heure}</td>
                  <td className="px-6 py-4">{consultation.motif}</td>
                  <td className="px-6 py-4">{consultation.diagnostic}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-sm ${
                      consultation.statut === 'Terminée' ? 'bg-green-100 text-green-800' :
                      consultation.statut === 'En cours' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {consultation.statut}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Consultations;