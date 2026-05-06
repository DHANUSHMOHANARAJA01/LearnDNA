import { motion, AnimatePresence } from 'framer-motion';
import Badge from '../ui/Badge.jsx';
import MilestoneItem from './MilestoneItem.jsx';

export default function PhaseSidebar({ phase, progressMap, onMilestoneToggle }) {
  return (
    <AnimatePresence mode="wait">
      {phase ? (
        <motion.div
          key={phase.phase_number}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.25 }}
          style={{
            height: '100%',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            padding: '24px 20px',
          }}
        >
          <div>
            <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>
              Phase {phase.phase_number}
            </p>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 6 }}>
              {phase.phase_name}
            </h3>
            <p style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>{phase.duration_weeks} week{phase.duration_weeks !== 1 ? 's' : ''}</p>
          </div>

          {phase.goal && (
            <div>
              <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>Goal</p>
              <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>{phase.goal}</p>
            </div>
          )}

          {phase.daily_structure && (
            <div>
              <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>Daily Structure</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                <Badge variant="default">{phase.daily_structure.session_length_minutes} min</Badge>
                <Badge variant="default">{phase.daily_structure.sessions_per_day}x/day</Badge>
                <Badge variant="accent">{phase.daily_structure.resource_format}</Badge>
              </div>
              {phase.daily_structure.technique && (
                <p style={{ marginTop: 8, fontSize: 13, color: 'var(--color-text-secondary)' }}>{phase.daily_structure.technique}</p>
              )}
            </div>
          )}

          {phase.milestones?.length > 0 && (
            <div>
              <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
                Milestones
              </p>
              <div>
                {phase.milestones.map((m, i) => (
                  <MilestoneItem
                    key={i}
                    text={m}
                    completed={progressMap[`${phase.phase_number}_${i}`] || false}
                    onToggle={() => onMilestoneToggle(phase.phase_number, i)}
                  />
                ))}
              </div>
            </div>
          )}

          {phase.techniques?.length > 0 && (
            <div>
              <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
                Techniques
              </p>
              <ul style={{ paddingLeft: 16, display: 'flex', flexDirection: 'column', gap: 4 }}>
                {phase.techniques.map((t, i) => (
                  <li key={i} style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>{t}</li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      ) : (
        <motion.div
          key="empty"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            padding: 32,
            textAlign: 'center',
          }}
        >
          <span style={{ fontSize: 32 }}>👆</span>
          <p style={{ fontSize: 14, color: 'var(--color-text-muted)' }}>Click a phase node to explore details</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
