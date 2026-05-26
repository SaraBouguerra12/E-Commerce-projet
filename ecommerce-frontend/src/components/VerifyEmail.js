import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import AuthService from '../services/AuthService';

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    if (token) {
      AuthService.verifyEmail(token)
        .then(() => setStatus('success'))
        .catch(() => setStatus('error'));
    }
  }, [token]);

  return (
    <div className="container mt-5 text-center">
      {status === 'loading' && <p>Vérification...</p>}
      {status === 'success' && (
        <div>
          <h2>✅ Email vérifié !</h2>
          <Link to="/login" className="btn btn-primary mt-3">Se connecter</Link>
        </div>
      )}
      {status === 'error' && <h2>❌ Lien invalide</h2>}
    </div>
  );
};
export default VerifyEmail;