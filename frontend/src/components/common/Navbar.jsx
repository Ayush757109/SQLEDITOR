import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar__logo">
        <span className="navbar__logo-icon">⬡</span>
        CipherSQL<span className="navbar__logo-accent">Studio</span>
      </Link>

      <div className="navbar__actions">
        {user ? (
          <>
            <span style={{ color: '#64748b', fontSize: 12 }}>
              {user.username}
            </span>
            <button className="btn btn--ghost" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn--ghost">Login</Link>
            <Link to="/register" className="btn btn--primary">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}
