import { useState } from 'react';
import CustomLink from '../components/ui/CustomLink';

const WaitingQueue = () => {
  const [queue, setQueue] = useState([
    { id: 1, patient: 'Ouandji Ariane', medecin: 'Dr. Kouamen Gael', heureArrivee: '08:30', tempsAttente: '15 min', priorite: 'Normal', statut: 'En attente' },
    { id: 2, patient: 'Mekedjou Madeleine', medecin: 'Dr. Sandjong Linda', heureArrivee: '09:00', tempsAttente: '45 min', priorite: 'Urgent', statut: 'En consultation' },
    { id: 3, patient: 'Tchoumi Sandrine', medecin: 'Dr. William Tamgue', heureArrivee: '09:15', tempsAttente: '30 min', priorite: 'Normal', statut: 'En attente' },
  ]);

  const handleStatusChange = (id: number, newStatus: string) => {
    setQueue(queue.map(item => 
      item.id === id ? { ...item, statut: newStatus } : item
    ));
  };

  const handleAppeler = (id: number, patientName: string) => {
    alert(`${patientName} est appelé(e) en consultation`);
    handleStatusChange(id, 'En consultation');
  };

  const handleTerminer = (id: number, patientName: string) => {
    alert(`Consultation de ${patientName} terminée`);
    setQueue(queue.filter(item => item.id !== id));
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
            <CustomLink to="/appointments" className="text-blue-600 hover:text-blue-800">Rendez-vous</CustomLink>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-blue-600 mb-8">File d'attente</h1>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-6 py-3 text-left">Patient</th>
                <th className="px-6 py-3 text-left">Médecin</th>
                <th className="px-6 py-3 text-left">Heure arrivée</th>
                <th className="px-6 py-3 text-left">Temps d'attente</th>
                <th className="px-6 py-3 text-left">Priorité</th>
                <th className="px-6 py-3 text-left">Statut</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {queue.map((item, index) => (
                <tr key={item.id} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                  <td className="px-6 py-4 font-semibold">{item.patient}</td>
                  <td className="px-6 py-4">{item.medecin}</td>
                  <td className="px-6 py-4">{item.heureArrivee}</td>
                  <td className="px-6 py-4">{item.tempsAttente}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-sm ${
                      item.priorite === 'Urgent' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {item.priorite}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-sm ${
                      item.statut === 'En consultation' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {item.statut}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      {item.statut === 'En attente' && (
                        <button 
                          onClick={() => handleAppeler(item.id, item.patient)}
                          className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-200"
                        >
                          Appeler
                        </button>
                      )}
                      {item.statut === 'En consultation' && (
                        <button 
                          onClick={() => handleTerminer(item.id, item.patient)}
                          className="bg-green-100 text-green-600 px-3 py-1 rounded text-sm hover:bg-green-200"
                        >
                          Terminer
                        </button>
                      )}
                      <button className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-sm hover:bg-gray-200">
                        Détails
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">En attente</h3>
            <p className="text-3xl font-bold text-yellow-600">{queue.filter(q => q.statut === 'En attente').length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">En consultation</h3>
            <p className="text-3xl font-bold text-blue-600">{queue.filter(q => q.statut === 'En consultation').length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Temps moyen</h3>
            <p className="text-3xl font-bold text-green-600">25 min</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Urgences</h3>
            <p className="text-3xl font-bold text-red-600">{queue.filter(q => q.priorite === 'Urgent').length}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaitingQueue;