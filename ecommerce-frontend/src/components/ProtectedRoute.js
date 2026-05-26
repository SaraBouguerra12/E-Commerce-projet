import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

/**
 * ProtectedRoute — protège une route selon le rôle de l'utilisateur.
 *
 * Usage dans App.js :
 *   <Route path="/cart"       element={<ProtectedRoute roles={['CLIENT','ADMIN','SUPER_ADMIN']}><Cart /></ProtectedRoute>} />
 *   <Route path="/admin"      element={<ProtectedRoute roles={['ADMIN','SUPER_ADMIN']}><Admin /></ProtectedRoute>} />
 *   <Route path="/superadmin" element={<ProtectedRoute roles={['SUPER_ADMIN']}><SuperAdminDashboard /></ProtectedRoute>} />
 */
const ProtectedRoute = ({ children, roles = [] }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Pendant le chargement de l'auth depuis localStorage, on attend
  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="spinner-border text-primary" role="status" />
          <p style={{ marginTop: '1rem', color: '#666' }}>Vérification des droits...</p>
        </div>
      </div>
    );
  }

  // Non connecté → redirection vers /login avec mémorisation de la page demandée
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Vérification du rôle (supporte ROLE_ADMIN et ADMIN)
  if (roles.length > 0) {
    const userRole = user.role || user.roles?.[0] || '';
    // Normalise : "ROLE_ADMIN" → "ADMIN"
    const normalizedRole = userRole.replace('ROLE_', '');

    const hasAccess = roles.some(r => r.replace('ROLE_', '') === normalizedRole);

    if (!hasAccess) {
      // Connecté mais mauvais rôle → redirection selon son rôle
      if (normalizedRole === 'CLIENT') return <Navigate to="/" replace />;
      if (normalizedRole === 'ADMIN') return <Navigate to="/admin" replace />;
      return <Navigate to="/" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;