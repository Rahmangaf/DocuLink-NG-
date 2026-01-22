
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';

interface PrivateRouteProps {
  role?: 'user' | 'admin';
}

export const PrivateRoute: React.FC<PrivateRouteProps> = ({ role }) => {
  const user = useAppStore((state) => state.user);

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  if (role && user.role !== role) {
    // Redirect to appropriate dashboard if role mismatch
    return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/app/dashboard'} replace />;
  }

  return <Outlet />;
};
