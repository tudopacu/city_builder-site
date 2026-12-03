import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import './PortalPage.css';

interface PortalPageProps {
  page: 'terms' | 'privacy' | 'news';
  title: string;
  backTo: string;
  backLabel: string;
  subtitle?: ReactNode;
  children: ReactNode;
}

export function PortalPage({ page, title, backTo, backLabel, subtitle, children }: PortalPageProps) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} | Rise of Epochs`;
    return () => { document.title = previousTitle; };
  }, [title]);

  return (
    <main className={`portal-page page-${page}`}>
      <article className="portal-panel portal-document">
        <Link to={backTo}>← {backLabel}</Link>
        <header>
          <img src="/images/rise-login-logo.png" alt="Rise of Epochs" />
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </header>
        {children}
      </article>
    </main>
  );
}
