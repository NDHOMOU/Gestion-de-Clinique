import { useParams } from 'react-router-dom';
import CustomLink from '../components/ui/CustomLink';

const PatientView = () => {
  const { id } = useParams();
  
  // Données simulées du patient
  const patient = {
    id: 1,
    nom: 'Nkomo',
    prenom: 'Amina',
    age: 28,
    sexe: 'Féminin',
    telephone: '+237 677 123 456',
    email: 'amina.nkomo@email.cm',
    adresse: 'Quartier Bastos, Yaoundé',
    profession: 'Enseignante',
    situationMatrimoniale: 'Mariée',
    personneContact: 'Bello Nkomo (Époux) - +237 699 987 654',
    numeroAssurance: 'CNPS001234',
    compagnieAssurance: 'CNPS',
    dateInscription: '2023-06-15',
    groupeSanguin: 'O+',
    allergies: 'Pénicilline, Fruits de mer',
    antecedentsMedicaux: 'Hypertension, Diabète type 2',
    medicamentsActuels: 'Metformine 850mg, Lisinopril 10mg'
  };

  const consultations = [
    { id: 1, date: '2024-01-15', medecin: 'Dr. Ngozi Okafor', motif: 'Contrôle diabète', diagnostic: 'Diabète bien contrôlé', prescription: 'Continuer traitement actuel' },
    { id: 2, date: '2024-01-10', medecin: 'Dr. Fatou Diallo', motif: 'Douleurs abdominales', diagnostic: 'Gastrite', prescription: 'Oméprazole 20mg, régime alimentaire' },
    { id: 3, date: '2023-12-20', medecin: 'Dr. Kofi Mensah', motif: 'Bilan de santé', diagnostic: 'État général satisfaisant', prescription: 'Vitamines, contrôle dans 3 mois' }
  ];

  const examens = [
    { id: 1, date: '2024-01-15', type: 'Glycémie à jeun', resultat: '1.2 g/L', normal: 'Normal (< 1.26 g/L)' },
    { id: 2, date: '2024-01-15', type: 'HbA1c', resultat: '7.2%', normal: 'Limite (< 7%)' },
    { id: 3, date: '2024-01-10', type: 'Échographie abdominale', resultat: 'Gastrite chronique', normal: 'Pathologique' }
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
            <CustomLink to="/patients" className="text-blue-600 hover:text-blue-800">Retour aux patients</CustomLink>
            <CustomLink to="/dashboard" className="text-blue-600 hover:text-blue-800">Dashboard</CustomLink>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-blue-600">Dossier Patient</h1>
          <div className="flex space-x-3">
            <CustomLink
              to={`/patients/${id}/edit`}
              className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700"
            >
              Modifier
            </CustomLink>
            <CustomLink
              to={`/appointments/new?patient=${id}`}
              className="bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700"
            >
              Nouveau RDV
            </CustomLink>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Informations personnelles */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex items-center mb-6">
                <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mr-4">
                  {patient.prenom.charAt(0)}{patient.nom.charAt(0)}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{patient.prenom} {patient.nom}</h2>
                  <p className="text-gray-600">{patient.age} ans • {patient.sexe}</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-500">Téléphone</label>
                  <p className="text-gray-800">{patient.telephone}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Email</label>
                  <p className="text-gray-800">{patient.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Adresse</label>
                  <p className="text-gray-800">{patient.adresse}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Profession</label>
                  <p className="text-gray-800">{patient.profession}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Situation matrimoniale</label>
                  <p className="text-gray-800">{patient.situationMatrimoniale}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Personne à contacter</label>
                  <p className="text-gray-800">{patient.personneContact}</p>
                </div>
              </div>
            </div>

            {/* Informations médicales */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Informations médicales</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-500">Groupe sanguin</label>
                  <p className="text-gray-800">{patient.groupeSanguin}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Allergies</label>
                  <p className="text-red-600">{patient.allergies}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Antécédents médicaux</label>
                  <p className="text-gray-800">{patient.antecedentsMedicaux}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Médicaments actuels</label>
                  <p className="text-gray-800">{patient.medicamentsActuels}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Assurance</label>
                  <p className="text-gray-800">{patient.compagnieAssurance} - {patient.numeroAssurance}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Historique médical */}
          <div className="lg:col-span-2">
            {/* Consultations récentes */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Consultations récentes</h3>
              <div className="space-y-4">
                {consultations.map((consultation) => (
                  <div key={consultation.id} className="border-l-4 border-blue-500 pl-4 py-2">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-gray-800">{consultation.motif}</h4>
                      <span className="text-sm text-gray-500">{consultation.date}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-1"><strong>Médecin:</strong> {consultation.medecin}</p>
                    <p className="text-sm text-gray-600 mb-1"><strong>Diagnostic:</strong> {consultation.diagnostic}</p>
                    <p className="text-sm text-gray-600"><strong>Prescription:</strong> {consultation.prescription}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Examens et résultats */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Examens et résultats</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Date</th>
                      <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Examen</th>
                      <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Résultat</th>
                      <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Interprétation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {examens.map((examen) => (
                      <tr key={examen.id}>
                        <td className="px-4 py-2 text-sm text-gray-600">{examen.date}</td>
                        <td className="px-4 py-2 text-sm font-medium text-gray-800">{examen.type}</td>
                        <td className="px-4 py-2 text-sm text-gray-800">{examen.resultat}</td>
                        <td className="px-4 py-2 text-sm">
                          <span className={`px-2 py-1 rounded text-xs ${
                            examen.normal.includes('Normal') ? 'bg-green-100 text-green-800' :
                            examen.normal.includes('Limite') ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {examen.normal}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientView;