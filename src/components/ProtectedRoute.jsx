import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function ProtectedRoute({ children, roles }) {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(currentUser.role)) {
    // if user doesn't have right role, send them to home or their dashboard
    const fallback = {
      user: '/user/dashboard',
      donor: '/donor/dashboard',
      admin: '/admin/dashboard'
    }[currentUser.role] || '/';
    return <Navigate to={fallback} replace />;
  }

  return children;
}
