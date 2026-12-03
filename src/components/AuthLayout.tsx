import type { ReactNode } from 'react';
import './Login.css';

interface AuthLayoutProps {
  page: 'login' | 'register';
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function AuthLayout({ page, title, subtitle, children }: AuthLayoutProps) {
  return (
    <main className={page === 'register' ? 'login-screen register-screen' : 'login-screen'}>
      <label className="login-language">
        <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
          <circle cx="11" cy="11" r="10" />
          <ellipse cx="11" cy="11" rx="4.8" ry="10" />
          <path d="M1.5 7q9.5 3 19 0m-19 7q9.5-3 19 0" />
        </svg>
        <select aria-label="Language" defaultValue="en"><option value="en">EN</option></select>
      </label>
      <section className="login-composition" aria-labelledby="auth-title">
        <img className="login-logo" src="/images/rise-login-logo.png" alt="Rise of Epochs" />
        <p className="login-tagline">BUILD · EXPLORE · EVOLVE</p>
        <div className="portal-panel login-panel">
          <header className="login-heading">
            <h1 id="auth-title">{title}</h1>
            {subtitle && <p>{subtitle}</p>}
          </header>
          {children}
        </div>
      </section>
    </main>
  );
}
