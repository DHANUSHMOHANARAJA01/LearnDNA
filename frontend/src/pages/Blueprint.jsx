import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageWrapper from '../components/layout/PageWrapper.jsx';
import Button from '../components/ui/Button.jsx';
import LoadingPulse from '../components/ui/LoadingPulse.jsx';
import { useSessionContext } from '../context/SessionContext.jsx';
import { useBlueprint } from '../hooks/useBlueprint.js';

const EXAMPLES = ['Machine Learning', 'Spanish', 'Guitar', 'Public Speaking', 'Data Structures', 'Drawing'];

export default function Blueprint() {
  const navigate = useNavigate();
  const { profile, profileId, loadStoredProfile } = useSessionContext();
  const { generate, loading, error } = useBlueprint();
  const [topic, setTopic] = useState('');

  useEffect(() => {
    if (!profile) loadStoredProfile();
  }, []);

  async function handleGenerate() {
    if (!topic.trim() || !profileId) return;
    try {
      const data = await generate(topic.trim(), profileId);
      if (data.blueprintId && data.blueprintId !== 'ephemeral') {
        navigate(`/roadmap/${data.blueprintId}`);
      } else {
        // Store ephemeral blueprint in session
        sessionStorage.setItem('ldna_blueprint', JSON.stringify(data.blueprint));
        navigate('/roadmap/preview');
      }
    } catch {
      // error shown via hook
    }
  }

  if (!profile && !profileId) {
    return (
      <PageWrapper>
        <div style={{ textAlign: 'center', padding: '80px 0' }}>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: 24 }}>Complete your cognitive profile first.</p>
          <Button onClick={() => navigate('/onboarding')}>Take the Quiz</Button>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      {loading ? (
        <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <LoadingPulse message="Building your personalized path..." />
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ maxWidth: 600, margin: '60px auto' }}
        >
          <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: 12 }}>
            Step 2
          </p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 5vw, 40px)', fontWeight: 800, color: 'var(--color-text-primary)', marginBottom: 8 }}>
            What do you want to learn?
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 15, marginBottom: 36 }}>
            Your cognitive DNA is ready. Now give us a topic and we'll build your exact blueprint.
          </p>

          <div style={{ marginBottom: 24 }}>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
              placeholder="e.g. Machine Learning, Spanish, Guitar..."
              style={{
                width: '100%',
                padding: '16px 20px',
                background: 'var(--color-surface)',
                border: '1.5px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--color-text-primary)',
                fontSize: 16,
                outline: 'none',
                transition: 'border-color var(--transition-base)',
              }}
              onFocus={(e) => { e.target.style.borderColor = 'var(--color-accent)'; }}
              onBlur={(e) => { e.target.style.borderColor = 'var(--color-border)'; }}
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}>
            {EXAMPLES.map((ex) => (
              <button
                key={ex}
                onClick={() => setTopic(ex)}
                style={{
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--color-border)',
                  background: topic === ex ? 'rgba(92, 111, 255, 0.15)' : 'var(--color-surface)',
                  color: topic === ex ? 'var(--color-accent)' : 'var(--color-text-muted)',
                  fontSize: 13,
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)',
                }}
              >
                {ex}
              </button>
            ))}
          </div>

          {error && (
            <p style={{ marginBottom: 16, color: 'var(--color-error)', fontSize: 14 }}>{error}</p>
          )}

          <Button fullWidth size="lg" disabled={!topic.trim()} onClick={handleGenerate}>
            Generate My Blueprint
          </Button>
        </motion.div>
      )}
    </PageWrapper>
  );
}
