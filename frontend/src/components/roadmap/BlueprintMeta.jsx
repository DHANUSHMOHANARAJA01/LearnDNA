import Badge from '../ui/Badge.jsx';

export default function BlueprintMeta({ blueprint }) {
  if (!blueprint) return null;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <Badge variant="accent">{blueprint.total_duration_weeks} week journey</Badge>
        <Badge variant="default">{blueprint.phases?.length} phases</Badge>
      </div>

      {blueprint.week_one_action && (
        <div style={{
          background: 'rgba(92, 111, 255, 0.08)',
          border: '1px solid rgba(92, 111, 255, 0.2)',
          borderRadius: 'var(--radius-md)',
          padding: '14px 18px',
        }}>
          <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>
            Start This Week
          </p>
          <p style={{ fontSize: 14, color: 'var(--color-text-primary)' }}>{blueprint.week_one_action}</p>
        </div>
      )}

      {blueprint.daily_habit && (
        <div style={{
          background: 'rgba(0, 212, 170, 0.06)',
          border: '1px solid rgba(0, 212, 170, 0.2)',
          borderRadius: 'var(--radius-md)',
          padding: '14px 18px',
        }}>
          <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-success)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>
            Daily Habit
          </p>
          <p style={{ fontSize: 14, color: 'var(--color-text-primary)' }}>{blueprint.daily_habit}</p>
        </div>
      )}
    </div>
  );
}
