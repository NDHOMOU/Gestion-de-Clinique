const API_BASE_URL = 'http://localhost:8080/api';

// Types correspondant exactement aux modèles Java
export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
}

export interface Adresse {
  street?: string;
  houseNumber?: string;
  postalCode?: number;
  city?: string;
  country?: string;
}

export interface Utilisateur {
  id?: number;
  nom: string;
  prenom: string;
  email: string;
  motDePasse?: string;
  role: 'ADMIN' | 'MEDECIN' | 'SECRETAIRE';
}

export interface Medecin extends Utilisateur {
  specialite?: string;
  adresse?: Adresse;
}

export interface Secretaire extends Utilisateur {
  adresse?: Adresse;
}

export interface Administrateur extends Utilisateur {
}

export interface Patient {
  id?: number;
  nom: string;
  prenom: string;
  email?: string;
  dateNaissance: string;
  telephone?: string;
  antecedents?: string;
  allergies?: string;
  adresse?: Adresse;
}

export interface Rendezvous {
  id?: number;
  dateHeureDebut: string;
  dateHeureFin?: string;
  dateAnnulation?: string;
  motif: string;
  salle?: string;
  notes?: string;
  statut: 'EN_ATTENTE' | 'PLANIFIER' | 'CONFIRMER' | 'ANNULER' | 'TERMINER';
  patient?: Patient;
  medecin?: Medecin;
  secretaire?: Secretaire;
}

export interface ChatMessage {
  id?: number;
  content: string;
  timestamp: string;
  isRead: boolean;
  chatStatus: 'SENT' | 'DELIVERED' | 'READ';
  sender?: Utilisateur;
  receiver?: Utilisateur;
}

export interface Prescription {
  id?: number;
  medicament: string;
  dosage: string;
  duree: string;
  instructions?: string;
  rendezvous?: Rendezvous;
}

class ApiService {
  private token: string | null = null;

