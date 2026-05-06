import { motion } from 'framer-motion';

export default function LoadingPulse({ message = 'Loading...' }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 24,
      padding: 48,
    }}>
      <div style={{ display: 'flex', gap: 8 }}>
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{ scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: 'var(--color-accent)',
            }}
          />
        ))}
      </div>
      <p style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-body)', fontSize: 15 }}>
        {message}
      </p>
    </div>
  );
}
