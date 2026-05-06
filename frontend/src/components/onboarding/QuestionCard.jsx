import { motion } from 'framer-motion';

export default function QuestionCard({ question, questionNumber, total }) {
  return (
    <motion.div
      key={questionNumber}
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.3 }}
    >
      <p style={{ color: 'var(--color-text-muted)', fontSize: 13, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>
        Question {questionNumber} of {total}
      </p>
      <h2 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(22px, 4vw, 32px)',
        fontWeight: 700,
        color: 'var(--color-text-primary)',
        lineHeight: 1.3,
        marginBottom: 32,
      }}>
        {question.text}
      </h2>
    </motion.div>
  );
}
