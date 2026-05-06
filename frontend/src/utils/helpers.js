export function formatDuration(weeks) {
  if (weeks === 1) return '1 week';
  return `${weeks} weeks`;
}

export function getProgressPercent(phases, progressMap) {
  if (!phases?.length) return 0;
  const total = phases.reduce((sum, p) => sum + (p.milestones?.length || 0), 0);
  if (total === 0) return 0;
  const done = Object.values(progressMap).filter(Boolean).length;
  return Math.round((done / total) * 100);
}

export function formatDate(isoString) {
  if (!isoString) return '';
  return new Date(isoString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export const TRAIT_LABELS = {
  dominant_modality: {
    visual: 'Visual Learner',
    auditory: 'Auditory Learner',
    reading: 'Reading/Writing',
    kinesthetic: 'Hands-On Learner',
  },
  attention_pattern: {
    deep_focus: 'Deep Focus',
    frequent_breaks: 'Frequent Breaks',
    pomodoro: 'Pomodoro Style',
    flow_state: 'Flow State',
  },
  retention_style: {
    spaced_repetition: 'Spaced Repetition',
    active_recall: 'Active Recall',
    teaching_others: 'Teaching Others',
    mind_mapping: 'Mind Mapping',
  },
  fatigue_signature: {
    morning_peak: 'Morning Peak',
    evening_peak: 'Evening Peak',
    consistent: 'Consistent Energy',
    variable: 'Variable Energy',
  },
  motivation_trigger: {
    progress_milestones: 'Progress Milestones',
    mastery: 'Mastery Drive',
    deadlines: 'Deadline Driven',
    curiosity: 'Curiosity Led',
  },
};

export const TRAIT_ICONS = {
  dominant_modality: '👁',
  attention_pattern: '⏱',
  retention_style: '🧠',
  fatigue_signature: '⚡',
  motivation_trigger: '🎯',
};
