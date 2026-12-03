import { useState, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/useAuth';
import { AuthField } from './AuthField';
import { AuthLayout } from './AuthLayout';

/** Full-screen Rise of Epochs login page. */
export function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [validationError, setValidationError] = useState('');

  const { login, loading, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (!username || !password) {
      setValidationError('Email or username and password are required');
      return;
    }

    const success = await login({ username, password });
    if (success) navigate('/');
  };

  return (
    <AuthLayout page="login" title="WELCOME, BUILDER" subtitle="One world. Many eras. Your legacy.">
      <form onSubmit={handleSubmit} className="login-form">
        <AuthField id="login-username" type="text" label="Email or Username" autoComplete="username"
          value={username} onChange={setUsername} disabled={loading} />
        <AuthField id="login-password" type="password" label="Password" autoComplete="current-password"
          value={password} onChange={setPassword} disabled={loading} />
        {(validationError || error) && (
          <div className="login-error" role="alert">{validationError || error}</div>
        )}
        <button type="submit" disabled={loading} className="portal-button login-submit">
          <span>{loading ? 'SIGNING IN…' : 'LOG IN'}</span>
        </button>
      </form>
      <nav className="login-links" aria-label="Account help">
        <Link to="/register">
          <svg className="login-link-icon" viewBox="0 0 28 25" aria-hidden="true">
            <ellipse cx="12" cy="7" rx="4.9" ry="5" />
            <path d="M1 23c0-5 4-8 8-8h4c5 0 9 4 9 8zM19 12h8m-4-4v8" />
          </svg>
          Create Account
        </Link>
        <span className="login-link-divider" aria-hidden="true" />
        <a href="mailto:support@riseofepochs.example?subject=Password%20reset">
          <svg className="login-link-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="m10 9-9 10v4h4v-3h3v-3h3l3-3" />
            <circle cx="16.6" cy="7.6" r="6.5" />
            <circle cx="17.4" cy="5.5" r="1.1" fill="currentColor" stroke="none" />
          </svg>
          Forgot Password?
        </a>
      </nav>
    </AuthLayout>
  );
}
