import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageWrapper from '../components/layout/PageWrapper.jsx';
import BlueprintCard from '../components/dashboard/BlueprintCard.jsx';
import EmptyState from '../components/dashboard/EmptyState.jsx';
import Button from '../components/ui/Button.jsx';
import LoadingPulse from '../components/ui/LoadingPulse.jsx';
import { getBlueprints, deleteBlueprint } from '../api/index.js';
import { useToast } from '../components/ui/Toast.jsx';

export default function Dashboard() {
  const navigate = useNavigate();
  const { showToast, ToastContainer } = useToast();
  const [blueprints, setBlueprints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBlueprints()
      .then((res) => setBlueprints(res.data.blueprints))
      .catch(() => showToast('Failed to load blueprints', 'error'))
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(id) {
    try {
      await deleteBlueprint(id);
      setBlueprints((prev) => prev.filter((b) => b.blueprintId !== id));
      showToast('Blueprint deleted', 'success');
    } catch {
      showToast('Failed to delete blueprint', 'error');
    }
  }

  return (
    <PageWrapper>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, color: 'var(--color-text-primary)', marginBottom: 6 }}>
              Your Blueprints
            </h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>
              {blueprints.length} blueprint{blueprints.length !== 1 ? 's' : ''} generated
            </p>
          </div>
          <Button onClick={() => navigate('/blueprint')}>+ New Blueprint</Button>
        </div>

        {loading ? (
          <LoadingPulse message="Loading your blueprints..." />
        ) : blueprints.length === 0 ? (
          <EmptyState />
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 20,
          }}>
            {blueprints.map((bp, i) => (
              <BlueprintCard key={bp.blueprintId} blueprint={bp} onDelete={handleDelete} index={i} />
            ))}
          </div>
        )}
      </motion.div>
      <ToastContainer />
    </PageWrapper>
  );
}
