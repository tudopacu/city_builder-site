import { useState } from 'react';

interface AuthFieldProps {
  id: string;
  label: string;
  type: 'text' | 'email' | 'password';
  autoComplete: string;
  value: string;
  onChange: (value: string) => void;
  disabled: boolean;
}

const icons = {
  text: <>
    <ellipse cx="14" cy="9.5" rx="6.1" ry="6.75" />
    <path d="M2 27c0-5 5-9 10-9h4c5 0 10 4 10 9z" />
  </>,
  email: <>
    <rect x="2" y="7" width="24" height="18" rx="2" />
    <path d="m3 9 11 9L25 9" />
  </>,
  password: <>
    <path d="M7 13V9C7-1 21-1 21 9v4" />
    <rect x="3" y="13" width="22" height="16" rx="2" />
    <path d="M14 19v4" />
  </>,
};

export function AuthField({ id, label, type, autoComplete, value, onChange, disabled }: AuthFieldProps) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="login-field">
      <svg className="login-field-icon" viewBox="0 0 28 32" aria-hidden="true">{icons[type]}</svg>
      <label className="visually-hidden" htmlFor={id}>{label}</label>
      <input
        id={id}
        type={visible ? 'text' : type}
        autoComplete={autoComplete}
        placeholder={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        required
      />
      {type === 'password' && (
        <button
          className="login-password-toggle"
          type="button"
          onClick={() => setVisible(!visible)}
          aria-label={`${visible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
          disabled={disabled}
        >
          <svg viewBox="0 0 30 22" aria-hidden="true">
            <path d="M1.5 11c7-11 20-11 27 0-7 11-20 11-27 0z" />
            <circle cx="15" cy="11" r="4.15" />
            {visible && <path d="m4 4 16 16" />}
          </svg>
        </button>
      )}
    </div>
  );
}
