import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../components/layout/DashboardLayout';
import { apiService, Patient } from '../services/api';

const Patients = () => {
  const { user } = useAuth();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [newPatient, setNewPatient] = useState<Patient>({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    dateNaissance: '',
    antecedents: '',
    allergies: '',
    adresse: {
      street: '',
      houseNumber: '',
      postalCode: undefined,
      city: '',
      country: 'Cameroun',
    },
  });

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      const patientsData = await apiService.getPatients();
      setPatients(patientsData);
    } catch (error) {
      console.error('Erreur lors du chargement des patients:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddPatient = async () => {
    try {
      const createdPatient = await apiService.createPatient(newPatient);
      setPatients([...patients, createdPatient]);
      setShowAddModal(false);
      resetNewPatient();
    } catch (error) {
      console.error('Erreur lors de la création du patient:', error);
    }
  };

  const handleDeletePatient = async (id: number) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce patient ?')) {
      try {
        await apiService.deletePatient(id);
        setPatients(patients.filter(p => p.id !== id));
      } catch (error) {
        console.error('Erreur lors de la suppression du patient:', error);
      }
    }
  };

  const resetNewPatient = () => {
    setNewPatient({
      nom: '',
      prenom: '',
      email: '',
      telephone: '',
      dateNaissance: '',
      antecedents: '',
      allergies: '',
      adresse: {
        street: '',
        houseNumber: '',
        postalCode: undefined,
        city: '',
        country: 'Cameroun',
      },
    });
  };

  const filteredPatients = patients.filter(patient =>
    patient.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const canAddPatient = user?.role === 'ADMIN' || user?.role === 'SECRETAIRE';
  const canDeletePatient = user?.role === 'ADMIN';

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
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Gestion des Patients</h1>
            <p className="text-gray-600">Gérez les dossiers des patients de la clinique</p>
          </div>
          {canAddPatient && (
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <span>Nouveau Patient</span>
            </button>
          )}
        </div>

        {/* Search */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Rechercher un patient..."
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Patients List */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Liste des Patients ({filteredPatients.length})
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Patient
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date de naissance
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Adresse
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Antécédents
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredPatients.map((patient) => (
                  <tr key={patient.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 bg-blue-500 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-white">
                            {patient.prenom.charAt(0)}{patient.nom.charAt(0)}
                          </span>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {patient.prenom} {patient.nom}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{patient.email}</div>
                      <div className="text-sm text-gray-500">{patient.telephone}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {new Date(patient.dateNaissance).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div>{patient.adresse?.houseNumber} {patient.adresse?.street}</div>
                      <div className="text-gray-500">{patient.adresse?.city} {patient.adresse?.postalCode}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div>{patient.antecedents}</div>
                      {patient.allergies && (
                        <div className="text-red-600 text-xs">Allergies: {patient.allergies}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={() => setSelectedPatient(patient)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          Voir
                        </button>
                        {canDeletePatient && (
                          <button
                            onClick={() => handleDeletePatient(patient.id!)}
                            className="text-red-600 hover:text-red-900"
                          >
                            Supprimer
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Patient Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white max-h-screen overflow-y-auto">
              <div className="mt-3">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Nouveau Patient</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Prénom"
                      className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={newPatient.prenom}
                      onChange={(e) => setNewPatient({...newPatient, prenom: e.target.value})}
                    />
                    <input
                      type="text"
                      placeholder="Nom"
                      className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={newPatient.nom}
                      onChange={(e) => setNewPatient({...newPatient, nom: e.target.value})}
                    />
                  </div>
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={newPatient.email}
                    onChange={(e) => setNewPatient({...newPatient, email: e.target.value})}
                  />
                  <input
                    type="tel"
                    placeholder="Téléphone"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={newPatient.telephone}
                    onChange={(e) => setNewPatient({...newPatient, telephone: e.target.value})}
                  />
                  <input
                    type="date"
                    placeholder="Date de naissance"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={newPatient.dateNaissance}
                    onChange={(e) => setNewPatient({...newPatient, dateNaissance: e.target.value})}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Numéro"
                      className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={newPatient.adresse?.houseNumber}
                      onChange={(e) => setNewPatient({...newPatient, adresse: {...newPatient.adresse, houseNumber: e.target.value}})}
                    />
                    <input
                      type="text"
                      placeholder="Rue"
                      className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={newPatient.adresse?.street}
                      onChange={(e) => setNewPatient({...newPatient, adresse: {...newPatient.adresse, street: e.target.value}})}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Ville"
                      className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={newPatient.adresse?.city}
                      onChange={(e) => setNewPatient({...newPatient, adresse: {...newPatient.adresse, city: e.target.value}})}
                    />
                    <input
                      type="number"
                      placeholder="Code postal"
                      className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={newPatient.adresse?.postalCode || ''}
                      onChange={(e) => setNewPatient({...newPatient, adresse: {...newPatient.adresse, postalCode: parseInt(e.target.value) || undefined}})}
                    />
                  </div>
                  <textarea
                    placeholder="Antécédents médicaux"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={2}
                    value={newPatient.antecedents}
                    onChange={(e) => setNewPatient({...newPatient, antecedents: e.target.value})}
                  />
                  <textarea
                    placeholder="Allergies"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={2}
                    value={newPatient.allergies}
                    onChange={(e) => setNewPatient({...newPatient, allergies: e.target.value})}
                  />
                </div>
                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    onClick={() => {
                      setShowAddModal(false);
                      resetNewPatient();
                    }}
                    className="px-4 py-2 text-gray-500 hover:text-gray-700"
                  >
                    Annuler
                  </button>
                  <button
                    onClick={handleAddPatient}
                    className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                  >
                    Ajouter
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Patient Details Modal */}
        {selectedPatient && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
              <div className="mt-3">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Détails du Patient</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Nom complet</label>
                    <p className="text-sm text-gray-900">{selectedPatient.prenom} {selectedPatient.nom}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <p className="text-sm text-gray-900">{selectedPatient.email}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Téléphone</label>
                    <p className="text-sm text-gray-900">{selectedPatient.telephone}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Date de naissance</label>
                    <p className="text-sm text-gray-900">
                      {new Date(selectedPatient.dateNaissance).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Adresse</label>
                    <p className="text-sm text-gray-900">
                      {selectedPatient.adresse?.houseNumber} {selectedPatient.adresse?.street}<br />
                      {selectedPatient.adresse?.city} {selectedPatient.adresse?.postalCode}<br />
                      {selectedPatient.adresse?.country}
                    </p>
                  </div>
                  {selectedPatient.antecedents && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Antécédents</label>
                      <p className="text-sm text-gray-900">{selectedPatient.antecedents}</p>
                    </div>
                  )}
                  {selectedPatient.allergies && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Allergies</label>
                      <p className="text-sm text-red-600">{selectedPatient.allergies}</p>
                    </div>
                  )}
                </div>
                <div className="flex justify-end mt-6">
                  <button
                    onClick={() => setSelectedPatient(null)}
                    className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
                  >
                    Fermer
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Patients;