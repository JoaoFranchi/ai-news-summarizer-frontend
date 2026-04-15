import React, { useState } from 'react';
import { registerUser } from '../api';

const normalizeApiError = (err, fallback) => {
  const detail = err?.response?.data?.detail;

  if (typeof detail === 'string') {
    return detail;
  }

  if (Array.isArray(detail)) {
    const messages = detail
      .map((item) => {
        if (typeof item === 'string') {
          return item;
        }
        if (item && typeof item.msg === 'string') {
          return item.msg;
        }
        return null;
      })
      .filter(Boolean);

    if (messages.length > 0) {
      return messages.join(', ');
    }
  }

  return fallback;
};

const RegisterForm = ({ onRegisterSuccess, onSwitchToLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await registerUser({ name, email, password });
      if (onRegisterSuccess) {
        onRegisterSuccess();
      }
    } catch (err) {
      setError(normalizeApiError(err, 'Failed to register'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.card}>
      <h2>Register</h2>
      {error && <p style={styles.error}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          style={styles.input}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          style={styles.input}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          style={styles.input}
          required
          minLength={8}
        />
        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>
      <p>
        Already have an account?{' '}
        <button type="button" style={styles.linkButton} onClick={onSwitchToLogin}>
          Login
        </button>
      </p>
    </div>
  );
};

const styles = {
  card: {
    maxWidth: '420px',
    margin: '30px auto',
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '24px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  input: {
    width: '100%',
    marginBottom: '12px',
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '4px',
  },
  button: {
    width: '100%',
    backgroundColor: '#1f6feb',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    padding: '10px',
    cursor: 'pointer',
  },
  linkButton: {
    border: 'none',
    background: 'none',
    color: '#1f6feb',
    cursor: 'pointer',
    padding: 0,
  },
  error: {
    color: '#c62828',
  },
};

export default RegisterForm;
