import { useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { GAME_BASE_URL } from '../config/config';
import { useAuth } from '../contexts/useAuth';
import { NewsFeed } from './NewsFeed';
import { TopMenu } from './TopMenu';
import './Home.css';

const plannedFeatures = [
  { label: 'City management', icon: 'cities' },
  { label: 'Resource tracking', icon: 'resources' },
  { label: 'News and updates', icon: 'nav-wiki' },
  { label: 'Leaderboards', icon: 'leaderboard' },
];

export function Home() {
  const { isAuthenticated, loading, player, logout, validateSession } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated && !loading && !validateSession()) {
      void logout();
    }
  }, [isAuthenticated, loading, logout, validateSession]);

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      navigate('/login', { replace: true });
    }
  };

  const handleGame = async () => {
    const authToken = validateSession();
    if (!authToken) {
      await handleLogout();
      return;
    }
    window.open(`${GAME_BASE_URL}?token=${encodeURIComponent(authToken)}`, '_blank', 'noopener');
  };

  if (!isAuthenticated) {
    return loading ? null : <Navigate to="/login" replace />;
  }

  return (
    <div className="home-screen">
      <div className="home-stage">
        <TopMenu />
        <main className="home-panels">
          <NewsFeed />
          <section className="portal-panel welcome-panel" aria-labelledby="welcome-heading">
            <header className="welcome-heading">
              <h1 id="welcome-heading">Welcome back, {player?.username}!</h1>
              <p>Player Dashboard</p>
            </header>
            <div className="welcome-features">
              <h2>Planned features</h2>
              <ul>
                {plannedFeatures.map(({ label, icon }) => (
                  <li key={label}><img src={`/images/home/${icon}.png`} alt="" />{label}</li>
                ))}
              </ul>
            </div>
            <div className="home-actions">
              <button type="button" className="portal-button" onClick={handleGame}>Play Game</button>
              <button type="button" className="portal-button logout-button" onClick={handleLogout}>Log Out</button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
