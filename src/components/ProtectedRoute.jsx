import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading, user } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    // Redirect to signin while saving the attempted location
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }

  // If authenticated but selections are missing, redirect to selection page
  // We check if selectedSport exists and is not an empty string
  const needsContext = !user?.preferences?.selectedSport || user?.preferences?.selectedSport === '';
  if (needsContext && location.pathname !== '/select-context') {
    return <Navigate to="/select-context" replace />;
  }

  return children;
};

export default ProtectedRoute;
