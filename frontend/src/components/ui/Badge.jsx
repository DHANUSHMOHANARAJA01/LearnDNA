const variantStyles = {
  default: { background: 'var(--color-surface-2)', color: 'var(--color-text-secondary)', border: '1px solid var(--color-border)' },
  accent: { background: 'rgba(92, 111, 255, 0.15)', color: 'var(--color-accent)', border: '1px solid rgba(92, 111, 255, 0.3)' },
  success: { background: 'rgba(0, 212, 170, 0.15)', color: 'var(--color-success)', border: '1px solid rgba(0, 212, 170, 0.3)' },
  warning: { background: 'rgba(255, 179, 64, 0.15)', color: 'var(--color-warning)', border: '1px solid rgba(255, 179, 64, 0.3)' },
  error: { background: 'rgba(255, 69, 102, 0.15)', color: 'var(--color-error)', border: '1px solid rgba(255, 69, 102, 0.3)' },
};

export default function Badge({ children, variant = 'default', style }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        padding: '4px 10px',
        borderRadius: 'var(--radius-full)',
        fontSize: '12px',
        fontWeight: 600,
        fontFamily: 'var(--font-body)',
        letterSpacing: '0.03em',
        ...variantStyles[variant],
        ...style,
      }}
    >
      {children}
    </span>
  );
}
