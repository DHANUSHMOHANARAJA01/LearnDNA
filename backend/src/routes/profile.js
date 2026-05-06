import { Router } from 'express';
import { requireAuth, optionalAuth } from '../middleware/auth.js';
import { optionalSession } from '../middleware/session.js';
import { validateAnswers } from '../utils/validators.js';
import { analyzeCognitiveProfile } from '../services/gemini.js';
import {
  saveProfile,
  getProfileByUser,
  updateSessionProfile,
} from '../services/firestore.js';

const router = Router();

router.post('/analyze', optionalAuth, optionalSession, async (req, res, next) => {
  try {
    const { answers } = req.body;
    if (!validateAnswers(answers)) {
      return res.status(400).json({ error: 'Invalid answers format' });
    }

    const profile = await analyzeCognitiveProfile(answers);

    let profileId;
    if (req.userId) {
      profileId = await saveProfile(req.userId, profile, answers);
    } else if (req.sessionId) {
      profileId = await updateSessionProfile(req.sessionId, profile);
    } else {
      // return ephemeral profile without persisting
      profileId = 'ephemeral';
    }

    res.json({ success: true, profileId, profile });
  } catch (err) {
    next(err);
  }
});

router.get('/', requireAuth, async (req, res, next) => {
  try {
    const profile = await getProfileByUser(req.userId);
    if (!profile) return res.status(404).json({ error: 'No profile found' });
    res.json({ success: true, profile });
  } catch (err) {
    next(err);
  }
});

export default router;
