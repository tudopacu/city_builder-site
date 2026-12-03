import { Link } from 'react-router-dom';

const menuItems = ['Home', 'Tutorials', 'Help', 'Media', 'Forum', 'Wiki'];

export function TopMenu() {
  return (
    <header className="home-header">
      <div className="home-brand">
        <img src="/images/home/wordmark.png" alt="Rise of Epochs" width="305" height="170" />
        <p>Build · Explore · Evolve</p>
      </div>
      <nav className="home-menu" aria-label="Main navigation">
        {menuItems.map((label) => {
          const content = <>
            <img src={`/images/home/nav-${label.toLowerCase()}.png`} alt="" />
            {label}
          </>;

          return label === 'Home' ? (
            <Link key={label} to="/" aria-current="page">{content}</Link>
          ) : (
            <button key={label} type="button" disabled title={`${label} is coming soon`}>{content}</button>
          );
        })}
      </nav>
    </header>
  );
}
