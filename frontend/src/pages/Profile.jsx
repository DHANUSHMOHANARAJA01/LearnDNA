import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageWrapper from '../components/layout/PageWrapper.jsx';
import ProfileSummary from '../components/profile/ProfileSummary.jsx';
import Button from '../components/ui/Button.jsx';
import { useSessionContext } from '../context/SessionContext.jsx';
import { useAuth } from '../hooks/useAuth.js';

export default function Profile() {
  const navigate = useNavigate();
  const { profile, loadStoredProfile } = useSessionContext();
  const { user } = useAuth();

  useEffect(() => {
    if (!profile) loadStoredProfile();
  }, []);

  if (!profile) {
    return (
      <PageWrapper>
        <div style={{ textAlign: 'center', padding: '80px 0' }}>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: 24 }}>No profile found. Complete the quiz first.</p>
          <Button onClick={() => navigate('/onboarding')}>Take the Quiz</Button>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: 12 }}>
          Your Results
        </p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 5vw, 44px)', fontWeight: 800, color: 'var(--color-text-primary)', marginBottom: 8 }}>
          Your Learning DNA
        </h1>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: 15, marginBottom: 40 }}>
          We've decoded how your brain learns. Now let's build your blueprint.
        </p>

        <ProfileSummary profile={profile} />

        <div style={{ display: 'flex', gap: 12, marginTop: 40, flexWrap: 'wrap' }}>
          <Button size="lg" onClick={() => navigate('/blueprint')}>
            Generate My Blueprint →
          </Button>
          {!user && (
            <Button variant="secondary" size="lg" onClick={() => navigate('/register')}>
              Save My Profile
            </Button>
          )}
        </div>
      </motion.div>
    </PageWrapper>
  );
}
