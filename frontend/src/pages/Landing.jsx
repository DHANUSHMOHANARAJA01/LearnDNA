import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageWrapper from '../components/layout/PageWrapper.jsx';
import Button from '../components/ui/Button.jsx';

function HelixIcon() {
  return (
    <svg width="120" height="160" viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="animate-helix">
      <path d="M60 10 C90 30, 90 50, 60 70 C30 90, 30 110, 60 130 C90 150, 90 170, 60 190" stroke="#5C6FFF" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <path d="M60 10 C30 30, 30 50, 60 70 C90 90, 90 110, 60 130 C30 150, 30 170, 60 190" stroke="#00D4AA" strokeWidth="3" fill="none" strokeLinecap="round"/>
      {[30, 70, 110].map((y, i) => (
        <line key={i} x1="40" y1={y} x2="80" y2={y} stroke="#A89FFF" strokeWidth="1.5" strokeOpacity="0.5"/>
      ))}
    </svg>
  );
}

const steps = [
  { number: '01', title: 'Answer 5 Questions', desc: 'Behavioral signals — not a quiz. We decode how your mind works.' },
  { number: '02', title: 'Get Your Learning DNA', desc: 'A structured cognitive profile: modality, attention, retention, energy, motivation.' },
  { number: '03', title: 'Generate Any Blueprint', desc: 'Enter any topic. Receive a personalized roadmap built for your exact profile.' },
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <PageWrapper>
      {/* Hero */}
      <section style={{
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        gap: 64,
        padding: '60px 0',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ flex: 1, maxWidth: 580 }}
        >
          <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: 20 }}>
            AI-Powered Learning Intelligence
          </p>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(36px, 6vw, 68px)',
            fontWeight: 800,
            lineHeight: 1.1,
            color: 'var(--color-text-primary)',
            marginBottom: 24,
          }}>
            Learn the way your brain{' '}
            <span style={{
              background: 'linear-gradient(135deg, #5C6FFF, #00D4AA)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              actually works.
            </span>
          </h1>
          <p style={{ fontSize: 18, color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: 36, maxWidth: 480 }}>
            Most people fail at learning because they're using someone else's system. LearnDNA decodes your cognitive profile and builds a blueprint that fits you — not the average student.
          </p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <Button size="lg" onClick={() => navigate('/onboarding')}>
              Decode Your Learning DNA →
            </Button>
            <Button variant="secondary" size="lg" onClick={() => navigate('/login')}>
              Sign In
            </Button>
          </div>
          <p style={{ marginTop: 16, fontSize: 13, color: 'var(--color-text-muted)' }}>
            No account required to start
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ display: 'flex', justifyContent: 'center', flexShrink: 0 }}
        >
          <HelixIcon />
        </motion.div>
      </section>

      {/* How it works */}
      <section style={{ padding: '80px 0' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: 12 }}>
            The Process
          </p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 4vw, 40px)', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 48 }}>
            Two steps. One personalized path.
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                padding: 32,
              }}
            >
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--color-accent)', marginBottom: 16 }}>{step.number}</p>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 10 }}>{step.title}</h3>
              <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: '80px 0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: 24,
      }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 4vw, 40px)', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 16 }}>
            Ready to learn your way?
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 16, marginBottom: 32 }}>
            5 questions. 60 seconds. A learning blueprint built for your brain.
          </p>
          <Button size="lg" onClick={() => navigate('/onboarding')}>
            Start For Free
          </Button>
        </motion.div>
      </section>
    </PageWrapper>
  );
}
