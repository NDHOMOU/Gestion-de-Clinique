import { useState } from 'react';
import CustomLink from '../components/ui/CustomLink';

const BedManagement = () => {
  const [beds, setBeds] = useState([
    { id: 1, numero: '101', service: 'Cardiologie', patient: 'Youzeu Clemence', dateAdmission: '2024-01-10', statut: 'Occupé', etat: 'Propre' },
    { id: 2, numero: '102', service: 'Cardiologie', patient: null, dateAdmission: null, statut: 'Libre', etat: 'Propre' },
    { id: 3, numero: '201', service: 'Chirurgie', patient: 'Ngandio Arnaud', dateAdmission: '2024-01-12', statut: 'Occupé', etat: 'Nettoyage' },
    { id: 4, numero: '202', service: 'Chirurgie', patient: null, dateAdmission: null, statut: 'Maintenance', etat: 'Réparation' },
  ]);

  const handleStatusChange = (id: number, newStatus: string) => {
    setBeds(beds.map(bed => 
      bed.id === id ? { ...bed, statut: newStatus } : bed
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
            <CustomLink to="/hospitalizations" className="text-blue-600 hover:text-blue-800">Hospitalisations</CustomLink>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-blue-600 mb-8">Gestion des lits</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
          {beds.map((bed) => (
            <div key={bed.id} className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${
              bed.statut === 'Occupé' ? 'border-red-500' :
              bed.statut === 'Libre' ? 'border-green-500' :
              'border-yellow-500'
            }`}>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-800">Lit {bed.numero}</h3>
                <span className={`px-2 py-1 rounded text-sm font-medium ${
                  bed.statut === 'Occupé' ? 'bg-red-100 text-red-800' :
                  bed.statut === 'Libre' ? 'bg-green-100 text-green-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {bed.statut}
                </span>
              </div>
              
              <div className="space-y-2 mb-4">
                <p className="text-gray-600"><strong>Service:</strong> {bed.service}</p>
                {bed.patient && (
                  <>
                    <p className="text-gray-600"><strong>Patient:</strong> {bed.patient}</p>
                    <p className="text-gray-600"><strong>Admission:</strong> {bed.dateAdmission}</p>
                  </>
                )}
                <p className="text-gray-600"><strong>État:</strong> {bed.etat}</p>
              </div>

              <div className="flex space-x-2">
                {bed.statut === 'Libre' && (
                  <button 
                    onClick={() => handleStatusChange(bed.id, 'Occupé')}
                    className="bg-red-100 text-red-600 px-3 py-1 rounded text-sm hover:bg-red-200"
                  >
                    Occuper
                  </button>
                )}
                {bed.statut === 'Occupé' && (
                  <button 
                    onClick={() => handleStatusChange(bed.id, 'Libre')}
                    className="bg-green-100 text-green-600 px-3 py-1 rounded text-sm hover:bg-green-200"
                  >
                    Libérer
                  </button>
                )}
                <button className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-200">
                  Détails
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Lits occupés</h3>
            <p className="text-3xl font-bold text-red-600">{beds.filter(b => b.statut === 'Occupé').length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Lits libres</h3>
            <p className="text-3xl font-bold text-green-600">{beds.filter(b => b.statut === 'Libre').length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">En maintenance</h3>
            <p className="text-3xl font-bold text-yellow-600">{beds.filter(b => b.statut === 'Maintenance').length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Taux occupation</h3>
            <p className="text-3xl font-bold text-blue-600">{Math.round((beds.filter(b => b.statut === 'Occupé').length / beds.length) * 100)}%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BedManagement;