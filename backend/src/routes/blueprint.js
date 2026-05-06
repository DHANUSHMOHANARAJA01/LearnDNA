import { Router } from 'express';
import { requireAuth, optionalAuth } from '../middleware/auth.js';
import { optionalSession } from '../middleware/session.js';
import { validateBlueprintRequest } from '../utils/validators.js';
import { generateBlueprint } from '../services/gemini.js';
import {
  getProfile,
  getSessionProfile,
  saveBlueprint,
  getUserBlueprints,
  getBlueprint,
  deleteBlueprint,
  updateProgress,
} from '../services/firestore.js';

const router = Router();

router.post('/generate', optionalAuth, optionalSession, async (req, res, next) => {
  try {
    if (!validateBlueprintRequest(req.body)) {
      return res.status(400).json({ error: 'topic and profileId are required' });
    }

    const { topic, profileId } = req.body;

    let profile;
    if (req.userId) {
      profile = await getProfile(profileId);
    } else if (req.sessionId) {
      profile = await getSessionProfile(req.sessionId);
    }

    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    const blueprint = await generateBlueprint(profile, topic.trim());

    let blueprintId = 'ephemeral';
    if (req.userId) {
      blueprintId = await saveBlueprint(req.userId, profileId, blueprint);
    }

    res.json({ success: true, blueprintId, blueprint });
  } catch (err) {
    next(err);
  }
});

router.get('/', requireAuth, async (req, res, next) => {
  try {
    const blueprints = await getUserBlueprints(req.userId);
    res.json({ success: true, blueprints });
  } catch (err) {
    next(err);
  }
});

router.get('/:blueprintId', requireAuth, async (req, res, next) => {
  try {
    const blueprint = await getBlueprint(req.params.blueprintId);
    if (!blueprint) return res.status(404).json({ error: 'Blueprint not found' });
    if (blueprint.userId !== req.userId) return res.status(403).json({ error: 'Forbidden' });
    res.json({ success: true, blueprint });
  } catch (err) {
    next(err);
  }
});

router.delete('/:blueprintId', requireAuth, async (req, res, next) => {
  try {
    const blueprint = await getBlueprint(req.params.blueprintId);
    if (!blueprint) return res.status(404).json({ error: 'Blueprint not found' });
    if (blueprint.userId !== req.userId) return res.status(403).json({ error: 'Forbidden' });
    await deleteBlueprint(req.params.blueprintId);
    res.json({ success: true, message: 'Blueprint deleted' });
  } catch (err) {
    next(err);
  }
});

router.put('/:blueprintId/progress', requireAuth, async (req, res, next) => {
  try {
    const { phase_number, milestone_index, completed } = req.body;
    if (
      typeof phase_number !== 'number' ||
      typeof milestone_index !== 'number' ||
      typeof completed !== 'boolean'
    ) {
      return res.status(400).json({ error: 'phase_number, milestone_index, and completed are required' });
    }
    const blueprint = await getBlueprint(req.params.blueprintId);
    if (!blueprint) return res.status(404).json({ error: 'Blueprint not found' });
    if (blueprint.userId !== req.userId) return res.status(403).json({ error: 'Forbidden' });
    await updateProgress(req.params.blueprintId, phase_number, milestone_index, completed);
    res.json({ success: true, message: 'Progress updated' });
  } catch (err) {
    next(err);
  }
});

export default router;
