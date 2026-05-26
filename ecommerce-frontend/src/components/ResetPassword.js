import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Form, Button, Alert, Card } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const { resetPassword } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await resetPassword(token, password);
    setMessage(res.success ? 'Mot de passe modifié.' : res.message);
  };

  return (
    <div className="d-flex justify-content-center mt-5">
      <Card style={{ width: '400px' }} className="p-4">
        <h2>Nouveau mot de passe</h2>
        {message && <Alert variant={message.includes('modifié') ? 'success' : 'danger'}>{message}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group>
            <Form.Label>Nouveau mot de passe</Form.Label>
            <Form.Control type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          </Form.Group>
          <Button type="submit" className="mt-3 w-100">Réinitialiser</Button>
          <div className="mt-3 text-center">
            <Link to="/login">Se connecter</Link>
          </div>
        </Form>
      </Card>
    </div>
  );
};
export default ResetPassword;