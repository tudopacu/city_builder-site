import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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

  const handleGame = async () => {
    const authToken = validateSession();
    if (!authToken) {
      await logout();
      navigate('/login');
      return;
    }
    window.open(`${GAME_BASE_URL}?token=${encodeURIComponent(authToken)}`, '_blank', 'noopener');
  };

  return (
    <div className="home-screen">
      <div className="home-stage">
        <TopMenu />
        <main className="home-panels">
          <section className="portal-panel news-panel" aria-labelledby="news-heading">
            <h2 id="news-heading">News</h2>
            <NewsFeed page={1} pageSize={3} />
            <div className="news-pagination">
              <Link className="more-news-button" to="/news">More News</Link>
            </div>
          </section>
          <section className="portal-panel welcome-panel" aria-labelledby="welcome-heading">
            <header className="welcome-heading">
              <h1 id="welcome-heading">
                {isAuthenticated && player ? `Welcome back, ${player.username}!` : 'Welcome to Rise of Epochs'}
              </h1>
              {isAuthenticated && <p>Player Dashboard</p>}
            </header>
            <div className="welcome-features">
              <h2>Planned features</h2>
              <ul>
                {plannedFeatures.map(({ label, icon }) => (
                  <li key={label}><img src={`/images/home/${icon}.png`} alt="" />{label}</li>
                ))}
              </ul>
            </div>
            {!loading && (
              <div className="home-actions">
                {isAuthenticated ? (
                  <>
                    <button type="button" className="portal-button" onClick={handleGame}>Play Game</button>
                    <button type="button" className="portal-button logout-button" onClick={logout}>Log Out</button>
                  </>
                ) : (
                  <>
                    <Link className="portal-button" to="/login">Log In</Link>
                    <Link className="portal-button" to="/register">Create Account</Link>
                  </>
                )}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
