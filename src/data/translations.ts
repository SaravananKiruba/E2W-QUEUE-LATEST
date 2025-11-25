import { Translations } from '@/types';

export const translations: Translations = {
  // Common
  'app.title': { en: 'Clinic Queue Management', es: 'Gestión de Cola Clínica' },
  'app.loading': { en: 'Loading...', es: 'Cargando...' },
  'common.submit': { en: 'Submit', es: 'Enviar' },
  'common.cancel': { en: 'Cancel', es: 'Cancelar' },
  'common.confirm': { en: 'Confirm', es: 'Confirmar' },
  'common.save': { en: 'Save', es: 'Guardar' },
  'common.edit': { en: 'Edit', es: 'Editar' },
  'common.delete': { en: 'Delete', es: 'Eliminar' },
  'common.close': { en: 'Close', es: 'Cerrar' },
  'common.back': { en: 'Back', es: 'Volver' },
  'common.next': { en: 'Next', es: 'Siguiente' },
  'common.search': { en: 'Search', es: 'Buscar' },
  'common.filter': { en: 'Filter', es: 'Filtrar' },
  'common.export': { en: 'Export', es: 'Exportar' },
  'common.or': { en: 'or', es: 'o' },
  
  // Authentication
  'auth.login': { en: 'Login', es: 'Iniciar Sesión' },
  'auth.logout': { en: 'Logout', es: 'Cerrar Sesión' },
  'auth.username': { en: 'Username', es: 'Usuario' },
  'auth.password': { en: 'Password', es: 'Contraseña' },
  'auth.loginButton': { en: 'Sign In', es: 'Entrar' },
  'auth.invalidCredentials': { en: 'Invalid credentials', es: 'Credenciales inválidas' },
  'auth.welcome': { en: 'Welcome', es: 'Bienvenido' },
  
  // Patient Join
  'patient.joinQueue': { en: 'Join Queue', es: 'Unirse a la Cola' },
  'patient.name': { en: 'Name', es: 'Nombre' },
  'patient.phone': { en: 'Phone Number', es: 'Número de Teléfono' },
  'patient.service': { en: 'Select Service', es: 'Seleccionar Servicio' },
  'patient.register': { en: 'Register', es: 'Registrar' },
  'patient.yourToken': { en: 'Your Token', es: 'Tu Número' },
  'patient.position': { en: 'Position in Queue', es: 'Posición en Cola' },
  'patient.estimatedWait': { en: 'Estimated Wait Time', es: 'Tiempo de Espera Estimado' },
  'patient.minutes': { en: 'minutes', es: 'minutos' },
  'patient.checkStatus': { en: 'Check Status', es: 'Ver Estado' },
  'patient.queuePaused': { en: 'Queue is paused', es: 'Cola está en pausa' },
  'patient.cancelToken': { en: 'Cancel Token', es: 'Cancelar Turno' },
  'patient.confirmCancel': { en: 'Are you sure you want to cancel?', es: '¿Seguro que quieres cancelar?' },
  'patient.registrationSuccess': { en: 'Registration Successful!', es: '¡Registro Exitoso!' },
  'patient.scanQR': { en: 'Scan QR Code to Join', es: 'Escanea el Código QR para Unirte' },
  'patient.alreadyRegistered': { en: 'Already registered?', es: '¿Ya registrado?' },
  
  // Queue Status
  'queue.status': { en: 'Queue Status', es: 'Estado de Cola' },
  'queue.waiting': { en: 'Waiting', es: 'Esperando' },
  'queue.inProgress': { en: 'In Progress', es: 'En Progreso' },
  'queue.completed': { en: 'Completed', es: 'Completado' },
  'queue.skipped': { en: 'Skipped', es: 'Saltado' },
  'queue.cancelled': { en: 'Cancelled', es: 'Cancelado' },
  'queue.running': { en: 'Running', es: 'Activa' },
  'queue.paused': { en: 'Paused', es: 'En Pausa' },
  
  // Admin Dashboard
  'admin.dashboard': { en: 'Admin Dashboard', es: 'Panel de Administración' },
  'admin.queueManagement': { en: 'Queue Management', es: 'Gestión de Cola' },
  'admin.addPatient': { en: 'Add Patient', es: 'Agregar Paciente' },
  'admin.analytics': { en: 'Analytics', es: 'Análisis' },
  'admin.settings': { en: 'Settings', es: 'Configuración' },
  'admin.startQueue': { en: 'Start Queue', es: 'Iniciar Cola' },
  'admin.pauseQueue': { en: 'Pause Queue', es: 'Pausar Cola' },
  'admin.resumeQueue': { en: 'Resume Queue', es: 'Reanudar Cola' },
  'admin.token': { en: 'Token', es: 'Número' },
  'admin.contact': { en: 'Contact', es: 'Contacto' },
  'admin.joinedAt': { en: 'Joined At', es: 'Hora de Entrada' },
  'admin.actions': { en: 'Actions', es: 'Acciones' },
  'admin.skip': { en: 'Skip', es: 'Saltar' },
  'admin.complete': { en: 'Complete', es: 'Completar' },
  'admin.reorder': { en: 'Reorder', es: 'Reordenar' },
  
  // Doctor Dashboard
  'doctor.dashboard': { en: 'Doctor Dashboard', es: 'Panel del Doctor' },
  'doctor.myQueue': { en: 'My Queue', es: 'Mi Cola' },
  'doctor.callNext': { en: 'Call Next Patient', es: 'Llamar Siguiente Paciente' },
  'doctor.available': { en: 'Available', es: 'Disponible' },
  'doctor.unavailable': { en: 'Unavailable', es: 'No Disponible' },
  'doctor.currentPatient': { en: 'Current Patient', es: 'Paciente Actual' },
  
  // Analytics
  'analytics.totalToday': { en: 'Total Patients Today', es: 'Total de Pacientes Hoy' },
  'analytics.avgWaitTime': { en: 'Avg. Wait Time', es: 'Tiempo Prom. Espera' },
  'analytics.avgServiceTime': { en: 'Avg. Service Time', es: 'Tiempo Prom. Servicio' },
  'analytics.activeQueue': { en: 'Active in Queue', es: 'Activos en Cola' },
  'analytics.completedToday': { en: 'Completed Today', es: 'Completados Hoy' },
  'analytics.cancelledToday': { en: 'Cancelled Today', es: 'Cancelados Hoy' },
  'analytics.exportPDF': { en: 'Export PDF', es: 'Exportar PDF' },
  'analytics.exportCSV': { en: 'Export CSV', es: 'Exportar CSV' },
  
  // Services
  'service.generalConsultation': { en: 'General Consultation', es: 'Consulta General' },
  'service.dentalCare': { en: 'Dental Care', es: 'Cuidado Dental' },
  'service.dermatology': { en: 'Dermatology', es: 'Dermatología' },
  'service.laboratory': { en: 'Laboratory', es: 'Laboratorio' },
  'service.physiotherapy': { en: 'Physiotherapy', es: 'Fisioterapia' },
  'service.avgTime': { en: 'Avg. Time', es: 'Tiempo Prom.' },
  
  // Settings
  'settings.serviceTime': { en: 'Service Time Configuration', es: 'Configuración de Tiempo' },
  'settings.defaultTime': { en: 'Default Service Time', es: 'Tiempo Predeterminado' },
  'settings.updateTime': { en: 'Update Time', es: 'Actualizar Tiempo' },
  'settings.language': { en: 'Language', es: 'Idioma' },
  'settings.notifications': { en: 'Notifications', es: 'Notificaciones' },
};

export const getTranslation = (key: string, language: 'en' | 'es'): string => {
  return translations[key]?.[language] || key;
};
