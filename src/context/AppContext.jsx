import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { safeGet, safeSet } from '../utils/validation';
import { translate } from '../i18n/strings';
import { CAREERS, localize } from '../data/careers';
import { isFirebaseConfigured } from '../firebase';
import { FRICTION_EVENT, saveUserProfile, subscribeFrictionLogs, updateUserLang, writeFrictionEvent } from '../services/db';

const makeId = () => (crypto?.randomUUID ? crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`);

// One id per browser tab session; kept across reloads so the log shows the same session.
const getSessionId = () => {
  try {
    let id = sessionStorage.getItem('wdiwtb_session');
    if (!id) { id = makeId(); sessionStorage.setItem('wdiwtb_session', id); }
    return id;
  } catch {
    return makeId();
  }
};

// Evaluator tools (friction log panel, HCI mapping) stay hidden from students unless the URL has ?debug=1.
// Logging itself always runs silently in the background.
const DEBUG = (() => {
  try {
    return new URLSearchParams(window.location.search).get('debug') === '1';
  } catch {
    return false;
  }
})();

const Ctx = createContext(null);

// ---------- session persistence (survives F5 / closing the tab) ----------
const SESSION_KEY = 'wdiwtb_session'; // { name } of the signed-in student (never the password)
const NAV_KEY = 'wdiwtb_nav'; // last screen stack, so a refresh keeps the student where they were
const progressKey = (u) => `wdiwtb_progress_${String(u.name).trim().toLowerCase()}`;
const EMPTY_PROGRESS = { quizResult: null, simResults: {}, seen: { results: false, summary: false } };
const readProgress = (u) => ({ ...EMPTY_PROGRESS, ...safeGet(progressKey(u), {}) });

/** Read once at startup: who is signed in, where they were, and their saved progress. */
function readBoot() {
  const session = safeGet(SESSION_KEY, null);
  const users = safeGet('wdiwtb_users', SEED_USERS);
  const user = session?.name ? users.find((u) => u.name.trim().toLowerCase() === session.name) || null : null;
  if (!user) return { user: null, stack: [{ name: 'welcome', params: {} }], progress: EMPTY_PROGRESS };
  const nav = safeGet(NAV_KEY, null);
  const okNav = Array.isArray(nav) && nav.length > 0 && nav.every((x) => x && typeof x.name === 'string');
  return { user, stack: okNav ? nav : [{ name: 'home', params: {} }], progress: readProgress(user) };
}
export const useApp = () => useContext(Ctx);

// Demo accounts (plain text on purpose: this is a front-end prototype, no backend).
const SEED_USERS = [
  { name: 'demo', gender: 'male', age: 16, password: 'Demo@12345' },
  { name: 'sara', gender: 'female', age: 16, password: 'Demo@12345' },
];

export function AppProvider({ children }) {
  // ---------- navigation (tiny state router, no extra dependency) ----------
  const [boot] = useState(readBoot);
  const [stack, setStack] = useState(boot.stack);
  const screen = stack[stack.length - 1];
  const go = useCallback((name, params = {}) => {
    setStack((s) => [...s, { name, params }]);
    window.scrollTo(0, 0);
  }, []);
  const back = useCallback(() => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s)), []);
  const reset = useCallback((name) => {
    setStack([{ name, params: {} }]);
    window.scrollTo(0, 0);
  }, []);

  // ---------- user + app data ----------
  const [users, setUsers] = useState(() => safeGet('wdiwtb_users', SEED_USERS));
  const [user, setUser] = useState(boot.user);
  const [themeGender, setThemeGender] = useState('male');
  const [favorites, setFavorites] = useState(() => safeGet('wdiwtb_favs', []));
  const [quizResult, setQuizResult] = useState(boot.progress.quizResult);
  const [simResults, setSimResults] = useState(boot.progress.simResults); // { [simId]: result }, one entry per finished simulation
  const [seen, setSeen] = useState(boot.progress.seen); // journey progress flags

  // Keep the session, the current screen and the student's progress in localStorage.
  useEffect(() => { safeSet(SESSION_KEY, user ? { name: user.name.trim().toLowerCase() } : null); }, [user]);
  useEffect(() => { safeSet(NAV_KEY, user ? stack.slice(-12) : null); }, [user, stack]);
  useEffect(() => {
    if (user) safeSet(progressKey(user), { quizResult, simResults, seen });
  }, [user, quizResult, simResults, seen]);
  const markSeen = useCallback((k) => setSeen((s) => (s[k] ? s : { ...s, [k]: true })), []);
  const saveSimResult = useCallback((r) => setSimResults((m) => ({ ...m, [r.simId]: r })), []);

  // ---------- language (English / Arabic with RTL) ----------
  const [lang, setLangState] = useState(() => {
    const saved = safeGet('wdiwtb_lang', null);
    if (saved) return saved;
    return typeof navigator !== 'undefined' && navigator.language?.startsWith('ar') ? 'ar' : 'en';
  });
  const langRef = useRef(lang);
  langRef.current = lang;
  const userRef = useRef(null);
  userRef.current = user;
  const sessionRef = useRef(getSessionId());
  const setLang = (l) => {
    setLangState(l);
    safeSet('wdiwtb_lang', l);
    if (userRef.current?.uid) setTimeout(() => updateUserLang(userRef.current.uid, l), 0);
  };
  const t = useCallback((key, vars) => translate(lang, key, vars), [lang]);
  const tEn = useCallback((key, vars) => translate('en', key, vars), []); // friction log stays English for evaluators
  const careers = useMemo(() => CAREERS.map((c) => localize(c, lang)), [lang]);
  const getC = useCallback((id) => careers.find((c) => c.id === id), [careers]);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = translate(lang, 'app.name');
  }, [lang]);

  const registerUser = (u) => {
    const uid = makeId();
    const profile = { ...u, uid };
    const next = [...users.filter((x) => x.name.toLowerCase() !== u.name.toLowerCase()), profile];
    setUsers(next); // localStorage = fallback / session cache
    safeSet('wdiwtb_users', next);
    setQuizResult(null);
    setSimResults({});
    setSeen({ results: false, summary: false });
    setUser(profile);
    // Cloud copy (no password): fire-and-forget so the form never waits on the network.
    const theme = u.gender === 'female' ? 'purple' : 'blue';
    const cache = { uid, name: u.name, age: u.age, gender: u.gender, theme, lang: langRef.current };
    safeSet('wdiwtb_profile', cache);
    setTimeout(() => saveUserProfile(cache), 0);
  };
  const login = (name, password) => {
    const found = users.find((u) => u.name.toLowerCase() === name.trim().toLowerCase() && u.password === password);
    if (found) {
      const p = readProgress(found);
      setQuizResult(p.quizResult);
      setSimResults(p.simResults);
      setSeen(p.seen);
      setUser(found);
    }
    return !!found;
  };
  const logout = () => {
    setUser(null);
    setQuizResult(null);
    setSimResults({});
    setSeen({ results: false, summary: false });
    reset('welcome');
  };
  const toggleFavorite = (id) =>
    setFavorites((f) => {
      const next = f.includes(id) ? f.filter((x) => x !== id) : [...f, id];
      safeSet('wdiwtb_favs', next);
      return next;
    });

  // ---------- adaptive-UX settings (tweakable live in the Friction Log panel) ----------
  const [settings, setSettings] = useState({
    dwellMs: 6000, // hesitation threshold
    errorLimit: 3, // failed attempts that trigger auto high-contrast
    hesitationLimit: 2, // dwell events that trigger auto high-contrast
  });

  // ---------- friction telemetry ----------
  const [log, setLog] = useState([]);
  const [panelOpen, setPanelOpen] = useState(false);
  const countsRef = useRef({ errors: 0, hesitations: 0 });
  const [counts, setCounts] = useState(countsRef.current);

  /** Count a friction signal. Call BEFORE logEvent so the log shows updated totals. */
  const registerFriction = useCallback((kind) => {
    const c = { ...countsRef.current };
    if (kind === 'error') c.errors += 1;
    else c.hesitations += 1;
    countsRef.current = c;
    setCounts(c);
  }, []);

  // Silent, capped on-device copy of every event (last 200) so evaluators can inspect it even without Firebase.
  const storedLogRef = useRef(null);
  const logEvent = useCallback((e) => {
    const snap = { ...countsRef.current };
    const now = new Date();
    if (!storedLogRef.current) storedLogRef.current = safeGet('wdiwtb_friction_log', []);
    storedLogRef.current = [
      ...storedLogRef.current,
      { ts: now.toISOString(), sessionId: sessionRef.current, userId: userRef.current?.uid || userRef.current?.name || null, lang: langRef.current, errorsSoFar: snap.errors, hesitationsSoFar: snap.hesitations, ...e },
    ].slice(-200);
    safeSet('wdiwtb_friction_log', storedLogRef.current);
    setLog((l) => [
      ...l,
      { id: l.length + 1, time: now.toLocaleTimeString('en-GB'), errorsSoFar: snap.errors, hesitationsSoFar: snap.hesitations, ...e },
    ]);

    // Persist only the three required event types. Called from handlers/timers (never during render),
    // and deferred with setTimeout so Firestore work cannot delay the event that triggered it.
    const eventType = FRICTION_EVENT[e.type];
    if (eventType) {
      const payload = {
        sessionId: sessionRef.current,
        userId: userRef.current?.uid || userRef.current?.name || null,
        eventType,
        form: e.form ?? null,
        field: e.field ?? null,
        detail: String(e.detail ?? '').slice(0, 280),
        errorsSoFar: snap.errors,
        hesitationsSoFar: snap.hesitations,
        lang: langRef.current,
      };
      setTimeout(() => writeFrictionEvent(payload), 0);
    }
  }, []);

  /** Shortcut used by screens without a form hook (simulation etc.). */
  const reportError = useCallback(
    (form, field, detail) => {
      registerFriction('error');
      logEvent({ type: 'error', form, field, detail });
    },
    [registerFriction, logEvent]
  );

  const resetAdaptive = () => {
    countsRef.current = { errors: 0, hesitations: 0 };
    setCounts(countsRef.current);
    setAutoFired(false);
    setContrastMode('auto');
    setLog([]);
    setNotice('');
  };

  // ---------- auto high-contrast ----------
  const [contrastMode, setContrastMode] = useState('auto'); // 'auto' | 'on' | 'off'
  const [autoFired, setAutoFired] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (autoFired || contrastMode !== 'auto') return;
    if (counts.errors >= settings.errorLimit || counts.hesitations >= settings.hesitationLimit) {
      setAutoFired(true);
      setNotice('notice.auto'); // stored as a translation key so it follows the language
      logEvent({
        type: 'auto-contrast',
        form: 'global',
        field: '-',
        detail: `High-contrast ON (errors ${counts.errors}/${settings.errorLimit}, hesitations ${counts.hesitations}/${settings.hesitationLimit})`,
      });
    }
  }, [counts, settings, autoFired, contrastMode, logEvent]);

  const highContrast = contrastMode === 'on' || (contrastMode === 'auto' && autoFired);

  const setContrast = (mode) => {
    setContrastMode(mode);
    if (mode !== 'auto') setNotice('');
    logEvent({ type: 'manual', form: 'global', field: '-', detail: `Contrast mode set manually: ${mode}` });
  };
  const toggleContrast = () => setContrast(highContrast ? 'off' : 'on');

  // Apply the global CSS class + theme attribute.
  const theme = (user ? user.gender : themeGender) === 'female' ? 'purple' : 'blue';
  // ---------- live persisted friction log (Firestore onSnapshot, latest 40) ----------
  const [remoteLog, setRemoteLog] = useState([]);
  const [remoteStatus, setRemoteStatus] = useState(isFirebaseConfigured ? 'connecting' : 'off'); // off | connecting | live | error
  useEffect(() => {
    if (!isFirebaseConfigured) return undefined;
    const unsub = subscribeFrictionLogs(
      (rows) => { setRemoteLog(rows); setRemoteStatus('live'); },
      () => setRemoteStatus('error')
    );
    return unsub; // single subscription for the whole app lifetime; unsubscribed on unmount
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('hc', highContrast);
    document.documentElement.setAttribute('data-contrast', highContrast ? 'high' : 'normal');
    document.documentElement.setAttribute('data-theme', theme);
  }, [highContrast, theme]);

  const value = useMemo(
    () => ({
      screen, go, back, reset,
      user, users, registerUser, login, logout,
      themeGender, setThemeGender, theme,
      favorites, toggleFavorite,
      quizResult, setQuizResult, simResults, saveSimResult, seen, markSeen, debug: DEBUG,
      settings, setSettings,
      log, setLog, counts, logEvent, registerFriction, reportError, resetAdaptive,
      panelOpen, setPanelOpen,
      contrastMode, highContrast, setContrast, toggleContrast, autoFired,
      notice, setNotice,
      lang, setLang, t, tEn, careers, getC,
      remoteLog, remoteStatus, sessionId: sessionRef.current,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [remoteLog, remoteStatus, lang, screen, stack.length, user, users, themeGender, theme, favorites, quizResult, simResults, seen, settings, log, counts, panelOpen, contrastMode, highContrast, autoFired, notice]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