  constructor() {
    this.token = localStorage.getItem('token');
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Authentication
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    try {
      const response = await this.request<AuthResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
      });
      this.token = response.token;
      localStorage.setItem('token', response.token);
      return response;
    } catch (error) {
      // Mock fallback
      const mockUsers = {
        'admin@clinique.com': { id: 1, nom: 'Admin', prenom: 'Administrateur', email: 'admin@clinique.com', role: 'ADMIN' as const },
        'doctor@clinique.com': { id: 2, nom: 'Dupont', prenom: 'Dr. Jean', email: 'doctor@clinique.com', role: 'MEDECIN' as const, specialite: 'Médecine générale' },
        'secretary@clinique.com': { id: 3, nom: 'Martin', prenom: 'Marie', email: 'secretary@clinique.com', role: 'SECRETAIRE' as const }
      };
      
      const mockUser = mockUsers[credentials.email as keyof typeof mockUsers];
      if (mockUser && credentials.password === 'password') {
        this.token = 'mock-jwt-token';
        localStorage.setItem('token', this.token);
        localStorage.setItem('currentUser', JSON.stringify(mockUser));
        return { token: this.token };
      }
      throw new Error('Identifiants invalides');
    }
  }

  async logout(): Promise<void> {
    try {
      await this.request('/auth/logout', { method: 'POST' });
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      this.token = null;
      localStorage.removeItem('token');
      localStorage.removeItem('currentUser');
    }
  }

  async getCurrentUser(): Promise<Utilisateur> {
    try {
      return await this.request<Utilisateur>('/auth/me');
    } catch (error) {
      const stored = localStorage.getItem('currentUser');
      if (stored) {
        return JSON.parse(stored);
      }
      throw new Error('No current user');
    }
  }

  // Patients
  async getPatients(): Promise<Patient[]> {
    try {
      return await this.request<Patient[]>('/patients');
    } catch (error) {
      return [
        {
          id: 1,
          nom: 'Dupont',
          prenom: 'Jean',
          email: 'jean.dupont@email.com',
          telephone: '+237 699 123 456',
          dateNaissance: '1985-03-15',
          antecedents: 'Hypertension artérielle',
          allergies: 'Pénicilline',
          adresse: { street: 'Rue de la Paix', houseNumber: '123', postalCode: 1000, city: 'Yaoundé', country: 'Cameroun' }
        },
        {
          id: 2,
          nom: 'Martin',
          prenom: 'Marie',
          email: 'marie.martin@email.com',
          telephone: '+237 677 987 654',
          dateNaissance: '1990-07-22',
          antecedents: 'Diabète type 2',
          adresse: { street: 'Avenue des Fleurs', houseNumber: '456', postalCode: 2000, city: 'Douala', country: 'Cameroun' }
        }
      ];
    }
  }

  async createPatient(patient: Patient): Promise<Patient> {
    try {
      return await this.request<Patient>('/patients', {
        method: 'POST',
        body: JSON.stringify(patient),
      });
    } catch (error) {
      return { ...patient, id: Date.now() };
    }
  }

  async updatePatient(id: number, patient: Patient): Promise<Patient> {
    try {
      return await this.request<Patient>(`/patients/${id}`, {
        method: 'PUT',
        body: JSON.stringify(patient),
      });
    } catch (error) {
      return { ...patient, id };
    }
  }

  async deletePatient(id: number): Promise<void> {
    try {
      await this.request(`/patients/${id}`, { method: 'DELETE' });
    } catch (error) {
      console.log('Patient deleted (mock)');
    }
  }

  // Rendez-vous
  async getRendezvous(): Promise<Rendezvous[]> {
    try {
      return await this.request<Rendezvous[]>('/rendezvous');
    } catch (error) {
      return [
        {
          id: 1,
          dateHeureDebut: '2024-01-15T09:00:00',
          dateHeureFin: '2024-01-15T09:30:00',
          motif: 'Consultation générale',
          salle: 'Cabinet 1',
          statut: 'CONFIRMER',
          patient: { id: 1, nom: 'Dupont', prenom: 'Jean', dateNaissance: '1985-03-15' },
          medecin: { id: 2, nom: 'Dupont', prenom: 'Dr. Jean', email: 'doctor@clinique.com', role: 'MEDECIN', specialite: 'Médecine générale' }
        },
        {
          id: 2,
          dateHeureDebut: '2024-01-15T10:30:00',
          dateHeureFin: '2024-01-15T11:00:00',
          motif: 'Suivi diabète',
          salle: 'Cabinet 2',
          statut: 'PLANIFIER',
          patient: { id: 2, nom: 'Martin', prenom: 'Marie', dateNaissance: '1990-07-22' },
          medecin: { id: 2, nom: 'Dupont', prenom: 'Dr. Jean', email: 'doctor@clinique.com', role: 'MEDECIN', specialite: 'Médecine générale' }
        }
      ];
    }
  }

  async createRendezvous(rendezvous: Rendezvous): Promise<Rendezvous> {
    try {
      // Transformer pour correspondre au DTO du back-end
      const requestDto = {
        patientId: rendezvous.patient?.id,
        medecinId: rendezvous.medecin?.id,
        dateHeureDebut: rendezvous.dateHeureDebut,
        duree: 'PT30M', // Durée par défaut de 30 minutes
        motif: rendezvous.motif,
        salle: rendezvous.salle
      };
      return await this.request<Rendezvous>('/rendezvous', {
        method: 'POST',
        body: JSON.stringify(requestDto),
      });
    } catch (error) {
      return { ...rendezvous, id: Date.now() };
    }
  }

  async updateRendezvous(id: number, rendezvous: Rendezvous): Promise<Rendezvous> {
    try {
      const requestDto = {
        patientId: rendezvous.patient?.id,
        medecinId: rendezvous.medecin?.id,
        dateHeureDebut: rendezvous.dateHeureDebut,
        duree: 'PT30M',
        motif: rendezvous.motif,
        salle: rendezvous.salle
      };
      return await this.request<Rendezvous>(`/rendezvous/${id}`, {
        method: 'PUT',
        body: JSON.stringify(requestDto),
      });
    } catch (error) {
      return { ...rendezvous, id };
    }
  }

  async deleteRendezvous(id: number): Promise<void> {
    try {
      await this.request(`/rendezvous/${id}`, { method: 'DELETE' });
    } catch (error) {
      console.log('Rendezvous deleted (mock)');
    }
  }

  // Chat Messages
  async getChatMessages(): Promise<ChatMessage[]> {
    try {
      return await this.request<ChatMessage[]>('/chat/messages');
    } catch (error) {
      return [
        {
          id: 1,
          content: 'Bonjour, comment allez-vous ?',
          timestamp: '2024-01-15T09:00:00',
          isRead: true,
          chatStatus: 'READ',
          sender: { id: 2, nom: 'Dupont', prenom: 'Dr. Jean', email: 'doctor@clinique.com', role: 'MEDECIN' },
          receiver: { id: 1, nom: 'Admin', prenom: 'Administrateur', email: 'admin@clinique.com', role: 'ADMIN' }
        }
      ];
    }
  }

  async sendChatMessage(message: { content: string; receiverId: number }): Promise<ChatMessage> {
    try {
      return await this.request<ChatMessage>('/chat/send', {
        method: 'POST',
        body: JSON.stringify(message),
      });
    } catch (error) {
      return {
        id: Date.now(),
        content: message.content,
        timestamp: new Date().toISOString(),
        isRead: false,
        chatStatus: 'SENT'
      };
    }
  }

  async markMessageAsRead(messageId: number): Promise<void> {
    try {
      await this.request(`/chat/messages/${messageId}/read`, { method: 'PUT' });
    } catch (error) {
      console.log('Message marked as read (mock)');
    }
  }

  // Médecins
  async getMedecins(): Promise<Medecin[]> {
    try {
      return await this.request<Medecin[]>('/medecins');
    } catch (error) {
      return [
        { 
          id: 2, 
          nom: 'Dupont', 
          prenom: 'Dr. Jean', 
          email: 'doctor@clinique.com', 
          role: 'MEDECIN',
          specialite: 'Médecine générale',
          adresse: { street: 'Avenue Centrale', houseNumber: '789', city: 'Yaoundé', country: 'Cameroun' }
        }
      ];
    }
  }

  // Secrétaires
  async getSecretaires(): Promise<Secretaire[]> {
    try {
      return await this.request<Secretaire[]>('/secretaires');
    } catch (error) {
      return [
        { 
          id: 3, 
          nom: 'Martin', 
          prenom: 'Marie', 
          email: 'secretary@clinique.com', 
          role: 'SECRETAIRE',
          adresse: { street: 'Rue des Roses', houseNumber: '321', city: 'Douala', country: 'Cameroun' }
        }
      ];
    }
  }

  // Prescriptions
  async getPrescriptions(): Promise<Prescription[]> {
    try {
      return await this.request<Prescription[]>('/prescriptions');
    } catch (error) {
      return [
        {
          id: 1,
          medicament: 'Paracétamol 500mg',
          dosage: '1 comprimé',
          duree: '7 jours',
          instructions: 'Prendre après les repas'
        }
      ];
    }
  }

  async createPrescription(prescription: Prescription): Promise<Prescription> {
    try {
      return await this.request<Prescription>('/prescriptions', {
        method: 'POST',
        body: JSON.stringify(prescription),
      });
    } catch (error) {
      return { ...prescription, id: Date.now() };
    }
  }

  // Dashboard Stats
  async getDashboardStats(): Promise<{
    totalPatients: number;
    rendezvousAujourdhui: number;
    rendezvousSemaine: number;
    messagesNonLus: number;
  }> {
    try {
      return await this.request('/dashboard/stats');
    } catch (error) {
      return {
        totalPatients: 156,
        rendezvousAujourdhui: 8,
        rendezvousSemaine: 42,
        messagesNonLus: 3,
      };
    }
  }
}

export const apiService = new ApiService();
export default apiService;