import React, { useState } from 'react';
import { Form, Button, Alert, Card } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './AuthPage.css';
// ✅ Fichier correct — src/components/AuthPage.js

const AuthPage = () => {
  const location = useLocation();
  const isRegister = location.pathname === '/register';
  const navigate = useNavigate();
  const { login, register, forgotPassword } = useAuth();

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isForgot, setIsForgot] = useState(location.pathname === '/forgot-password');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  /**
   * Redirige vers la bonne page selon le rôle de l'utilisateur
   * après un login réussi.
   */
  const redirectAfterLogin = (userData) => {
    // Récupère la page que l'utilisateur voulait visiter avant d'être redirigé
    const from = location.state?.from?.pathname;

    const role = userData?.role || userData?.roles?.[0] || '';
    const normalizedRole = role.replace('ROLE_', '');

    if (from && from !== '/login' && from !== '/register') {
      navigate(from, { replace: true });
      return;
    }

    switch (normalizedRole) {
      case 'SUPER_ADMIN':
        navigate('/superadmin', { replace: true });
        break;
      case 'ADMIN':
        navigate('/admin', { replace: true });
        break;
      case 'CLIENT':
      default:
        navigate('/', { replace: true });
        break;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    try {
      if (isForgot) {
        const res = await forgotPassword(form.email);
        if (res.success) setSuccess('Email envoyé ! Vérifiez votre boîte mail.');
        else setError(res.message);
        return;
      }

      if (isRegister) {
        const res = await register(form);
        if (res.success) {
          setSuccess('Inscription réussie ! Vérifiez votre email pour activer votre compte.');
          setTimeout(() => navigate('/login'), 3000);
        } else {
          setError(res.message);
        }
      } else {
        const res = await login(form.email, form.password);
        if (res.success) {
          // ✅ Redirection immédiate selon le rôle après login
          redirectAfterLogin(res.user || res);
        } else {
          setError(res.message || 'Email ou mot de passe incorrect.');
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <Card className="auth-card">
        <h2>
          {isForgot ? 'Mot de passe oublié' : isRegister ? 'Inscription' : 'Connexion'}
        </h2>

        {error && <Alert variant="danger">{error}</Alert>}
        {success && <Alert variant="success">{success}</Alert>}

        <Form onSubmit={handleSubmit}>
          {isRegister && !isForgot && (
            <>
              <Form.Group className="mb-3">
                <Form.Label>Prénom</Form.Label>
                <Form.Control
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Nom</Form.Label>
                <Form.Control
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Téléphone</Form.Label>
                <Form.Control
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                />
              </Form.Group>
            </>
          )}

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </Form.Group>

          {!isForgot && (
            <Form.Group className="mb-3">
              <Form.Label>Mot de passe</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                minLength={6}
              />
            </Form.Group>
          )}

          <Button type="submit" className="w-100" disabled={isLoading}>
            {isLoading
              ? '⏳ Chargement...'
              : isForgot
              ? 'Envoyer le lien'
              : isRegister
              ? "S'inscrire"
              : 'Se connecter'}
          </Button>
        </Form>

        <div className="mt-3 text-center">
          {!isForgot && isRegister ? (
            <p>Déjà un compte ? <Link to="/login">Se connecter</Link></p>
          ) : !isForgot ? (
            <>
              <p><Link to="/register">Créer un compte</Link></p>
              <p>
                <button
                  type="button"
                  className="btn btn-link p-0"
                  onClick={() => { setIsForgot(true); setError(''); setSuccess(''); }}
                >
                  Mot de passe oublié ?
                </button>
              </p>
            </>
          ) : (
            <p>
              <button
                type="button"
                className="btn btn-link p-0"
                onClick={() => { setIsForgot(false); setError(''); setSuccess(''); }}
              >
                ← Retour à la connexion
              </button>
            </p>
          )}
        </div>
      </Card>
    </div>
  );
};

export default AuthPage;