import { motion } from 'framer-motion';

export default function OptionCard({ option, selected, onSelect }) {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      onClick={() => onSelect(option.value)}
      style={{
        padding: '16px 20px',
        borderRadius: 'var(--radius-md)',
        border: selected ? '2px solid var(--color-accent)' : '1.5px solid var(--color-border)',
        background: selected ? 'rgba(92, 111, 255, 0.1)' : 'var(--color-surface)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        transition: 'all var(--transition-base)',
        boxShadow: selected ? 'var(--shadow-accent)' : 'none',
      }}
    >
      <div style={{
        width: 22,
        height: 22,
        borderRadius: '50%',
        border: selected ? '2px solid var(--color-accent)' : '2px solid var(--color-border)',
        background: selected ? 'var(--color-accent)' : 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        transition: 'all var(--transition-base)',
      }}>
        {selected && <span style={{ color: '#fff', fontSize: 12, fontWeight: 700 }}>✓</span>}
      </div>
      <span style={{
        color: selected ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
        fontWeight: selected ? 500 : 400,
        fontSize: 15,
        transition: 'color var(--transition-base)',
      }}>
        {option.label}
      </span>
    </motion.div>
  );
}
