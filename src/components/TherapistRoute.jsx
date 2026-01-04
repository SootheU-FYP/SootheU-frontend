import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const TherapistRoute = ({ children }) => {
  const { user, isLoading, isTherapist } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center gradient-soft">
        <div className="animate-pulse text-primary">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  if (!isTherapist) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default TherapistRoute;
