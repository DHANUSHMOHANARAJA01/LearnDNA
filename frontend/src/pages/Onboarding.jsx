import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { QUESTIONS } from '../utils/questions.js';
import QuestionCard from '../components/onboarding/QuestionCard.jsx';
import OptionCard from '../components/onboarding/OptionCard.jsx';
import ProgressDots from '../components/onboarding/ProgressDots.jsx';
import Button from '../components/ui/Button.jsx';
import { analyzeProfile } from '../api/index.js';
import { useSessionContext } from '../context/SessionContext.jsx';

export default function Onboarding() {
  const navigate = useNavigate();
  const { saveProfile } = useSessionContext();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const question = QUESTIONS[step];
  const selected = answers[question.id];
  const isLast = step === QUESTIONS.length - 1;

  function selectOption(value) {
    setAnswers((prev) => ({ ...prev, [question.id]: value }));
  }

  function goBack() {
    if (step > 0) setStep((s) => s - 1);
  }

  async function next() {
    if (!selected) return;
    if (!isLast) {
      setStep((s) => s + 1);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const payload = QUESTIONS.map((q) => ({ question_id: q.id, answer: answers[q.id] }));
      const res = await analyzeProfile(payload);
      const { profileId, profile } = res.data;
      saveProfile(profileId, profile);
      navigate('/profile');
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--color-bg)',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Top bar */}
      <div style={{
        padding: '20px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid var(--color-border)',
      }}>
        <span style={{ fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: 16 }}>
          Learn<span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--color-accent)' }}>DNA</span>
        </span>
        <ProgressDots current={step + 1} total={QUESTIONS.length} />
      </div>

      {/* Progress bar */}
      <div style={{ height: 3, background: 'var(--color-surface-2)' }}>
        <motion.div
          animate={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
          transition={{ duration: 0.4 }}
          style={{ height: '100%', background: 'linear-gradient(90deg, var(--color-accent), var(--color-success))' }}
        />
      </div>

      {/* Content */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        maxWidth: 640,
        margin: '0 auto',
        width: '100%',
        padding: '40px 24px',
      }}>
        <AnimatePresence mode="wait">
          <QuestionCard
            key={step}
            question={question}
            questionNumber={step + 1}
            total={QUESTIONS.length}
          />
        </AnimatePresence>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {question.options.map((opt) => (
            <OptionCard
              key={opt.value}
              option={opt}
              selected={selected === opt.value}
              onSelect={selectOption}
            />
          ))}
        </div>

        {error && (
          <p style={{ marginTop: 16, color: 'var(--color-error)', fontSize: 14 }}>{error}</p>
        )}

        <div style={{ display: 'flex', gap: 12, marginTop: 32 }}>
          {step > 0 && (
            <Button variant="ghost" onClick={goBack}>← Back</Button>
          )}
          <Button
            fullWidth
            disabled={!selected}
            loading={loading}
            onClick={next}
          >
            {isLast ? 'Reveal My Learning DNA' : 'Next →'}
          </Button>
        </div>
      </div>
    </div>
  );
}
