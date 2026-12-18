import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

/**
 * Route guard shell prepared for authenticated areas (account, orders, checkout).
 * Set `enforceAuth={true}` once the Supabase authentication flow is implemented.
 */
export function ProtectedRoute({ enforceAuth = false, redirectTo = '/account' }) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (!enforceAuth) {
    return <Outlet />;
  }

  if (loading) {
    return null;
  }

  if (!isAuthenticated) {
    return <Navigate to={redirectTo} replace state={{ from: location }} />;
  }

  return <Outlet />;
}
