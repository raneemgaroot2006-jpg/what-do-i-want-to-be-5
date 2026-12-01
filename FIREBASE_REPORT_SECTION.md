## Bonus: Database Integration (Firebase Firestore)

### 1. Architecture & Data Schema
The app stays a pure front-end (React 18 + Vite 5). Firebase Firestore is added as an optional cloud layer through the modular SDK. `src/firebase.js` reads the `VITE_FIREBASE_*` environment variables and creates the Firestore instance; if the variables are missing, the instance is `null` and the whole app silently falls back to `localStorage`. All database calls live in one file, `src/services/db.js`, so no screen talks to Firebase directly.

**Collection `users`** (document id = generated `uid`)

| Field | Type | Example | Purpose |
| :-- | :-- | :-- | :-- |
| `uid` | string | `c1f4…` | Links friction events to a student |
| `name` | string | `Sara` | From the registration form |
| `age` | number | `16` | From the registration form |
| `gender` | string | `female` | Drives the theme |
| `theme` | string | `purple` | Value of `data-theme` (`blue` / `purple`) |
| `lang` | string | `ar` | Preferred language (`ar` / `en`), updated when the student switches language |
| `createdAt` | timestamp | `serverTimestamp()` | Registration time |

The password is deliberately never sent to Firestore. `localStorage` keeps a synced copy (`wdiwtb_users`, `wdiwtb_profile`) as session cache and offline fallback.

**Collection `friction_logs`** (document id = auto-generated)

| Field | Type | Example |
| :-- | :-- | :-- |
| `sessionId` | string | per-tab session id |
| `userId` | string / null | `uid` (or username for demo accounts) |
| `eventType` | string | `input_error` / `dwell_exceeded` / `high_contrast_on` |
| `form`, `field` | string | `signup`, `password` |
| `detail` | string | `Dwell time exceeded: idle > 6s without typing` |
| `errorsSoFar`, `hesitationsSoFar` | number | running counters at that moment |
| `lang` | string | `en` |
| `createdAt` | timestamp | `serverTimestamp()` |

Security rules (`firestore.rules`) make `friction_logs` append-only (create + read, no update/delete), restrict `eventType` to the three allowed values, and make `users` create-only (the only allowed update is `lang`) and not readable from the browser.

### 2. Real-time Storage and Retrieval without Degrading Adaptive UX
- **Single choke point.** Every sensor (`useCognitiveLoad` / `useFrictionSensor` for form fields, `useTaskDwell` for the quiz and simulation, and the auto-contrast rule) already reports through one function, `logEvent`. Persistence is added there, so every present and future event is stored consistently and nothing is written from a component render.
- **Fire-and-forget writes.** The Firestore call is deferred with `setTimeout(…, 0)`, is never `await`ed, and is wrapped in `try/catch` plus `.catch()`. The adaptive state (hints, Focus Mode, `data-contrast="high"`) is updated from local React state *first*; the cloud copy is a side effect. If the network is slow or Firestore rejects the write, the student notices nothing.
- **No duplicate writes.** Events are produced in handlers and timers, never in render. A small de-duplication guard (same session + event + field + detail within 400 ms) also protects against React StrictMode double effects.
- **Live retrieval.** One `onSnapshot` listener on `friction_logs` ordered by `createdAt` descending with `limit(40)` is opened when the app mounts and closed when it unmounts. Firestore's latency compensation fires the listener immediately for the student's own pending writes (`serverTimestamps: 'estimate'`), so the Friction Log panel updates instantly and the data survives page reloads because it is read back from the server.
- **Graceful degradation.** The panel header shows the state (Live / Connecting / Local only / Unreachable). On error or with no configuration, the panel shows the local session log instead.

### 3. Prompt Engineering Log: new entry for Section 4
**Entry: Firestore persistence without blocking adaptive UX**
- **Prompt (summary):** "Integrate Firebase Firestore into my React 18 + Vite 5 + Tailwind app. Create `src/firebase.js` with `import.meta.env.VITE_FIREBASE_*`; save the registration profile (name, gender, `data-theme`, `lang`, timestamp) to `users` and keep localStorage as a fallback; persist every `input_error`, `dwell_exceeded` and `high_contrast_on` event to `friction_logs` with session/user id, field, type and `serverTimestamp`; show the latest 40 with `onSnapshot`; all calls must be async with `try/catch` so latency never freezes typing, dwell timers or `data-contrast="high"`."
- **Challenge 1: blocking and re-triggering.** A naive version writes inside the same effect/handler that sets state, or awaits the write. That can delay the dwell timer and fire again on every re-render. **Fix:** write only inside `logEvent` (called from handlers/timers), defer with `setTimeout`, never `await`, and add a short de-duplication window.
- **Challenge 2: stale closures.** `logEvent` is a stable `useCallback`, so it cannot read the current user or language from props. **Fix:** read them from refs (`userRef`, `langRef`) that are updated on each render.
- **Challenge 3: privacy.** The first draft of the profile object contained the password. **Fix:** an explicit field whitelist in `saveUserProfile`, and Firestore rules that reject unknown fields.
- **Challenge 4: panel latency.** Waiting for the server timestamp would delay the new row. **Fix:** `onSnapshot` with latency compensation and `serverTimestamps: 'estimate'`.
- **Verification:** (1) Register a student, then check a new document in `users` with the correct `theme` and `lang`. (2) Leave a field idle 6 s and enter wrong passwords: `dwell_exceeded` and `input_error` documents appear in `friction_logs`. (3) On the third error, `high_contrast_on` is written and `<html data-contrast="high">` is set. (4) Reload the page: the panel still shows the last events. (5) Switch the browser to offline mode in DevTools and keep typing: typing, timers and contrast switching are unaffected and the writes sync when the connection returns. (6) Remove `.env`: the app runs normally in local-only mode.
