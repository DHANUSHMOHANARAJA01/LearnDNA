import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button.jsx';

export default function EmptyState() {
  const navigate = useNavigate();
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 20,
      padding: '80px 24px',
      textAlign: 'center',
    }}>
      <div style={{ fontSize: 56 }}>🧬</div>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--color-text-primary)' }}>
        No blueprints yet
      </h3>
      <p style={{ color: 'var(--color-text-muted)', maxWidth: 360, fontSize: 14 }}>
        You haven't generated any blueprints yet. Start by taking the cognitive profile quiz.
      </p>
      <Button onClick={() => navigate('/onboarding')}>Generate Your First Blueprint</Button>
    </div>
  );
}
