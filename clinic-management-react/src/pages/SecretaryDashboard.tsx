import { useState } from 'react';
import CustomLink from '../components/ui/CustomLink';

const SecretaryDashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('aujourd\'hui');

  const rdvData = {
    'aujourd\'hui': { total: 24, confirmes: 18, annules: 3, en_attente: 3 },
    'semaine': { total: 156, confirmes: 120, annules: 18, en_attente: 18 },
    'mois': { total: 680, confirmes: 520, annules: 80, en_attente: 80 }
  };

  const prescriptionsData = {
    'aujourd\'hui': { total: 18, delivrees: 15, en_attente: 3 },
    'semaine': { total: 125, delivrees: 100, en_attente: 25 },
    'mois': { total: 540, delivrees: 450, en_attente: 90 }
  };

  const prochainRdv = [
    { heure: '09:00', patient: 'Ouandji Ariane', medecin: 'Dr. Kouamen Gael', motif: 'Contrôle diabète' },
    { heure: '09:30', patient: 'Mekedjou Madeleine', medecin: 'Dr. Sandjong Linda', motif: 'Consultation générale' },
    { heure: '10:00', patient: 'Tchoumi Sandrine', medecin: 'Dr. William Tamgue', motif: 'Vaccination' },
    { heure: '10:30', patient: 'Nkengue Patricia', medecin: 'Dr. Kouamen Gael', motif: 'Suivi grossesse' }
  ];

  const tachesJour = [
    { id: 1, tache: 'Confirmer RDV de 14h avec Ouandji Ariane', priorite: 'Haute', termine: false },
    { id: 2, tache: 'Préparer dossiers pour Dr. Sandjong Linda', priorite: 'Moyenne', termine: true },
    { id: 3, tache: 'Rappeler Mekedjou Madeleine pour résultats', priorite: 'Haute', termine: false },
    { id: 4, tache: 'Mettre à jour planning de demain', priorite: 'Basse', termine: false }
  ];

  const [taches, setTaches] = useState(tachesJour);

  const toggleTache = (id: number) => {
    setTaches(taches.map(t => t.id === id ? { ...t, termine: !t.termine } : t));
  };

  const currentData = rdvData[selectedPeriod];
  const currentPrescriptions = prescriptionsData[selectedPeriod];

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
            <CustomLink to="/dashboard" className="text-blue-600 hover:text-blue-800">Dashboard principal</CustomLink>
            <CustomLink to="/appointments" className="text-blue-600 hover:text-blue-800">Rendez-vous</CustomLink>
            <CustomLink to="/prescriptions" className="text-blue-600 hover:text-blue-800">Prescriptions</CustomLink>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-blue-600">Tableaux de bord - Secrétaire</h1>
          
          <div className="bg-white rounded-lg shadow-md p-1">
            <button
              onClick={() => setSelectedPeriod('aujourd\'hui')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedPeriod === 'aujourd\'hui' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-blue-600 hover:bg-blue-50'
              }`}
            >
              Aujourd'hui
            </button>
            <button
              onClick={() => setSelectedPeriod('semaine')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedPeriod === 'semaine' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-blue-600 hover:bg-blue-50'
              }`}
            >
              Semaine
            </button>
            <button
              onClick={() => setSelectedPeriod('mois')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedPeriod === 'mois' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-blue-600 hover:bg-blue-50'
              }`}
            >
              Mois
            </button>
          </div>
        </div>

        {/* Statistiques principales */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Total RDV</h3>
            <p className="text-3xl font-bold text-blue-600">{currentData.total}</p>
            <p className="text-sm text-gray-500 capitalize">{selectedPeriod}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">RDV confirmés</h3>
            <p className="text-3xl font-bold text-green-600">{currentData.confirmes}</p>
            <p className="text-sm text-gray-500">{Math.round((currentData.confirmes / currentData.total) * 100)}% du total</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">Prescriptions</h3>
            <p className="text-3xl font-bold text-purple-600">{currentPrescriptions.total}</p>
            <p className="text-sm text-gray-500">{currentPrescriptions.delivrees} délivrées</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800">En attente</h3>
            <p className="text-3xl font-bold text-yellow-600">{currentData.en_attente}</p>
            <p className="text-sm text-gray-500">RDV à confirmer</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Prochains rendez-vous */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Prochains rendez-vous</h2>
            <div className="space-y-3">
              {prochainRdv.map((rdv, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div>
                    <div className="flex items-center space-x-3">
                      <span className="font-bold text-blue-600">{rdv.heure}</span>
                      <span className="font-semibold text-gray-800">{rdv.patient}</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      {rdv.medecin} - {rdv.motif}
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="bg-green-100 text-green-600 px-3 py-1 rounded text-sm hover:bg-green-200">
                      Confirmer
                    </button>
                    <button className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-200">
                      Modifier
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tâches du jour */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Tâches du jour</h2>
            <div className="space-y-3">
              {taches.map((tache) => (
                <div key={tache.id} className={`p-3 rounded-lg border-l-4 ${
                  tache.termine ? 'bg-green-50 border-green-500' : 
                  tache.priorite === 'Haute' ? 'bg-red-50 border-red-500' :
                  tache.priorite === 'Moyenne' ? 'bg-yellow-50 border-yellow-500' :
                  'bg-gray-50 border-gray-500'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={tache.termine}
                        onChange={() => toggleTache(tache.id)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <span className={`${tache.termine ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                        {tache.tache}
                      </span>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      tache.priorite === 'Haute' ? 'bg-red-100 text-red-800' :
                      tache.priorite === 'Moyenne' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {tache.priorite}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Actions rapides */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Actions rapides</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <CustomLink
              to="/appointments/new"
              className="bg-blue-100 text-blue-600 p-4 rounded-lg text-center hover:bg-blue-200 transition-colors"
            >
              <div className="text-2xl mb-2">📅</div>
              <div className="font-semibold">Nouveau RDV</div>
            </CustomLink>
            <CustomLink
              to="/patients"
              className="bg-green-100 text-green-600 p-4 rounded-lg text-center hover:bg-green-200 transition-colors"
            >
              <div className="text-2xl mb-2">👥</div>
              <div className="font-semibold">Patients</div>
            </CustomLink>
            <CustomLink
              to="/prescriptions"
              className="bg-purple-100 text-purple-600 p-4 rounded-lg text-center hover:bg-purple-200 transition-colors"
            >
              <div className="text-2xl mb-2">💊</div>
              <div className="font-semibold">Prescriptions</div>
            </CustomLink>
            <CustomLink
              to="/waiting"
              className="bg-orange-100 text-orange-600 p-4 rounded-lg text-center hover:bg-orange-200 transition-colors"
            >
              <div className="text-2xl mb-2">⏳</div>
              <div className="font-semibold">File d'attente</div>
            </CustomLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecretaryDashboard;