import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { isSafeInternalPath } from '../utils/validation.js';

export function GuestRoute({ children }) {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (isAuthenticated) {
    const intended = location.state?.from;
    if (!user?.onboardingCompleted) {
      return (
        <Navigate
          to="/onboarding"
          replace
          state={isSafeInternalPath(intended) ? { from: intended } : undefined}
        />
      );
    }
    const target = isSafeInternalPath(intended) ? intended : '/';
    return <Navigate to={target} replace />;
  }

  return children;
}
