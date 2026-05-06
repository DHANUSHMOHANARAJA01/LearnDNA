import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Badge from '../ui/Badge.jsx';
import Button from '../ui/Button.jsx';
import { formatDate } from '../../utils/helpers.js';

export default function BlueprintCard({ blueprint, onDelete, index }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        transition: 'border-color var(--transition-base)',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-accent)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; }}
    >
      <div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 6 }}>
          {blueprint.topic}
        </h3>
        <p style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{formatDate(blueprint.createdAt)}</p>
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <Badge variant="accent">{blueprint.total_duration_weeks}w</Badge>
      </div>

      <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
        <Button
          variant="primary"
          size="sm"
          fullWidth
          onClick={() => navigate(`/roadmap/${blueprint.blueprintId}`)}
        >
          View Roadmap
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete(blueprint.blueprintId)}
          style={{ color: 'var(--color-error)', flexShrink: 0 }}
        >
          ✕
        </Button>
      </div>
    </motion.div>
  );
}
