import { addDoc, collection, doc, limit, onSnapshot, orderBy, query, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';

/**
 * Every function here is fire-and-forget: it never throws and never has to be awaited,
 * so network latency or a Firestore error can never block typing, dwell timers or the adaptive UI.
 */

// Internal event type -> Firestore eventType
export const FRICTION_EVENT = {
  error: 'input_error',
  dwell: 'dwell_exceeded',
  'auto-contrast': 'high_contrast_on',
};

const warn = (what) => (err) => console.warn(`[firestore] ${what} failed (app keeps working):`, err?.code || err);

/** users/{uid}: profile + preferences. The password is NEVER sent to Firestore. */
export function saveUserProfile(profile) {
  if (!db) return;
  try {
    setDoc(doc(db, 'users', profile.uid), {
      uid: profile.uid,
      name: profile.name,
      age: profile.age,
      gender: profile.gender,
      theme: profile.theme, // value of data-theme: 'blue' | 'purple'
      lang: profile.lang, // 'ar' | 'en'
      createdAt: serverTimestamp(),
    }).catch(warn('saveUserProfile'));
  } catch (err) {
    warn('saveUserProfile')(err);
  }
}

export function updateUserLang(uid, lang) {
  if (!db || !uid) return;
  try {
    updateDoc(doc(db, 'users', uid), { lang }).catch(warn('updateUserLang'));
  } catch (err) {
    warn('updateUserLang')(err);
  }
}

// Guards against the same event being written twice (React StrictMode double effects, double handlers).
let lastKey = '';
let lastAt = 0;

/** friction_logs/{auto-id}: one document per input_error / dwell_exceeded / high_contrast_on. */
export function writeFrictionEvent(evt) {
  if (!db) return;
  const key = `${evt.sessionId}|${evt.eventType}|${evt.form}|${evt.field}|${evt.detail}`;
  const now = Date.now();
  if (key === lastKey && now - lastAt < 400) return;
  lastKey = key;
  lastAt = now;
  try {
    addDoc(collection(db, 'friction_logs'), { ...evt, createdAt: serverTimestamp() }).catch(warn('writeFrictionEvent'));
  } catch (err) {
    warn('writeFrictionEvent')(err);
  }
}

/**
 * Live feed of the latest 40 friction events (newest first).
 * onSnapshot also fires immediately for our own pending writes (latency compensation),
 * so the panel updates instantly, before the server confirms.
 */
export function subscribeFrictionLogs(onData, onError) {
  if (!db) return () => {};
  try {
    const q = query(collection(db, 'friction_logs'), orderBy('createdAt', 'desc'), limit(40));
    return onSnapshot(
      q,
      (snap) => {
        onData(
          snap.docs.map((d) => {
            const x = d.data({ serverTimestamps: 'estimate' });
            return {
              id: d.id,
              type: x.eventType,
              form: x.form,
              field: x.field,
              detail: x.detail,
              errorsSoFar: x.errorsSoFar,
              session: x.sessionId,
              pending: d.metadata.hasPendingWrites,
              time: x.createdAt?.toDate ? x.createdAt.toDate().toLocaleTimeString('en-GB') : '',
            };
          })
        );
      },
      (err) => {
        warn('subscribeFrictionLogs')(err);
        onError && onError(err);
      }
    );
  } catch (err) {
    warn('subscribeFrictionLogs')(err);
    onError && onError(err);
    return () => {};
  }
}
