import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import {
  Patient,
  Service,
  QueueConfig,
  Analytics,
  QueueContextType,
  QueueState,
} from '@/types';
import { mockPatients, mockServices, mockQueueConfig, generateToken, calculateETA } from '@/data/mockData';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const QueueContext = createContext<QueueContextType | undefined>(undefined);

export const QueueProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [patients, setPatients] = useState<Patient[]>(mockPatients);
  const [services, setServices] = useState<Service[]>(mockServices);
  const [queueConfig, setQueueConfig] = useState<QueueConfig>(mockQueueConfig);

  // Recalculate positions and ETAs whenever patients or config changes
  useEffect(() => {
    recalculateQueue();
  }, [queueConfig.state]);

  const recalculateQueue = () => {
    setPatients((prevPatients) => {
      // Group by service
      const serviceGroups: { [key: string]: Patient[] } = {};
      
      prevPatients.forEach((patient) => {
        if (patient.status === 'waiting' || patient.status === 'in-progress') {
          if (!serviceGroups[patient.serviceId]) {
            serviceGroups[patient.serviceId] = [];
          }
          serviceGroups[patient.serviceId].push(patient);
        }
      });

      // Recalculate positions and ETAs for each service
      const updatedPatients = [...prevPatients];

      Object.keys(serviceGroups).forEach((serviceId) => {
        const servicePatients = serviceGroups[serviceId].sort((a, b) => a.position - b.position);
        const service = services.find((s) => s.id === serviceId);
        const serviceTime = service?.avgServiceTime || queueConfig.defaultServiceTime;

        servicePatients.forEach((patient, index) => {
          const patientIndex = updatedPatients.findIndex((p) => p.id === patient.id);
          if (patientIndex !== -1) {
            updatedPatients[patientIndex] = {
              ...updatedPatients[patientIndex],
              position: index + 1,
              eta: calculateETA(index + 1, serviceTime, queueConfig.state),
              updatedAt: new Date(),
            };
          }
        });
      });

      return updatedPatients;
    });
  };

  const addPatient = (name: string, phone: string, serviceId: string): Patient => {
    const service = services.find((s) => s.id === serviceId);
    const serviceTime = service?.avgServiceTime || queueConfig.defaultServiceTime;
    
    // Get current max position for this service
    const servicePatients = patients.filter(
      (p) => p.serviceId === serviceId && (p.status === 'waiting' || p.status === 'in-progress')
    );
    const maxPosition = servicePatients.length > 0 
      ? Math.max(...servicePatients.map((p) => p.position)) 
      : 0;
    
    const newPosition = maxPosition + 1;

    const newPatient: Patient = {
      id: `patient_${Date.now()}`,
      token: generateToken(),
      name,
      phone,
      serviceId,
      status: 'waiting',
      position: newPosition,
      eta: calculateETA(newPosition, serviceTime, queueConfig.state),
      joinedAt: new Date(),
      updatedAt: new Date(),
    };

    setPatients((prev) => [...prev, newPatient]);
    return newPatient;
  };

  const updatePatient = (id: string, updates: Partial<Patient>) => {
    setPatients((prev) =>
      prev.map((patient) =>
        patient.id === id
          ? { ...patient, ...updates, updatedAt: new Date() }
          : patient
      )
    );
    setTimeout(recalculateQueue, 0);
  };

  const deletePatient = (id: string) => {
    setPatients((prev) => prev.filter((patient) => patient.id !== id));
    setTimeout(recalculateQueue, 0);
  };

  const skipPatient = (id: string) => {
    const patient = patients.find((p) => p.id === id);
    if (!patient) return;

    // Move patient to the end of their service queue
    const servicePatients = patients
      .filter((p) => p.serviceId === patient.serviceId && p.status === 'waiting')
      .sort((a, b) => a.position - b.position);

    const maxPosition = servicePatients.length > 0 
      ? Math.max(...servicePatients.map((p) => p.position)) 
      : 0;

    updatePatient(id, { 
      status: 'skipped',
      position: maxPosition + 1 
    });
    
    // Set back to waiting after a moment (skip is temporary)
    setTimeout(() => {
      updatePatient(id, { status: 'waiting' });
    }, 100);
  };

  const completePatient = (id: string) => {
    updatePatient(id, {
      status: 'completed',
      completedAt: new Date(),
      position: 0,
      eta: 0,
    });
  };

  const reorderPatient = (id: string, newPosition: number) => {
    const patient = patients.find((p) => p.id === id);
    if (!patient) return;

    // Get all waiting patients in the same service
    const servicePatients = patients
      .filter(
        (p) =>
          p.serviceId === patient.serviceId &&
          p.status === 'waiting' &&
          p.id !== id
      )
      .sort((a, b) => a.position - b.position);

    // Insert at new position
    servicePatients.splice(newPosition - 1, 0, patient);

    // Update all positions
    const updates: { [key: string]: number } = {};
    servicePatients.forEach((p, index) => {
      updates[p.id] = index + 1;
    });

    setPatients((prev) =>
      prev.map((p) => {
        if (updates[p.id] !== undefined) {
          return { ...p, position: updates[p.id], updatedAt: new Date() };
        }
        return p;
      })
    );

    setTimeout(recalculateQueue, 0);
  };

  const setQueueState = (state: QueueState) => {
    setQueueConfig((prev) => ({ ...prev, state }));
  };

  const updateServiceTime = (serviceId: string, time: number) => {
    setServices((prev) =>
      prev.map((service) =>
        service.id === serviceId ? { ...service, avgServiceTime: time } : service
      )
    );
    setTimeout(recalculateQueue, 0);
  };

  const getPatientsByService = (serviceId: string): Patient[] => {
    return patients
      .filter((p) => p.serviceId === serviceId && (p.status === 'waiting' || p.status === 'in-progress'))
      .sort((a, b) => a.position - b.position);
  };

  const calculateAnalytics = (): Analytics => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayPatients = patients.filter((p) => {
      const joinDate = new Date(p.joinedAt);
      joinDate.setHours(0, 0, 0, 0);
      return joinDate.getTime() === today.getTime();
    });

    const completedPatients = todayPatients.filter((p) => p.status === 'completed');
    const cancelledPatients = todayPatients.filter((p) => p.status === 'cancelled');
    const activePatients = patients.filter(
      (p) => p.status === 'waiting' || p.status === 'in-progress'
    );

    const avgWaitingTime =
      completedPatients.length > 0
        ? completedPatients.reduce((sum, p) => {
            const wait = p.completedAt
              ? (new Date(p.completedAt).getTime() - new Date(p.joinedAt).getTime()) / 60000
              : 0;
            return sum + wait;
          }, 0) / completedPatients.length
        : 0;

    const avgServiceTime =
      services.reduce((sum, s) => sum + s.avgServiceTime, 0) / services.length;

    return {
      totalPatientsToday: todayPatients.length,
      avgWaitingTime: Math.round(avgWaitingTime),
      avgServiceTime: Math.round(avgServiceTime),
      currentQueueSize: activePatients.length,
      completedToday: completedPatients.length,
      cancelledToday: cancelledPatients.length,
    };
  };

  const analytics = calculateAnalytics();

  const exportQueueData = (format: 'pdf' | 'csv') => {
    if (format === 'pdf') {
      const doc = new jsPDF();
      
      doc.setFontSize(18);
      doc.text('Queue Report', 14, 20);
      doc.setFontSize(11);
      doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 28);

      const tableData = patients.map((p) => [
        p.token,
        p.name,
        p.phone || 'N/A',
        services.find((s) => s.id === p.serviceId)?.name || 'Unknown',
        p.status,
        new Date(p.joinedAt).toLocaleTimeString(),
        p.completedAt ? new Date(p.completedAt).toLocaleTimeString() : 'N/A',
      ]);

      autoTable(doc, {
        head: [['Token', 'Name', 'Phone', 'Service', 'Status', 'Joined', 'Completed']],
        body: tableData,
        startY: 35,
      });

      doc.save(`queue-report-${new Date().toISOString().split('T')[0]}.pdf`);
    } else if (format === 'csv') {
      const headers = ['Token', 'Name', 'Phone', 'Service', 'Status', 'Joined', 'Completed'];
      const rows = patients.map((p) => [
        p.token,
        p.name,
        p.phone || 'N/A',
        services.find((s) => s.id === p.serviceId)?.name || 'Unknown',
        p.status,
        new Date(p.joinedAt).toLocaleString(),
        p.completedAt ? new Date(p.completedAt).toLocaleString() : 'N/A',
      ]);

      const csvContent = [headers, ...rows].map((row) => row.join(',')).join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `queue-report-${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  const value: QueueContextType = {
    patients,
    services,
    queueConfig,
    analytics,
    addPatient,
    updatePatient,
    deletePatient,
    skipPatient,
    completePatient,
    reorderPatient,
    setQueueState,
    updateServiceTime,
    getPatientsByService,
    recalculateQueue,
    exportQueueData,
  };

  return <QueueContext.Provider value={value}>{children}</QueueContext.Provider>;
};

export const useQueue = (): QueueContextType => {
  const context = useContext(QueueContext);
  if (!context) {
    throw new Error('useQueue must be used within a QueueProvider');
  }
  return context;
};
