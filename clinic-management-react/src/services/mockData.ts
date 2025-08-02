import { Patient, RendezVous, ChatMessage, User } from './api';

// Mock Users
export const mockUsers: User[] = [
  {
    id: 1,
    nom: 'Admin',
    prenom: 'Administrateur',
    email: 'admin@clinique.com',
    role: 'ADMIN',
  },
  {
    id: 2,
    nom: 'Dupont',
    prenom: 'Dr. Jean',
    email: 'doctor@clinique.com',
    role: 'MEDECIN',
  },
  {
    id: 3,
    nom: 'Martin',
    prenom: 'Marie',
    email: 'secretary@clinique.com',
    role: 'SECRETAIRE',
  },
];

// Mock Patients
export const mockPatients: Patient[] = [
  {
    id: 1,
    nom: 'Dupont',
    prenom: 'Jean',
    email: 'jean.dupont@email.com',
    telephone: '+237 699 123 456',
    dateNaissance: '1985-03-15',
    adresse: {
      rue: '123 Rue de la Paix',
      ville: 'Yaoundé',
      codePostal: '1000',
    },
  },
  {
    id: 2,
    nom: 'Martin',
    prenom: 'Marie',
    email: 'marie.martin@email.com',
    telephone: '+237 677 987 654',
    dateNaissance: '1990-07-22',
    adresse: {
      rue: '456 Avenue des Fleurs',
      ville: 'Douala',
      codePostal: '2000',
    },
  },
  {
    id: 3,
    nom: 'Nguyen',
    prenom: 'Paul',
    email: 'paul.nguyen@email.com',
    telephone: '+237 655 555 123',
    dateNaissance: '1978-11-08',
    adresse: {
      rue: '789 Boulevard Central',
      ville: 'Bafoussam',
      codePostal: '3000',
    },
  },
  {
    id: 4,
    nom: 'Kamga',
    prenom: 'Sylvie',
    email: 'sylvie.kamga@email.com',
    telephone: '+237 622 444 789',
    dateNaissance: '1992-12-03',
    adresse: {
      rue: '321 Rue des Palmiers',
      ville: 'Yaoundé',
      codePostal: '1001',
    },
  },
  {
    id: 5,
    nom: 'Fokou',
    prenom: 'Pierre',
    email: 'pierre.fokou@email.com',
    telephone: '+237 699 876 543',
    dateNaissance: '1975-06-18',
    adresse: {
      rue: '654 Avenue de l\'Indépendance',
      ville: 'Douala',
      codePostal: '2001',
    },
  },
];

// Mock Appointments
export const mockAppointments: RendezVous[] = [
  {
    id: 1,
    dateHeure: '2024-01-15T09:00:00',
    motif: 'Consultation générale',
    statut: 'CONFIRME',
    patientId: 1,
    medecinId: 2,
    patient: mockPatients[0],
    medecin: mockUsers[1],
  },
  {
    id: 2,
    dateHeure: '2024-01-15T10:30:00',
    motif: 'Suivi médical',
    statut: 'PROGRAMME',
    patientId: 2,
    medecinId: 2,
    patient: mockPatients[1],
    medecin: mockUsers[1],
  },
  {
    id: 3,
    dateHeure: '2024-01-15T14:00:00',
    motif: 'Contrôle post-opératoire',
    statut: 'CONFIRME',
    patientId: 3,
    medecinId: 2,
    patient: mockPatients[2],
    medecin: mockUsers[1],
  },
  {
    id: 4,
    dateHeure: '2024-01-16T08:30:00',
    motif: 'Consultation pédiatrique',
    statut: 'PROGRAMME',
    patientId: 4,
    medecinId: 2,
    patient: mockPatients[3],
    medecin: mockUsers[1],
  },
  {
    id: 5,
    dateHeure: '2024-01-16T11:00:00',
    motif: 'Bilan de santé',
    statut: 'PROGRAMME',
    patientId: 5,
    medecinId: 2,
    patient: mockPatients[4],
    medecin: mockUsers[1],
  },
];

// Mock Messages
export const mockMessages: ChatMessage[] = [
  {
    id: 1,
    contenu: 'Bonjour, comment allez-vous ?',
    dateEnvoi: '2024-01-15T09:00:00',
    expediteurId: 2,
    destinataireId: 1,
    statut: 'LU',
    expediteur: mockUsers[1],
    destinataire: mockUsers[0],
  },
  {
    id: 2,
    contenu: 'Très bien merci ! Et vous ?',
    dateEnvoi: '2024-01-15T09:05:00',
    expediteurId: 1,
    destinataireId: 2,
    statut: 'LU',
    expediteur: mockUsers[0],
    destinataire: mockUsers[1],
  },
  {
    id: 3,
    contenu: 'Pouvez-vous vérifier le planning de demain ?',
    dateEnvoi: '2024-01-15T10:00:00',
    expediteurId: 2,
    destinataireId: 3,
    statut: 'RECU',
    expediteur: mockUsers[1],
    destinataire: mockUsers[2],
  },
  {
    id: 4,
    contenu: 'Bien sûr, je m\'en occupe tout de suite.',
    dateEnvoi: '2024-01-15T10:05:00',
    expediteurId: 3,
    destinataireId: 2,
    statut: 'ENVOYE',
    expediteur: mockUsers[2],
    destinataire: mockUsers[1],
  },
  {
    id: 5,
    contenu: 'N\'oubliez pas la réunion de 14h.',
    dateEnvoi: '2024-01-15T13:45:00',
    expediteurId: 1,
    destinataireId: 2,
    statut: 'RECU',
    expediteur: mockUsers[0],
    destinataire: mockUsers[1],
  },
];

