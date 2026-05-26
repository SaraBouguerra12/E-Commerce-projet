import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';
import AuthPage from './components/AuthPage';
import VerifyEmail from './components/VerifyEmail';
import ResetPassword from './components/ResetPassword';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Admin from './components/Admin';
import SuperAdminDashboard from './components/SuperAdminDashboard';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Header />
          <div className="container mt-4">
            <Routes>
              {/* Public */}
              <Route path="/" element={<ProductList />} />
              <Route path="/login" element={<AuthPage />} />
              <Route path="/register" element={<AuthPage />} />
              <Route path="/forgot-password" element={<AuthPage />} />
              <Route path="/verify-email" element={<VerifyEmail />} />
              <Route path="/reset-password" element={<ResetPassword />} />

              {/* Protégées — CLIENT, ADMIN et SUPER_ADMIN */}
              <Route
                path="/cart"
                element={
                  <ProtectedRoute roles={['CLIENT', 'ADMIN', 'SUPER_ADMIN']}>
                    <Cart />
                  </ProtectedRoute>
                }
              />

              {/* Protégées — ADMIN et SUPER_ADMIN */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute roles={['ADMIN', 'SUPER_ADMIN']}>
                    <Admin />
                  </ProtectedRoute>
                }
              />

              {/* Protégée — SUPER_ADMIN uniquement */}
              <Route
                path="/superadmin"
                element={
                  <ProtectedRoute roles={['SUPER_ADMIN']}>
                    <SuperAdminDashboard />
                  </ProtectedRoute>
                }
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;