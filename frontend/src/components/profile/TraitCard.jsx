import { motion } from 'framer-motion';
import { TRAIT_LABELS, TRAIT_ICONS } from '../../utils/helpers.js';

export default function TraitCard({ traitKey, value, index }) {
  const label = TRAIT_LABELS[traitKey]?.[value] || value;
  const icon = TRAIT_ICONS[traitKey] || '•';
  const titles = {
    dominant_modality: 'Learning Modality',
    attention_pattern: 'Attention Pattern',
    retention_style: 'Retention Style',
    fatigue_signature: 'Energy Signature',
    motivation_trigger: 'Motivation Trigger',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
        {titles[traitKey]}
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: 22 }}>{icon}</span>
        <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--color-text-primary)' }}>{label}</span>
      </div>
    </motion.div>
  );
}
