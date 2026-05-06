import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const variantStyles = {
  success: { background: 'rgba(0, 212, 170, 0.15)', border: '1px solid rgba(0, 212, 170, 0.4)', color: 'var(--color-success)' },
  error: { background: 'rgba(255, 69, 102, 0.15)', border: '1px solid rgba(255, 69, 102, 0.4)', color: 'var(--color-error)' },
  info: { background: 'rgba(92, 111, 255, 0.15)', border: '1px solid rgba(92, 111, 255, 0.4)', color: 'var(--color-accent)' },
};

export default function Toast({ message, variant = 'info', duration = 3500, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [duration, onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 40, scale: 0.9 }}
      style={{
        position: 'fixed',
        bottom: 32,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 9999,
        padding: '12px 20px',
        borderRadius: 'var(--radius-md)',
        fontFamily: 'var(--font-body)',
        fontWeight: 500,
        fontSize: 14,
        backdropFilter: 'blur(8px)',
        cursor: 'pointer',
        ...variantStyles[variant],
      }}
      onClick={onClose}
    >
      {message}
    </motion.div>
  );
}

export function useToast() {
  const [toast, setToast] = useState(null);

  function showToast(message, variant = 'info') {
    setToast({ message, variant, key: Date.now() });
  }

  const ToastContainer = () => (
    <AnimatePresence>
      {toast && (
        <Toast
          key={toast.key}
          message={toast.message}
          variant={toast.variant}
          onClose={() => setToast(null)}
        />
      )}
    </AnimatePresence>
  );

  return { showToast, ToastContainer };
}
