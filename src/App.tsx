import { useState, useEffect } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import BusRoutes from './pages/BusRoutes';
import BusTracking from './pages/BusTracking';
import { logoutStudent, getCurrentUser } from './lib/auth';
import { BusRoute, Bus } from './types';

type Page = 'login' | 'register' | 'forgot-password' | 'routes' | 'tracking';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [studentId, setStudentId] = useState<string>('');
  const [selectedRoute, setSelectedRoute] = useState<BusRoute | null>(null);
  const [selectedBuses, setSelectedBuses] = useState<Bus[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const { user } = await getCurrentUser();
      if (user) {
        setStudentId(user.id);
        setCurrentPage('routes');
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const handleLoginSuccess = (id: string) => {
    setStudentId(id);
    setCurrentPage('routes');
  };

  const handleLogout = async () => {
    await logoutStudent();
    setStudentId('');
    setCurrentPage('login');
    setSelectedRoute(null);
    setSelectedBuses([]);
  };

  const handleRouteSelect = (route: BusRoute, buses: Bus[]) => {
    setSelectedRoute(route);
    setSelectedBuses(buses);
    setCurrentPage('tracking');
  };

  const handleBackToRoutes = () => {
    setSelectedRoute(null);
    setSelectedBuses([]);
    setCurrentPage('routes');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600 font-semibold text-lg">Loading Bus Tracker...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {currentPage === 'login' && (
        <Login
          onLoginSuccess={handleLoginSuccess}
          onRegisterClick={() => setCurrentPage('register')}
          onForgotPasswordClick={() => setCurrentPage('forgot-password')}
        />
      )}

      {currentPage === 'register' && (
        <Register
          onBackClick={() => setCurrentPage('login')}
          onRegisterSuccess={() => setCurrentPage('login')}
        />
      )}

      {currentPage === 'forgot-password' && (
        <ForgotPassword onBackClick={() => setCurrentPage('login')} />
      )}

      {currentPage === 'routes' && (
        <BusRoutes
          studentId={studentId}
          onRouteSelect={handleRouteSelect}
          onLogout={handleLogout}
        />
      )}

      {currentPage === 'tracking' && selectedRoute && (
        <BusTracking
          studentId={studentId}
          route={selectedRoute}
          buses={selectedBuses}
          onBack={handleBackToRoutes}
        />
      )}
    </div>
  );
}