// Mock Dashboard Stats
export const mockDashboardStats = {
  totalPatients: mockPatients.length,
  rendezVousAujourdhui: mockAppointments.filter(apt => 
    apt.dateHeure.startsWith(new Date().toISOString().split('T')[0])
  ).length,
  rendezVousSemaine: mockAppointments.length,
  messagesNonLus: mockMessages.filter(msg => msg.statut !== 'LU').length,
};

// Helper functions for mock data management
export class MockDataService {
  private static patients = [...mockPatients];
  private static appointments = [...mockAppointments];
  private static messages = [...mockMessages];

  // Patients
  static getPatients(): Patient[] {
    return [...this.patients];
  }

  static getPatient(id: number): Patient | undefined {
    return this.patients.find(p => p.id === id);
  }

  static addPatient(patient: Patient): Patient {
    const newPatient = { ...patient, id: Date.now() };
    this.patients.push(newPatient);
    return newPatient;
  }

  static updatePatient(id: number, patient: Patient): Patient | null {
    const index = this.patients.findIndex(p => p.id === id);
    if (index !== -1) {
      this.patients[index] = { ...patient, id };
      return this.patients[index];
    }
    return null;
  }

  static deletePatient(id: number): boolean {
    const index = this.patients.findIndex(p => p.id === id);
    if (index !== -1) {
      this.patients.splice(index, 1);
      return true;
    }
    return false;
  }

  // Appointments
  static getAppointments(): RendezVous[] {
    return this.appointments.map(apt => ({
      ...apt,
      patient: this.patients.find(p => p.id === apt.patientId),
      medecin: mockUsers.find(u => u.id === apt.medecinId),
    }));
  }

  static getAppointment(id: number): RendezVous | undefined {
    const apt = this.appointments.find(a => a.id === id);
    if (apt) {
      return {
        ...apt,
        patient: this.patients.find(p => p.id === apt.patientId),
        medecin: mockUsers.find(u => u.id === apt.medecinId),
      };
    }
    return undefined;
  }

  static addAppointment(appointment: RendezVous): RendezVous {
    const newAppointment = { ...appointment, id: Date.now() };
    this.appointments.push(newAppointment);
    return {
      ...newAppointment,
      patient: this.patients.find(p => p.id === newAppointment.patientId),
      medecin: mockUsers.find(u => u.id === newAppointment.medecinId),
    };
  }

  static updateAppointment(id: number, appointment: RendezVous): RendezVous | null {
    const index = this.appointments.findIndex(a => a.id === id);
    if (index !== -1) {
      this.appointments[index] = { ...appointment, id };
      return {
        ...this.appointments[index],
        patient: this.patients.find(p => p.id === appointment.patientId),
        medecin: mockUsers.find(u => u.id === appointment.medecinId),
      };
    }
    return null;
  }

  static deleteAppointment(id: number): boolean {
    const index = this.appointments.findIndex(a => a.id === id);
    if (index !== -1) {
      this.appointments.splice(index, 1);
      return true;
    }
    return false;
  }

  // Messages
  static getMessages(): ChatMessage[] {
    return this.messages.map(msg => ({
      ...msg,
      expediteur: mockUsers.find(u => u.id === msg.expediteurId),
      destinataire: mockUsers.find(u => u.id === msg.destinataireId),
    }));
  }

  static addMessage(message: Omit<ChatMessage, 'id' | 'dateEnvoi' | 'statut'>): ChatMessage {
    const newMessage: ChatMessage = {
      ...message,
      id: Date.now(),
      dateEnvoi: new Date().toISOString(),
      statut: 'ENVOYE',
    };
    this.messages.push(newMessage);
    return {
      ...newMessage,
      expediteur: mockUsers.find(u => u.id === newMessage.expediteurId),
      destinataire: mockUsers.find(u => u.id === newMessage.destinataireId),
    };
  }

  static markMessageAsRead(messageId: number): boolean {
    const index = this.messages.findIndex(m => m.id === messageId);
    if (index !== -1) {
      this.messages[index].statut = 'LU';
      return true;
    }
    return false;
  }

  // Users
  static getUsers(): User[] {
    return [...mockUsers];
  }

  static getMedecins(): User[] {
    return mockUsers.filter(u => u.role === 'MEDECIN');
  }

  static getSecretaires(): User[] {
    return mockUsers.filter(u => u.role === 'SECRETAIRE');
  }

  // Dashboard Stats
  static getDashboardStats() {
    const today = new Date().toISOString().split('T')[0];
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    const weekStartStr = weekStart.toISOString().split('T')[0];

    return {
      totalPatients: this.patients.length,
      rendezVousAujourdhui: this.appointments.filter(apt => 
        apt.dateHeure.startsWith(today)
      ).length,
      rendezVousSemaine: this.appointments.filter(apt => 
        apt.dateHeure >= weekStartStr
      ).length,
      messagesNonLus: this.messages.filter(msg => 
        msg.statut !== 'LU'
      ).length,
    };
  }
}

export default MockDataService;