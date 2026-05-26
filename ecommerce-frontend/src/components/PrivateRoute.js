import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const PrivateRoute = ({ children, roles }) => {
  const { user } = useAuth();

  if (!user) {
    // Non connecté → redirection vers login
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.some(role => user.roles?.includes(role))) {
    // Connecté mais pas le bon rôle → redirection vers accueil
    return <Navigate to="/" replace />;
  }

  // Autorisé → afficher la page
  return children;
};

export default PrivateRoute;