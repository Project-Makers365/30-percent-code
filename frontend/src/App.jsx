import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/auth/LoginPage';
import AdminLoginPage from './pages/auth/AdminLoginPage';
import UserLoginPage from './pages/auth/UserLoginPage';
import DonorLoginPage from './pages/auth/DonorLoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import UserDashboardPage from './pages/UserDashboardPage';
import DonorDashboardPage from './pages/DonorDashboardPage';
import NotFoundPage from './pages/NotFoundPage';

function HomeRedirect() {
  const { user } = useAuth();
  return <Navigate to={user ? '/dashboard' : '/user/login'} replace />;
}

function RoleDashboardRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/user/login" replace />;
  if (user.role === 'ADMIN') return <Navigate to="/admin/dashboard" replace />;
  if (user.role === 'DONOR') return <Navigate to="/donor/dashboard" replace />;
  return <Navigate to="/user/dashboard" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster position="top-right" />
        <Routes>
          <Route path="/" element={<HomeRedirect />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/user/login" element={<UserLoginPage />} />
          <Route path="/donor/login" element={<DonorLoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/dashboard"
            element={(
              <ProtectedRoute>
                <RoleDashboardRedirect />
              </ProtectedRoute>
            )}
          />
          <Route
            path="/admin/dashboard"
            element={(
              <ProtectedRoute roles={['ADMIN']}>
                <AdminDashboardPage />
              </ProtectedRoute>
            )}
          />
          <Route
            path="/user/dashboard"
            element={(
              <ProtectedRoute roles={['USER']}>
                <UserDashboardPage />
              </ProtectedRoute>
            )}
          />
          <Route
            path="/donor/dashboard"
            element={(
              <ProtectedRoute roles={['DONOR']}>
                <DonorDashboardPage />
              </ProtectedRoute>
            )}
          />
          <Route
            path="/legacy/dashboard"
            element={(
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            )}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
