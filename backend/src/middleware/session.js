import { getFirestore } from 'firebase-admin/firestore';

export async function optionalSession(req, res, next) {
  if (req.userId) return next();

  const sessionId = req.headers['x-session-id'];
  if (!sessionId) return next();

  try {
    const db = getFirestore();
    const doc = await db.collection('sessions').doc(sessionId).get();
    if (doc.exists) {
      const data = doc.data();
      if (data.expiresAt.toDate() > new Date()) {
        req.sessionId = sessionId;
        req.sessionData = data;
      }
    }
  } catch {
    // proceed without session
  }
  next();
}
