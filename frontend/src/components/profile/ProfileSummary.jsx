import TraitCard from './TraitCard.jsx';
import Badge from '../ui/Badge.jsx';

const TRAIT_KEYS = ['dominant_modality', 'attention_pattern', 'retention_style', 'fatigue_signature', 'motivation_trigger'];

export default function ProfileSummary({ profile }) {
  if (!profile) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: 16,
      }}>
        {TRAIT_KEYS.map((key, i) => (
          <TraitCard key={key} traitKey={key} value={profile[key]} index={i} />
        ))}
      </div>

      {profile.profile_summary && (
        <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7, fontSize: 15 }}>
          {profile.profile_summary}
        </p>
      )}

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Badge variant="accent">⏱ {profile.recommended_session_length} min sessions</Badge>
        <Badge variant="accent">📅 {profile.recommended_daily_sessions}x per day</Badge>
      </div>
    </div>
  );
}
