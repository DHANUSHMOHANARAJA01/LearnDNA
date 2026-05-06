import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import Button from '../ui/Button.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 40px',
      height: 64,
      background: 'rgba(10, 10, 15, 0.8)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--color-border)',
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <span style={{ fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: 18, color: 'var(--color-text-primary)' }}>Learn</span>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, color: 'var(--color-accent)' }}>DNA</span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {user ? (
          <>
            <Link to="/dashboard" style={{ color: 'var(--color-text-secondary)', fontSize: 14, fontWeight: 500 }}>
              Dashboard
            </Link>
            <Button variant="ghost" size="sm" onClick={handleLogout}>Sign Out</Button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: 'var(--color-text-secondary)', fontSize: 14, fontWeight: 500 }}>
              Sign In
            </Link>
            <Button variant="primary" size="sm" onClick={() => navigate('/register')}>Get Started</Button>
          </>
        )}
      </div>
    </nav>
  );
}
