import { motion } from 'framer-motion';

export default function ProgressBar({ value, max, label, style }) {
  const percent = Math.min(100, Math.round((value / max) * 100));
  return (
    <div style={{ width: '100%', ...style }}>
      {label && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13, color: 'var(--color-text-secondary)' }}>
          <span>{label}</span>
          <span>{percent}%</span>
        </div>
      )}
      <div style={{
        height: 6,
        background: 'var(--color-surface-2)',
        borderRadius: 'var(--radius-full)',
        overflow: 'hidden',
        border: '1px solid var(--color-border)',
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{
            height: '100%',
            background: 'linear-gradient(90deg, var(--color-accent), var(--color-success))',
            borderRadius: 'var(--radius-full)',
          }}
        />
      </div>
    </div>
  );
}
