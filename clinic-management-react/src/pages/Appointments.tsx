import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../components/layout/DashboardLayout';
import { apiService, Rendezvous, Patient, Medecin } from '../services/api';

const Appointments = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Rendezvous[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [medecins, setMedecins] = useState<Medecin[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [newAppointment, setNewAppointment] = useState<Rendezvous>({
    dateHeureDebut: '',
    dateHeureFin: '',
    motif: '',
    salle: '',
    notes: '',
    statut: 'EN_ATTENTE',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [appointmentsData, patientsData, medecinsData] = await Promise.all([
        apiService.getRendezvous(),
        apiService.getPatients(),
        apiService.getMedecins(),
      ]);
      
      setAppointments(appointmentsData);
      setPatients(patientsData);
      setMedecins(medecinsData);
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddAppointment = async () => {
    try {
      const createdAppointment = await apiService.createRendezvous(newAppointment);
      setAppointments([...appointments, createdAppointment]);
      setShowAddModal(false);
      resetNewAppointment();
    } catch (error) {
      console.error('Erreur lors de la création du rendez-vous:', error);
    }
  };

  const handleUpdateStatus = async (id: number, newStatus: Rendezvous['statut']) => {
    try {
      const appointment = appointments.find(a => a.id === id);
      if (appointment) {
        const updatedAppointment = { ...appointment, statut: newStatus };
        if (newStatus === 'ANNULER') {
          updatedAppointment.dateAnnulation = new Date().toISOString();
        }
        await apiService.updateRendezvous(id, updatedAppointment);
        setAppointments(appointments.map(a => a.id === id ? updatedAppointment : a));
      }
    } catch (error) {
      console.error('Erreur lors de la mise à jour du statut:', error);
    }
  };

  const handleDeleteAppointment = async (id: number) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce rendez-vous ?')) {
      try {
        await apiService.deleteRendezvous(id);
        setAppointments(appointments.filter(a => a.id !== id));
      } catch (error) {
        console.error('Erreur lors de la suppression du rendez-vous:', error);
      }
    }
  };

  const resetNewAppointment = () => {
    setNewAppointment({
      dateHeureDebut: '',
      dateHeureFin: '',
      motif: '',
      salle: '',
      notes: '',
      statut: 'EN_ATTENTE',
    });
  };

  const filteredAppointments = appointments.filter(appointment =>
    appointment.dateHeureDebut.startsWith(selectedDate)
  );

  const getStatusColor = (status: Rendezvous['statut']) => {
    switch (status) {
      case 'EN_ATTENTE': return 'bg-gray-100 text-gray-800';
      case 'PLANIFIER': return 'bg-yellow-100 text-yellow-800';
      case 'CONFIRMER': return 'bg-green-100 text-green-800';
      case 'ANNULER': return 'bg-red-100 text-red-800';
      case 'TERMINER': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: Rendezvous['statut']) => {
    switch (status) {
      case 'EN_ATTENTE': return 'En attente';
      case 'PLANIFIER': return 'Planifié';
      case 'CONFIRMER': return 'Confirmé';
      case 'ANNULER': return 'Annulé';
      case 'TERMINER': return 'Terminé';
      default: return status;
    }
  };

  const canManageAppointments = user?.role === 'ADMIN' || user?.role === 'SECRETAIRE';
  const canViewAllAppointments = user?.role === 'ADMIN' || user?.role === 'SECRETAIRE';

  const displayedAppointments = canViewAllAppointments 
    ? filteredAppointments 
    : filteredAppointments.filter(a => a.medecin?.id === user?.id);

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
            <h1 className="text-2xl font-bold text-gray-900">Gestion des Rendez-vous</h1>
            <p className="text-gray-600">Planifiez et gérez les rendez-vous de la clinique</p>
          </div>
          {canManageAppointments && (
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <span>Nouveau Rendez-vous</span>
            </button>
          )}
        </div>

        {/* Date Filter */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-4">
            <label className="text-sm font-medium text-gray-700">Date :</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <span className="text-sm text-gray-500">
              {displayedAppointments.length} rendez-vous trouvé(s)
            </span>
          </div>
        </div>

        {/* Appointments List */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Rendez-vous du {new Date(selectedDate).toLocaleDateString('fr-FR')}
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Horaire
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Patient
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Médecin
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Motif
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Salle
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {displayedAppointments.map((appointment) => (
                  <tr key={appointment.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      <div>
                        <div className="font-medium">
                          {new Date(appointment.dateHeureDebut).toLocaleTimeString('fr-FR', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </div>
                        {appointment.dateHeureFin && (
                          <div className="text-xs text-gray-500">
                            à {new Date(appointment.dateHeureFin).toLocaleTimeString('fr-FR', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-8 w-8 bg-blue-500 rounded-full flex items-center justify-center">
                          <span className="text-xs font-medium text-white">
                            {appointment.patient?.prenom?.charAt(0)}{appointment.patient?.nom?.charAt(0)}
                          </span>
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">
                            {appointment.patient?.prenom} {appointment.patient?.nom}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div>{appointment.medecin?.prenom} {appointment.medecin?.nom}</div>
                      {appointment.medecin?.specialite && (
                        <div className="text-xs text-gray-500">{appointment.medecin.specialite}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div>{appointment.motif}</div>
                      {appointment.notes && (
                        <div className="text-xs text-gray-500 mt-1">{appointment.notes}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {appointment.salle}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(appointment.statut)}`}>
                        {getStatusText(appointment.statut)}
                      </span>
                      {appointment.dateAnnulation && (
                        <div className="text-xs text-red-500 mt-1">
                          Annulé le {new Date(appointment.dateAnnulation).toLocaleDateString('fr-FR')}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        {canManageAppointments && appointment.statut === 'EN_ATTENTE' && (
                          <button
                            onClick={() => handleUpdateStatus(appointment.id!, 'PLANIFIER')}
                            className="text-yellow-600 hover:text-yellow-900"
                          >
                            Planifier
                          </button>
                        )}
                        {canManageAppointments && appointment.statut === 'PLANIFIER' && (
                          <button
                            onClick={() => handleUpdateStatus(appointment.id!, 'CONFIRMER')}
                            className="text-green-600 hover:text-green-900"
                          >
                            Confirmer
                          </button>
                        )}
                        {canManageAppointments && appointment.statut !== 'ANNULER' && appointment.statut !== 'TERMINER' && (
                          <button
                            onClick={() => handleUpdateStatus(appointment.id!, 'ANNULER')}
                            className="text-red-600 hover:text-red-900"
                          >
                            Annuler
                          </button>
                        )}
                        {user?.role === 'MEDECIN' && appointment.statut === 'CONFIRMER' && (
                          <button
                            onClick={() => handleUpdateStatus(appointment.id!, 'TERMINER')}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            Terminer
                          </button>
                        )}
                        {canManageAppointments && (
                          <button
                            onClick={() => handleDeleteAppointment(appointment.id!)}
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

        {/* Add Appointment Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white max-h-screen overflow-y-auto">
              <div className="mt-3">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Nouveau Rendez-vous</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Patient</label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      onChange={(e) => {
                        const patient = patients.find(p => p.id === parseInt(e.target.value));
                        setNewAppointment({...newAppointment, patient});
                      }}
                    >
                      <option value="">Sélectionner un patient</option>
                      {patients.map(patient => (
                        <option key={patient.id} value={patient.id}>
                          {patient.prenom} {patient.nom}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Médecin</label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      onChange={(e) => {
                        const medecin = medecins.find(m => m.id === parseInt(e.target.value));
                        setNewAppointment({...newAppointment, medecin});
                      }}
                    >
                      <option value="">Sélectionner un médecin</option>
                      {medecins.map(medecin => (
                        <option key={medecin.id} value={medecin.id}>
                          {medecin.prenom} {medecin.nom} {medecin.specialite && `- ${medecin.specialite}`}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date et heure de début</label>
                    <input
                      type="datetime-local"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={newAppointment.dateHeureDebut}
                      onChange={(e) => setNewAppointment({...newAppointment, dateHeureDebut: e.target.value})}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date et heure de fin (optionnel)</label>
                    <input
                      type="datetime-local"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={newAppointment.dateHeureFin}
                      onChange={(e) => setNewAppointment({...newAppointment, dateHeureFin: e.target.value})}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Salle</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={newAppointment.salle}
                      onChange={(e) => setNewAppointment({...newAppointment, salle: e.target.value})}
                      placeholder="Ex: Cabinet 1, Salle A..."
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Motif</label>
                    <textarea
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows={3}
                      value={newAppointment.motif}
                      onChange={(e) => setNewAppointment({...newAppointment, motif: e.target.value})}
                      placeholder="Motif de la consultation..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Notes (optionnel)</label>
                    <textarea
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows={2}
                      value={newAppointment.notes}
                      onChange={(e) => setNewAppointment({...newAppointment, notes: e.target.value})}
                      placeholder="Notes additionnelles..."
                    />
                  </div>
                </div>
                
                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    onClick={() => {
                      setShowAddModal(false);
                      resetNewAppointment();
                    }}
                    className="px-4 py-2 text-gray-500 hover:text-gray-700"
                  >
                    Annuler
                  </button>
                  <button
                    onClick={handleAddAppointment}
                    disabled={!newAppointment.patient || !newAppointment.medecin || !newAppointment.dateHeureDebut}
                    className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    Ajouter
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

export default Appointments;