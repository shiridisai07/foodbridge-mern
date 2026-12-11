import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const getHomeForRole = (role) => {
  if (role === 'donor') return '/donor-dashboard';
  if (role === 'receiver') return '/receiver-dashboard';
  if (role === 'admin') return '/admin-dashboard';
  return '/';
};

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="container page-section" style={{ textAlign: 'center' }}>
        <p>Loading your session...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={getHomeForRole(user.role)} replace />;
  }

  return children;
};

export default ProtectedRoute;
