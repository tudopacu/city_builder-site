import { useState, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthField } from './AuthField';
import { AuthLayout } from './AuthLayout';
import { useAuth } from '../contexts/useAuth';

/**
 * Registration Component Module
 * Handles player registration functionality
 */
export function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [validationError, setValidationError] = useState('');
  
  const { register, loading, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setValidationError('');

    // Validation
    if (!username || !email || !password || !confirmPassword) {
      setValidationError('All fields are required');
      return;
    }

    if (password !== confirmPassword) {
      setValidationError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setValidationError('Password must be at least 6 characters');
      return;
    }

    // Attempt registration
    const success = await register({ username, email, password, acceptedTerms });
    
    if (success) {
      navigate('/');
    }
  };

  return (
    <AuthLayout page="register" title="CREATE ACCOUNT">
      <form onSubmit={handleSubmit} className="login-form">
        <AuthField id="username" type="text" label="Username" autoComplete="username"
          value={username} onChange={setUsername} disabled={loading} />
        <AuthField id="email" type="email" label="Email" autoComplete="email"
          value={email} onChange={setEmail} disabled={loading} />
        <AuthField id="password" type="password" label="Password" autoComplete="new-password"
          value={password} onChange={setPassword} disabled={loading} />
        <AuthField id="confirmPassword" type="password" label="Confirm password" autoComplete="new-password"
          value={confirmPassword} onChange={setConfirmPassword} disabled={loading} />
        <div className="register-agreement">
          <input id="agreement" type="checkbox" name="acceptedTerms" aria-labelledby="agreement-text"
            checked={acceptedTerms} onChange={(event) => setAcceptedTerms(event.currentTarget.checked)}
            required disabled={loading} />
          <span id="agreement-text">
            <label htmlFor="agreement">I agree to the</label>{' '}
            <Link to="/terms" target="_blank" rel="noopener">Terms of Service</Link> and acknowledge the{' '}
            <Link to="/privacy" target="_blank" rel="noopener">Privacy Policy</Link>
          </span>
        </div>
        {(validationError || error) && (
          <div className="login-error" role="alert">{validationError || error}</div>
        )}
        <button type="submit" disabled={loading} className="portal-button login-submit">
          <span>{loading ? 'REGISTERING…' : 'REGISTER'}</span>
        </button>
      </form>
      <p className="login-links register-login-link">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </AuthLayout>
  );
}
