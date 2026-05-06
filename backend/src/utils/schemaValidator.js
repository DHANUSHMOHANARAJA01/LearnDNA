const VALID_MODALITIES = ['visual', 'auditory', 'reading', 'kinesthetic'];
const VALID_ATTENTION = ['deep_focus', 'frequent_breaks', 'pomodoro', 'flow_state'];
const VALID_RETENTION = ['spaced_repetition', 'active_recall', 'teaching_others', 'mind_mapping'];
const VALID_FATIGUE = ['morning_peak', 'evening_peak', 'consistent', 'variable'];
const VALID_MOTIVATION = ['progress_milestones', 'mastery', 'deadlines', 'curiosity'];
const VALID_RESOURCE_FORMATS = ['video', 'text', 'audio', 'project', 'flashcards', 'mixed'];

export function validateCognitiveProfile(profile) {
  if (!profile || typeof profile !== 'object') return false;
  if (!VALID_MODALITIES.includes(profile.dominant_modality)) return false;
  if (!VALID_ATTENTION.includes(profile.attention_pattern)) return false;
  if (!VALID_RETENTION.includes(profile.retention_style)) return false;
  if (!VALID_FATIGUE.includes(profile.fatigue_signature)) return false;
  if (!VALID_MOTIVATION.includes(profile.motivation_trigger)) return false;
  if (typeof profile.profile_summary !== 'string') return false;
  if (typeof profile.recommended_session_length !== 'number') return false;
  if (typeof profile.recommended_daily_sessions !== 'number') return false;
  return true;
}

export function validateBlueprint(blueprint) {
  if (!blueprint || typeof blueprint !== 'object') return false;
  if (typeof blueprint.topic !== 'string') return false;
  if (typeof blueprint.total_duration_weeks !== 'number') return false;
  if (!Array.isArray(blueprint.phases) || blueprint.phases.length === 0) return false;
  for (const phase of blueprint.phases) {
    if (typeof phase.phase_number !== 'number') return false;
    if (typeof phase.phase_name !== 'string') return false;
    if (typeof phase.duration_weeks !== 'number') return false;
    if (typeof phase.goal !== 'string') return false;
    if (!phase.daily_structure || typeof phase.daily_structure !== 'object') return false;
    if (!VALID_RESOURCE_FORMATS.includes(phase.daily_structure.resource_format)) return false;
    if (!Array.isArray(phase.milestones)) return false;
  }
  if (typeof blueprint.personalization_notes !== 'string') return false;
  if (typeof blueprint.daily_habit !== 'string') return false;
  if (typeof blueprint.week_one_action !== 'string') return false;
  return true;
}
