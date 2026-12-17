import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { isSafeInternalPath } from '../utils/validation.js';

export function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    const intended = `${location.pathname}${location.search || ''}`;
    const safeRedirect = isSafeInternalPath(intended) ? intended : '/';

    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: safeRedirect,
          reason: 'Please sign in or create a free demonstration account to access this section.',
        }}
      />
    );
  }

  return children;
}
