import { Router } from 'express';
import { getAuth } from 'firebase-admin/auth';
import { upsertUser, getUser } from '../services/firestore.js';

const router = Router();

router.post('/register', async (req, res, next) => {
  try {
    const { email, password, displayName } = req.body;
    if (!email || !password || !displayName) {
      return res.status(400).json({ error: 'email, password, and displayName are required' });
    }
    const user = await getAuth().createUser({ email, password, displayName });
    await upsertUser(user.uid, { email, displayName, createdAt: new Date(), profileId: null });
    const token = await getAuth().createCustomToken(user.uid);
    res.json({ success: true, uid: user.uid, token });
  } catch (err) {
    next(err);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const { idToken } = req.body;
    if (!idToken) return res.status(400).json({ error: 'idToken is required' });
    const decoded = await getAuth().verifyIdToken(idToken);
    const user = await getUser(decoded.uid);
    await upsertUser(decoded.uid, {});
    res.json({
      success: true,
      uid: decoded.uid,
      displayName: decoded.name || '',
      profileId: user?.profileId || null,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
