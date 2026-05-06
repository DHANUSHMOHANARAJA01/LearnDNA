export default function ProgressDots({ current, total }) {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          style={{
            width: i === current - 1 ? 24 : 8,
            height: 8,
            borderRadius: 4,
            background: i < current ? 'var(--color-accent)' : 'var(--color-border)',
            transition: 'all var(--transition-base)',
          }}
        />
      ))}
    </div>
  );
}
