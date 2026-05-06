import { motion } from 'framer-motion';

export default function MilestoneItem({ text, completed, onToggle }) {
  return (
    <motion.div
      onClick={onToggle}
      whileHover={{ x: 4 }}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 10,
        padding: '8px 0',
        cursor: 'pointer',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div style={{
        width: 18,
        height: 18,
        borderRadius: 4,
        border: `2px solid ${completed ? 'var(--color-success)' : 'var(--color-border)'}`,
        background: completed ? 'var(--color-success)' : 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        marginTop: 2,
        transition: 'all var(--transition-base)',
      }}>
        {completed && <span style={{ color: '#000', fontSize: 10, fontWeight: 700 }}>✓</span>}
      </div>
      <span style={{
        fontSize: 13,
        color: completed ? 'var(--color-text-muted)' : 'var(--color-text-secondary)',
        textDecoration: completed ? 'line-through' : 'none',
        lineHeight: 1.5,
        transition: 'color var(--transition-base)',
      }}>
        {text}
      </span>
    </motion.div>
  );
}
