import { useState } from 'react';
import CustomLink from '../components/ui/CustomLink';

const Insurance = () => {
  const [activeTab, setActiveTab] = useState('compagnies');

  const compagnies = [
    { id: 1, nom: 'CNPS', contact: 'Service Médical', telephone: '+237 222 123 456', email: 'medical@cnps.cm', tauxCouverture: 80, statut: 'Actif' },
    { id: 2, nom: 'SAHAM Assurance', contact: 'Marie Kamga', telephone: '+237 677 987 654', email: 'sante@saham.cm', tauxCouverture: 70, statut: 'Actif' },
    { id: 3, nom: 'Allianz Cameroun', contact: 'Jean Mballa', telephone: '+237 655 456 789', email: 'medical@allianz.cm', tauxCouverture: 90, statut: 'Inactif' },
  ];

  const remboursements = [
    { id: 1, patient: 'Youzeu Clemence', compagnie: 'CNPS', montantTotal: 50000, montantRembourse: 40000, dateConsultation: '2024-01-10', dateRemboursement: '2024-01-15', statut: 'Remboursé' },
    { id: 2, patient: 'Ngandio Arnaud', compagnie: 'SAHAM Assurance', montantTotal: 75000, montantRembourse: 52500, dateConsultation: '2024-01-12', dateRemboursement: null, statut: 'En cours' },
    { id: 3, patient: 'Assehe Marie-Claire', compagnie: 'CNPS', montantTotal: 30000, montantRembourse: 24000, dateConsultation: '2024-01-14', dateRemboursement: null, statut: 'Soumis' },
  ];

  const patients = [
    { id: 1, nom: 'Youzeu Clemence', numeroAssure: 'CNPS001234', compagnie: 'CNPS', validite: '2024-12-31', statut: 'Actif' },
    { id: 2, nom: 'Ngandio Arnaud', numeroAssure: 'SAH567890', compagnie: 'SAHAM Assurance', validite: '2024-06-30', statut: 'Actif' },
    { id: 3, nom: 'Assehe Marie-Claire', numeroAssure: 'CNPS005678', compagnie: 'CNPS', validite: '2024-03-15', statut: 'Expiré' },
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
        <h1 className="text-3xl font-bold text-blue-600 mb-8">Gestion des assurances</h1>

        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg shadow-md p-1">
            <button
              onClick={() => setActiveTab('compagnies')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'compagnies' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-blue-600 hover:bg-blue-50'
              }`}
            >
              Compagnies
            </button>
            <button
              onClick={() => setActiveTab('remboursements')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'remboursements' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-blue-600 hover:bg-blue-50'
              }`}
            >
              Remboursements
            </button>
            <button
              onClick={() => setActiveTab('patients')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'patients' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-blue-600 hover:bg-blue-50'
              }`}
            >
              Patients assurés
            </button>
          </div>
        </div>

        {activeTab === 'compagnies' && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="px-6 py-4 bg-blue-600 text-white flex justify-between items-center">
              <h2 className="text-xl font-bold">Compagnies d'assurance</h2>
              <button className="bg-blue-500 hover:bg-blue-400 px-4 py-2 rounded">
                Nouvelle compagnie
              </button>
            </div>
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left">Nom</th>
                  <th className="px-6 py-3 text-left">Contact</th>
                  <th className="px-6 py-3 text-left">Téléphone</th>
                  <th className="px-6 py-3 text-left">Email</th>
                  <th className="px-6 py-3 text-left">Taux couverture</th>
                  <th className="px-6 py-3 text-left">Statut</th>
                  <th className="px-6 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {compagnies.map((compagnie, index) => (
                  <tr key={compagnie.id} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-6 py-4 font-semibold">{compagnie.nom}</td>
                    <td className="px-6 py-4">{compagnie.contact}</td>
                    <td className="px-6 py-4">{compagnie.telephone}</td>
                    <td className="px-6 py-4">{compagnie.email}</td>
                    <td className="px-6 py-4 font-semibold text-green-600">{compagnie.tauxCouverture}%</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-sm ${
                        compagnie.statut === 'Actif' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {compagnie.statut}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-200">
                          Modifier
                        </button>
                        <button className="bg-green-100 text-green-600 px-3 py-1 rounded text-sm hover:bg-green-200">
                          Contrat
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'remboursements' && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="px-6 py-4 bg-green-600 text-white flex justify-between items-center">
              <h2 className="text-xl font-bold">Demandes de remboursement</h2>
              <button className="bg-green-500 hover:bg-green-400 px-4 py-2 rounded">
                Nouvelle demande
              </button>
            </div>
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left">Patient</th>
                  <th className="px-6 py-3 text-left">Compagnie</th>
                  <th className="px-6 py-3 text-left">Montant total</th>
                  <th className="px-6 py-3 text-left">Montant remboursé</th>
                  <th className="px-6 py-3 text-left">Date consultation</th>
                  <th className="px-6 py-3 text-left">Date remboursement</th>
                  <th className="px-6 py-3 text-left">Statut</th>
                </tr>
              </thead>
              <tbody>
                {remboursements.map((remb, index) => (
                  <tr key={remb.id} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-6 py-4 font-semibold">{remb.patient}</td>
                    <td className="px-6 py-4">{remb.compagnie}</td>
                    <td className="px-6 py-4 font-semibold">{remb.montantTotal.toLocaleString()} FCFA</td>
                    <td className="px-6 py-4 font-semibold text-green-600">{remb.montantRembourse.toLocaleString()} FCFA</td>
                    <td className="px-6 py-4">{remb.dateConsultation}</td>
                    <td className="px-6 py-4">{remb.dateRemboursement || 'En attente'}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-sm ${
                        remb.statut === 'Remboursé' ? 'bg-green-100 text-green-800' :
                        remb.statut === 'En cours' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {remb.statut}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'patients' && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="px-6 py-4 bg-purple-600 text-white">
              <h2 className="text-xl font-bold">Patients assurés</h2>
            </div>
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left">Patient</th>
                  <th className="px-6 py-3 text-left">Numéro assuré</th>
                  <th className="px-6 py-3 text-left">Compagnie</th>
                  <th className="px-6 py-3 text-left">Validité</th>
                  <th className="px-6 py-3 text-left">Statut</th>
                  <th className="px-6 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {patients.map((patient, index) => (
                  <tr key={patient.id} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-6 py-4 font-semibold">{patient.nom}</td>
                    <td className="px-6 py-4">{patient.numeroAssure}</td>
                    <td className="px-6 py-4">{patient.compagnie}</td>
                    <td className="px-6 py-4">{patient.validite}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-sm ${
                        patient.statut === 'Actif' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {patient.statut}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-200">
                          Vérifier
                        </button>
                        <button className="bg-green-100 text-green-600 px-3 py-1 rounded text-sm hover:bg-green-200">
                          Renouveler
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
            <h3 className="text-lg font-semibold text-gray-800">Compagnies actives</h3>
            <p className="text-3xl font-bold text-blue-600">{compagnies.filter(c => c.statut === 'Actif').length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Patients assurés</h3>
            <p className="text-3xl font-bold text-green-600">{patients.filter(p => p.statut === 'Actif').length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Remboursements en cours</h3>
            <p className="text-3xl font-bold text-yellow-600">{remboursements.filter(r => r.statut !== 'Remboursé').length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Montant remboursé</h3>
            <p className="text-2xl font-bold text-purple-600">{remboursements.reduce((sum, r) => sum + r.montantRembourse, 0).toLocaleString()} FCFA</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insurance;