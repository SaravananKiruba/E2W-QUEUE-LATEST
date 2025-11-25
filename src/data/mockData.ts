import { User, Service, Patient, QueueConfig } from '@/types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: 'admin1',
    username: 'admin',
    password: 'admin123',
    role: 'admin',
    name: 'Admin User',
  },
  {
    id: 'doc1',
    username: 'dr.smith',
    password: 'doctor123',
    role: 'doctor',
    name: 'Dr. Smith',
    serviceId: 'service1',
  },
  {
    id: 'doc2',
    username: 'dr.jones',
    password: 'doctor123',
    role: 'doctor',
    name: 'Dr. Jones',
    serviceId: 'service2',
  },
  {
    id: 'doc3',
    username: 'dr.garcia',
    password: 'doctor123',
    role: 'doctor',
    name: 'Dr. Garcia',
    serviceId: 'service3',
  },
];

// Mock Services
export const mockServices: Service[] = [
  {
    id: 'service1',
    name: 'General Consultation',
    nameEs: 'Consulta General',
    avgServiceTime: 15,
    doctorId: 'doc1',
    isActive: true,
  },
  {
    id: 'service2',
    name: 'Dental Care',
    nameEs: 'Cuidado Dental',
    avgServiceTime: 20,
    doctorId: 'doc2',
    isActive: true,
  },
  {
    id: 'service3',
    name: 'Dermatology',
    nameEs: 'Dermatología',
    avgServiceTime: 25,
    doctorId: 'doc3',
    isActive: true,
  },
  {
    id: 'service4',
    name: 'Laboratory',
    nameEs: 'Laboratorio',
    avgServiceTime: 10,
    isActive: true,
  },
  {
    id: 'service5',
    name: 'Physiotherapy',
    nameEs: 'Fisioterapia',
    avgServiceTime: 30,
    isActive: true,
  },
];

// Generate mock patients
const generateMockPatients = (): Patient[] => {
  const now = new Date();
  const patients: Patient[] = [];
  
  const names = [
    'John Doe', 'Jane Smith', 'Robert Johnson', 'Maria Garcia', 'Michael Brown',
    'Linda Martinez', 'David Lee', 'Sarah Wilson', 'James Anderson', 'Emily Taylor',
    'Daniel Thomas', 'Jessica Moore', 'Christopher Jackson', 'Ashley White', 'Matthew Harris',
    'Amanda Martin', 'Joshua Thompson', 'Melissa Robinson', 'Andrew Clark', 'Stephanie Lewis'
  ];
  
  const phones = [
    '555-0101', '555-0102', '555-0103', '555-0104', '555-0105',
    '555-0106', '555-0107', '555-0108', '555-0109', '555-0110',
    '555-0111', '555-0112', '555-0113', '555-0114', '555-0115'
  ];
  
  const statuses: ('waiting' | 'in-progress' | 'completed' | 'cancelled')[] = [
    'waiting', 'waiting', 'waiting', 'waiting', 'waiting',
    'waiting', 'waiting', 'in-progress', 'completed', 'completed',
    'completed', 'completed', 'cancelled'
  ];
  
  // Create patients for different services
  for (let i = 0; i < 13; i++) {
    const serviceId = mockServices[i % mockServices.length].id;
    const status = statuses[i];
    const joinTime = new Date(now.getTime() - (60 - i * 4) * 60000); // Stagger join times
    
    patients.push({
      id: `patient${i + 1}`,
      token: `T${String(i + 101).padStart(3, '0')}`,
      name: names[i % names.length],
      phone: phones[i % phones.length],
      serviceId,
      status,
      position: status === 'waiting' ? i + 1 : 0,
      eta: status === 'waiting' ? (i + 1) * mockServices.find(s => s.id === serviceId)!.avgServiceTime : 0,
      joinedAt: joinTime,
      completedAt: status === 'completed' || status === 'cancelled' ? new Date(joinTime.getTime() + 30 * 60000) : undefined,
      updatedAt: new Date(),
    });
  }
  
  return patients;
};

export const mockPatients = generateMockPatients();

// Mock Queue Configuration
export const mockQueueConfig: QueueConfig = {
  state: 'running',
  defaultServiceTime: 15,
  notificationThreshold: 2,
};

// Helper function to generate token
export const generateToken = (): string => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  return `T${String(timestamp % 10000 + random).padStart(5, '0')}`;
};

// Helper function to calculate ETA
export const calculateETA = (
  position: number,
  serviceTime: number,
  queueState: 'running' | 'paused'
): number => {
  if (queueState === 'paused') return -1; // Indicate paused
  return position * serviceTime;
};
