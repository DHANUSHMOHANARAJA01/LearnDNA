export function validateAnswers(answers) {
  if (!Array.isArray(answers) || answers.length !== 5) return false;
  const ids = new Set(['q1', 'q2', 'q3', 'q4', 'q5']);
  for (const a of answers) {
    if (!a.question_id || !ids.has(a.question_id)) return false;
    if (typeof a.answer !== 'string' || a.answer.trim().length === 0) return false;
  }
  return true;
}

export function validateBlueprintRequest(body) {
  if (typeof body.topic !== 'string' || body.topic.trim().length === 0) return false;
  if (typeof body.profileId !== 'string' || body.profileId.trim().length === 0) return false;
  return true;
}
