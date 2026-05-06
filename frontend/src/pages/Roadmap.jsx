import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import RoadmapD3 from '../components/roadmap/RoadmapD3.jsx';
import PhaseSidebar from '../components/roadmap/PhaseSidebar.jsx';
import BlueprintMeta from '../components/roadmap/BlueprintMeta.jsx';
import LoadingPulse from '../components/ui/LoadingPulse.jsx';
import { getBlueprintById, updateProgress } from '../api/index.js';
import { useAuth } from '../hooks/useAuth.js';

export default function Roadmap() {
  const { blueprintId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [blueprint, setBlueprint] = useState(null);
  const [selectedPhase, setSelectedPhase] = useState(null);
  const [progressMap, setProgressMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [showMeta, setShowMeta] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        if (blueprintId === 'preview') {
          const stored = sessionStorage.getItem('ldna_blueprint');
          if (stored) setBlueprint(JSON.parse(stored));
        } else {
          const res = await getBlueprintById(blueprintId);
          setBlueprint(res.data.blueprint);
        }
      } catch {
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [blueprintId]);

  const handleMilestoneToggle = useCallback(async (phaseNumber, milestoneIndex) => {
    const key = `${phaseNumber}_${milestoneIndex}`;
    const newVal = !progressMap[key];
    setProgressMap((prev) => ({ ...prev, [key]: newVal }));
    if (user && blueprintId !== 'preview') {
      try {
        await updateProgress(blueprintId, { phase_number: phaseNumber, milestone_index: milestoneIndex, completed: newVal });
      } catch {
        // revert on error
        setProgressMap((prev) => ({ ...prev, [key]: !newVal }));
      }
    }
  }, [progressMap, user, blueprintId]);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-bg)' }}>
        <LoadingPulse message="Loading your roadmap..." />
      </div>
    );
  }

  if (!blueprint) return null;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{
        padding: '16px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid var(--color-border)',
        background: 'rgba(10,10,15,0.9)',
        backdropFilter: 'blur(10px)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}>
        <div>
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--color-text-primary)' }}
          >
            {blueprint.topic}
          </motion.h1>
          <p style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 2 }}>{blueprint.total_duration_weeks} week journey</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            onClick={() => setShowMeta((s) => !s)}
            style={{
              padding: '8px 14px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--color-border)',
              background: 'transparent',
              color: 'var(--color-text-secondary)',
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {showMeta ? 'Hide Notes' : 'View Notes'}
          </button>
          <button
            onClick={() => navigate(-1)}
            style={{
              padding: '8px 14px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--color-border)',
              background: 'transparent',
              color: 'var(--color-text-secondary)',
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            ← Back
          </button>
        </div>
      </div>

      {/* Meta panel */}
      {showMeta && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          style={{
            borderBottom: '1px solid var(--color-border)',
            padding: '20px 32px',
            background: 'var(--color-surface)',
          }}
        >
          <BlueprintMeta blueprint={blueprint} />
        </motion.div>
      )}

      {/* Main */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* D3 Canvas */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <RoadmapD3
            phases={blueprint.phases}
            progressMap={progressMap}
            onPhaseSelect={setSelectedPhase}
            onMilestoneToggle={handleMilestoneToggle}
          />
        </div>

        {/* Sidebar */}
        <div style={{
          width: 320,
          borderLeft: '1px solid var(--color-border)',
          background: 'var(--color-surface)',
          flexShrink: 0,
          overflowY: 'auto',
        }}>
          <PhaseSidebar
            phase={selectedPhase}
            progressMap={progressMap}
            onMilestoneToggle={handleMilestoneToggle}
          />
        </div>
      </div>
    </div>
  );
}
