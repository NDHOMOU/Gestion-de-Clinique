import { useState } from 'react';
import CustomLink from '../components/ui/CustomLink';

const NewAppointment = () => {
  const [appointment, setAppointment] = useState({
    patient: '',
    medecin: '',
    date: '',
    heure: '',
    motif: '',
    type: 'Consultation',
    priorite: 'Normal',
    notes: ''
  });

  const patients = [
    'Amina Nkomo',
    'Kwame Bello', 
    'Aisha Musa',
    'Fatou Asante',
    'Omar Diallo',
    'Zara Mballa'
  ];

  const medecins = [
    { nom: 'Dr. Ngozi Okafor', specialite: 'Cardiologie' },
    { nom: 'Dr. Fatou Diallo', specialite: 'Médecine générale' },
    { nom: 'Dr. Kofi Mensah', specialite: 'Pédiatrie' },
    { nom: 'Dr. Amara Kamga', specialite: 'Gynécologie' },
    { nom: 'Dr. Sekou Traore', specialite: 'Chirurgie' }
  ];

  const creneauxDisponibles = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
    '11:00', '11:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30', '17:00', '17:30'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Nouveau rendez-vous:', appointment);
    alert('Rendez-vous créé avec succès !');
    // Reset form
    setAppointment({
      patient: '',
      medecin: '',
      date: '',
      heure: '',
      motif: '',
      type: 'Consultation',
      priorite: 'Normal',
      notes: ''
    });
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
            <CustomLink to="/appointments" className="text-blue-600 hover:text-blue-800">Retour aux RDV</CustomLink>
            <CustomLink to="/dashboard" className="text-blue-600 hover:text-blue-800">Dashboard</CustomLink>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-blue-600 mb-8">Nouveau rendez-vous</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Formulaire */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Informations patient */}
                  <div className="border-b border-gray-200 pb-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Informations patient</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Patient *</label>
                        <select
                          value={appointment.patient}
                          onChange={(e) => setAppointment({...appointment, patient: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          required
                        >
                          <option value="">Sélectionner un patient</option>
                          {patients.map(patient => (
                            <option key={patient} value={patient}>{patient}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Type de rendez-vous</label>
                        <select
                          value={appointment.type}
                          onChange={(e) => setAppointment({...appointment, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="Consultation">Consultation</option>
                          <option value="Contrôle">Contrôle</option>
                          <option value="Urgence">Urgence</option>
                          <option value="Vaccination">Vaccination</option>
                          <option value="Bilan">Bilan de santé</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Informations rendez-vous */}
                  <div className="border-b border-gray-200 pb-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Planification</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Médecin *</label>
                        <select
                          value={appointment.medecin}
                          onChange={(e) => setAppointment({...appointment, medecin: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          required
                        >
                          <option value="">Sélectionner un médecin</option>
                          {medecins.map(medecin => (
                            <option key={medecin.nom} value={medecin.nom}>
                              {medecin.nom} - {medecin.specialite}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Priorité</label>
                        <select
                          value={appointment.priorite}
                          onChange={(e) => setAppointment({...appointment, priorite: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="Normal">Normal</option>
                          <option value="Urgent">Urgent</option>
                          <option value="Très urgent">Très urgent</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Date *</label>
                        <input
                          type="date"
                          value={appointment.date}
                          onChange={(e) => setAppointment({...appointment, date: e.target.value})}
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Heure *</label>
                        <select
                          value={appointment.heure}
                          onChange={(e) => setAppointment({...appointment, heure: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          required
                        >
                          <option value="">Sélectionner une heure</option>
                          {creneauxDisponibles.map(heure => (
                            <option key={heure} value={heure}>{heure}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Détails */}
                  <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Détails</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Motif de consultation *</label>
                        <textarea
                          value={appointment.motif}
                          onChange={(e) => setAppointment({...appointment, motif: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          rows={3}
                          placeholder="Décrivez le motif de la consultation..."
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Notes additionnelles</label>
                        <textarea
                          value={appointment.notes}
                          onChange={(e) => setAppointment({...appointment, notes: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          rows={2}
                          placeholder="Notes pour le médecin ou la secrétaire..."
                        />
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-end space-x-4 pt-6">
                    <CustomLink
                      to="/appointments"
                      className="px-6 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
                    >
                      Annuler
                    </CustomLink>
                    <button
                      type="submit"
                      className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      Créer le rendez-vous
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Résumé */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Résumé du rendez-vous</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Patient</label>
                    <p className="text-gray-800">{appointment.patient || 'Non sélectionné'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Médecin</label>
                    <p className="text-gray-800">{appointment.medecin || 'Non sélectionné'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Date et heure</label>
                    <p className="text-gray-800">
                      {appointment.date && appointment.heure 
                        ? `${appointment.date} à ${appointment.heure}`
                        : 'Non planifié'
                      }
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Type</label>
                    <p className="text-gray-800">{appointment.type}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Priorité</label>
                    <span className={`inline-block px-2 py-1 rounded text-sm ${
                      appointment.priorite === 'Urgent' || appointment.priorite === 'Très urgent'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {appointment.priorite}
                    </span>
                  </div>
                  {appointment.motif && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Motif</label>
                      <p className="text-gray-800 text-sm">{appointment.motif}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewAppointment;