import { motion } from 'framer-motion';

const styles = {
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    borderRadius: 'var(--radius-md)',
    fontFamily: 'var(--font-body)',
    fontWeight: 600,
    fontSize: '15px',
    transition: 'all var(--transition-base)',
    border: 'none',
    cursor: 'pointer',
    outline: 'none',
    whiteSpace: 'nowrap',
  },
  primary: {
    background: 'var(--color-accent)',
    color: '#fff',
    padding: '12px 24px',
  },
  secondary: {
    background: 'transparent',
    color: 'var(--color-accent)',
    border: '1.5px solid var(--color-accent)',
    padding: '12px 24px',
  },
  ghost: {
    background: 'transparent',
    color: 'var(--color-text-secondary)',
    padding: '10px 20px',
  },
  sm: { padding: '8px 16px', fontSize: '13px' },
  lg: { padding: '16px 32px', fontSize: '17px' },
  disabled: { opacity: 0.5, cursor: 'not-allowed', pointerEvents: 'none' },
  fullWidth: { width: '100%' },
};

export default function Button({ children, variant = 'primary', size, fullWidth, disabled, loading, onClick, type = 'button', style }) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      whileHover={!disabled && !loading ? { scale: 1.02, brightness: 1.1 } : {}}
      whileTap={!disabled && !loading ? { scale: 0.97 } : {}}
      style={{
        ...styles.base,
        ...styles[variant],
        ...(size && styles[size]),
        ...(fullWidth && styles.fullWidth),
        ...((disabled || loading) && styles.disabled),
        ...style,
      }}
    >
      {loading ? (
        <>
          <span className="animate-spin" style={{ display: 'inline-block', width: 16, height: 16, border: '2px solid currentColor', borderTopColor: 'transparent', borderRadius: '50%' }} />
          Loading...
        </>
      ) : children}
    </motion.button>
  );
}
