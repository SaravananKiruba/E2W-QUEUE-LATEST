// Types for the Queue Management System

export type UserRole = 'admin' | 'doctor' | 'patient';

export type QueueStatus = 'waiting' | 'in-progress' | 'completed' | 'skipped' | 'cancelled';

export type QueueState = 'running' | 'paused';

export type Language = 'en' | 'es';

export interface User {
  id: string;
  username: string;
  password: string;
  role: UserRole;
  name: string;
  serviceId?: string; // For doctors - which service they handle
}

export interface Service {
  id: string;
  name: string;
  nameEs: string; // Spanish translation
  avgServiceTime: number; // in minutes
  doctorId?: string;
  isActive: boolean;
}

export interface Patient {
  id: string;
  token: string;
  name: string;
  phone?: string;
  serviceId: string;
  status: QueueStatus;
  position: number;
  eta: number; // in minutes
  joinedAt: Date;
  completedAt?: Date;
  updatedAt: Date;
}

export interface QueueConfig {
  state: QueueState;
  defaultServiceTime: number; // in minutes
  notificationThreshold: number; // positions before turn to notify
}

export interface Analytics {
  totalPatientsToday: number;
  avgWaitingTime: number;
  avgServiceTime: number;
  currentQueueSize: number;
  completedToday: number;
  cancelledToday: number;
}

export interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

export interface QueueContextType {
  patients: Patient[];
  services: Service[];
  queueConfig: QueueConfig;
  analytics: Analytics;
  addPatient: (name: string, phone: string, serviceId: string) => Patient;
  updatePatient: (id: string, updates: Partial<Patient>) => void;
  deletePatient: (id: string) => void;
  skipPatient: (id: string) => void;
  completePatient: (id: string) => void;
  reorderPatient: (id: string, newPosition: number) => void;
  setQueueState: (state: QueueState) => void;
  updateServiceTime: (serviceId: string, time: number) => void;
  getPatientsByService: (serviceId: string) => Patient[];
  recalculateQueue: () => void;
  exportQueueData: (format: 'pdf' | 'csv') => void;
}

export interface Translations {
  [key: string]: {
    en: string;
    es: string;
  };
}
