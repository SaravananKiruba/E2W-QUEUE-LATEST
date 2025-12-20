import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ChakraProvider, extendTheme } from '@chakra-ui/react';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { QueueProvider } from '@/context/QueueContext';
import { LanguageProvider } from '@/context/LanguageContext';
import ProtectedRoute from '@/components/ProtectedRoute';

// Pages
import LoginPage from '@/pages/auth/LoginPage';
import QRJoinPage from '@/pages/patient/QRJoinPage';
import PatientJoinPage from '@/pages/patient/PatientJoinPage';
import ConfirmationPage from '@/pages/patient/ConfirmationPage';
import PatientStatusPage from '@/pages/patient/PatientStatusPage';
import AdminDashboard from '@/pages/admin/AdminDashboard';
import AnalyticsPage from '@/pages/admin/AnalyticsPage';
import SettingsPage from '@/pages/admin/SettingsPage';
import DoctorDashboard from '@/pages/doctor/DoctorDashboard';

// Extend Chakra theme
const theme = extendTheme({
  fonts: {
    heading: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`,
    body: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`,
  },
  colors: {
    brand: {
      50: '#e3f2fd',
      100: '#bbdefb',
      200: '#90caf9',
      300: '#64b5f6',
      400: '#42a5f5',
      500: '#2196f3',
      600: '#1e88e5',
      700: '#1976d2',
      800: '#1565c0',
      900: '#0d47a1',
    },
  },
  config: {
    initialColorMode: 'light',
    useSystemColorMode: false,
  },
});

const DashboardRedirect: React.FC = () => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role === 'admin') {
    return <Navigate to="/admin/dashboard" replace />;
  } else if (user.role === 'doctor') {
    return <Navigate to="/doctor/dashboard" replace />;
  }

  return <Navigate to="/login" replace />;
};

function App() {
  return (
    <ChakraProvider theme={theme}>
      <AuthProvider>
        <QueueProvider>
          <LanguageProvider>
            <BrowserRouter basename="/E2W-QUEUE-LATEST">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<QRJoinPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/patient/join" element={<PatientJoinPage />} />
                <Route path="/patient/confirmation/:patientId" element={<ConfirmationPage />} />
                <Route path="/patient/status/:patientId" element={<PatientStatusPage />} />
                <Route path="/patient/status" element={<PatientStatusPage />} />

                {/* Protected Routes - Dashboard Redirect */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <DashboardRedirect />
                    </ProtectedRoute>
                  }
                />

                {/* Protected Routes - Admin */}
                <Route
                  path="/admin/dashboard"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/analytics"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <AnalyticsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/settings"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <SettingsPage />
                    </ProtectedRoute>
                  }
                />

                {/* Protected Routes - Doctor */}
                <Route
                  path="/doctor/dashboard"
                  element={
                    <ProtectedRoute allowedRoles={['doctor']}>
                      <DoctorDashboard />
                    </ProtectedRoute>
                  }
                />

                {/* Catch all */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </BrowserRouter>
          </LanguageProvider>
        </QueueProvider>
      </AuthProvider>
    </ChakraProvider>
  );
}

export default App;
