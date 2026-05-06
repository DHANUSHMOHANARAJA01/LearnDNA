import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { v4 as uuidv4 } from 'uuid';

function db() {
  return getFirestore();
}

// Users
export async function upsertUser(uid, data) {
  await db().collection('users').doc(uid).set(
    { ...data, lastActive: FieldValue.serverTimestamp() },
    { merge: true }
  );
}

export async function getUser(uid) {
  const doc = await db().collection('users').doc(uid).get();
  return doc.exists ? { uid, ...doc.data() } : null;
}

// Cognitive Profiles
export async function saveProfile(userId, profileData, rawAnswers) {
  const profileId = uuidv4();
  await db().collection('cognitive_profiles').doc(profileId).set({
    userId,
    ...profileData,
    raw_answers: rawAnswers,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });
  await db().collection('users').doc(userId).update({
    profileId,
    lastActive: FieldValue.serverTimestamp(),
  });
  return profileId;
}

export async function getProfile(profileId) {
  const doc = await db().collection('cognitive_profiles').doc(profileId).get();
  return doc.exists ? { profileId, ...doc.data() } : null;
}

export async function getProfileByUser(userId) {
  const snap = await db().collection('cognitive_profiles')
    .where('userId', '==', userId)
    .orderBy('createdAt', 'desc')
    .limit(1)
    .get();
  if (snap.empty) return null;
  const doc = snap.docs[0];
  return { profileId: doc.id, ...doc.data() };
}

// Sessions (anonymous)
export async function createSession() {
  const sessionId = uuidv4();
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
  await db().collection('sessions').doc(sessionId).set({
    profile: null,
    blueprints: [],
    createdAt: FieldValue.serverTimestamp(),
    expiresAt,
  });
  return { sessionId, expiresAt };
}

export async function updateSessionProfile(sessionId, profile) {
  const profileId = uuidv4();
  await db().collection('sessions').doc(sessionId).update({ profile: { profileId, ...profile } });
  return profileId;
}

export async function getSessionProfile(sessionId) {
  const doc = await db().collection('sessions').doc(sessionId).get();
  return doc.exists ? doc.data().profile : null;
}

// Blueprints
export async function saveBlueprint(userId, profileId, blueprintData) {
  const blueprintId = uuidv4();
  await db().collection('blueprints').doc(blueprintId).set({
    userId,
    profileId,
    ...blueprintData,
    createdAt: FieldValue.serverTimestamp(),
  });
  return blueprintId;
}

export async function getUserBlueprints(userId) {
  const snap = await db().collection('blueprints')
    .where('userId', '==', userId)
    .orderBy('createdAt', 'desc')
    .get();
  return snap.docs.map(d => ({
    blueprintId: d.id,
    topic: d.data().topic,
    total_duration_weeks: d.data().total_duration_weeks,
    createdAt: d.data().createdAt?.toDate()?.toISOString(),
  }));
}

export async function getBlueprint(blueprintId) {
  const doc = await db().collection('blueprints').doc(blueprintId).get();
  return doc.exists ? { blueprintId, ...doc.data() } : null;
}

export async function deleteBlueprint(blueprintId) {
  await db().collection('blueprints').doc(blueprintId).delete();
}

export async function updateProgress(blueprintId, phase_number, milestone_index, completed) {
  const progressId = `${phase_number}_${milestone_index}`;
  await db()
    .collection('blueprints')
    .doc(blueprintId)
    .collection('progress')
    .doc(progressId)
    .set({
      phase_number,
      milestone_index,
      completed,
      completedAt: completed ? FieldValue.serverTimestamp() : null,
    }, { merge: true });
}
