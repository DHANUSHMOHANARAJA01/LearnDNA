import { GoogleGenerativeAI } from '@google/generative-ai';
import { validateCognitiveProfile, validateBlueprint } from '../utils/schemaValidator.js';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const PROFILE_SYSTEM = `You are a cognitive learning analyst. Analyze the user's answers to 5 behavioral questions and extract their cognitive learning profile. You must respond ONLY with a valid JSON object matching the exact schema provided. Do not include any explanation, preamble, or markdown. Return only raw JSON.`;

const BLUEPRINT_SYSTEM = `You are a personalized curriculum designer. You will receive a cognitive learning profile and a topic the user wants to learn. Generate a complete personalized learning blueprint tailored exactly to this person's cognitive DNA. You must respond ONLY with a valid JSON object matching the exact schema provided. Do not include any explanation, preamble, or markdown. Return only raw JSON.`;

const PROFILE_SCHEMA = `{
  "dominant_modality": "visual | auditory | reading | kinesthetic",
  "attention_pattern": "deep_focus | frequent_breaks | pomodoro | flow_state",
  "retention_style": "spaced_repetition | active_recall | teaching_others | mind_mapping",
  "fatigue_signature": "morning_peak | evening_peak | consistent | variable",
  "motivation_trigger": "progress_milestones | mastery | deadlines | curiosity",
  "profile_summary": "2-3 sentence plain English summary of this person's learning DNA",
  "recommended_session_length": <number in minutes>,
  "recommended_daily_sessions": <number>
}`;

const BLUEPRINT_SCHEMA = `{
  "topic": "string",
  "total_duration_weeks": <number>,
  "phases": [
    {
      "phase_number": <number>,
      "phase_name": "string",
      "duration_weeks": <number>,
      "goal": "string",
      "daily_structure": {
        "session_length_minutes": <number>,
        "sessions_per_day": <number>,
        "technique": "string",
        "resource_format": "video | text | audio | project | flashcards | mixed"
      },
      "milestones": ["string"],
      "techniques": ["string"],
      "resources_to_find": ["string"]
    }
  ],
  "personalization_notes": "string",
  "daily_habit": "string",
  "week_one_action": "string"
}`;

function parseJSON(text) {
  const cleaned = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '').trim();
  return JSON.parse(cleaned);
}

export async function analyzeCognitiveProfile(answers) {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });

  const answersText = answers.map(a => `${a.question_id}: ${a.answer}`).join('\n');
  const prompt = `${PROFILE_SYSTEM}\n\nSchema to follow exactly:\n${PROFILE_SCHEMA}\n\nUser answers:\n${answersText}`;

  let result;
  try {
    result = await model.generateContent(prompt);
  } catch (err) {
    const error = new Error('Gemini API unavailable');
    error.status = 503;
    throw error;
  }

  const text = result.response.text();
  let profile;
  try {
    profile = parseJSON(text);
  } catch {
    const error = new Error('Failed to parse AI response');
    error.status = 500;
    throw error;
  }

  if (!validateCognitiveProfile(profile)) {
    const error = new Error('Failed to parse AI response');
    error.status = 500;
    throw error;
  }

  return profile;
}

export async function generateBlueprint(profile, topic) {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });

  const prompt = `${BLUEPRINT_SYSTEM}\n\nSchema to follow exactly:\n${BLUEPRINT_SCHEMA}\n\nCognitive Profile:\n${JSON.stringify(profile, null, 2)}\n\nTopic to learn: ${topic}`;

  let result;
  try {
    result = await model.generateContent(prompt);
  } catch (err) {
    const error = new Error('Gemini API unavailable');
    error.status = 503;
    throw error;
  }

  const text = result.response.text();
  let blueprint;
  try {
    blueprint = parseJSON(text);
  } catch {
    const error = new Error('Failed to parse AI response');
    error.status = 500;
    throw error;
  }

  if (!validateBlueprint(blueprint)) {
    const error = new Error('Failed to parse AI response');
    error.status = 500;
    throw error;
  }

  return blueprint;
}
