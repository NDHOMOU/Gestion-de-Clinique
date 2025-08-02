import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../components/layout/DashboardLayout';
import { apiService, Prescription, Rendezvous } from '../services/api';

const Prescriptions = () => {
  const { user } = useAuth();
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [rendezvous, setRendezvous] = useState<Rendezvous[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPrescription, setNewPrescription] = useState<Prescription>({
    medicament: '',
    dosage: '',
    duree: '',
    instructions: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [prescriptionsData, rendezvousData] = await Promise.all([
        apiService.getPrescriptions(),
        apiService.getRendezvous(),
      ]);
      setPrescriptions(prescriptionsData);
      setRendezvous(rendezvousData);
    } catch (error) {
      console.error('Erreur lors du chargement:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddPrescription = async () => {
    try {
      const created = await apiService.createPrescription(newPrescription);
      setPrescriptions([...prescriptions, created]);
      setShowAddModal(false);
      setNewPrescription({ medicament: '', dosage: '', duree: '', instructions: '' });
    } catch (error) {
      console.error('Erreur lors de la création:', error);
    }
  };

  const canManagePrescriptions = user?.role === 'ADMIN' || user?.role === 'MEDECIN';

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Prescriptions</h1>
            <p className="text-gray-600">Gérez les prescriptions médicales</p>
          </div>
          {canManagePrescriptions && (
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <span>Nouvelle Prescription</span>
            </button>
          )}
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Médicament</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Dosage</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Durée</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Instructions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {prescriptions.map((prescription) => (
                <tr key={prescription.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {prescription.medicament}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {prescription.dosage}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {prescription.duree}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {prescription.instructions}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {showAddModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Nouvelle Prescription</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Médicament"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  value={newPrescription.medicament}
                  onChange={(e) => setNewPrescription({...newPrescription, medicament: e.target.value})}
                />
                <input
                  type="text"
                  placeholder="Dosage"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  value={newPrescription.dosage}
                  onChange={(e) => setNewPrescription({...newPrescription, dosage: e.target.value})}
                />
                <input
                  type="text"
                  placeholder="Durée"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  value={newPrescription.duree}
                  onChange={(e) => setNewPrescription({...newPrescription, duree: e.target.value})}
                />
                <textarea
                  placeholder="Instructions"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  value={newPrescription.instructions}
                  onChange={(e) => setNewPrescription({...newPrescription, instructions: e.target.value})}
                />
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button onClick={() => setShowAddModal(false)} className="px-4 py-2 text-gray-500">Annuler</button>
                <button onClick={handleAddPrescription} className="px-4 py-2 bg-blue-500 text-white rounded-md">Ajouter</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Prescriptions;