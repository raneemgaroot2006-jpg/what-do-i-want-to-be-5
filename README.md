# What Do I Want to Be? – Adaptive Career Guidance (Phase 3)

A bilingual (English / Arabic with full RTL) React + Vite + Tailwind prototype that helps students find a suitable career through an interest quiz, a hands-on simulation, career information, a canned-response AI advisor, and an interface that **adapts to the user's hesitation and errors**. Blue theme for boys, purple for girls.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```

Deploy: push to GitHub, import the repo in **Vercel** (framework preset: Vite, no config needed) or Netlify (build `npm run build`, publish `dist`).

Demo accounts: `demo` (blue) / `sara` (purple), password `Demo@12345`. Or create your own on the Sign-up screen.

## Tech stack
React 18, Vite 5, Tailwind CSS 3 (colours driven by CSS variables). No router or UI-builder libraries; every adaptive feature is hand-coded.

## Where the adaptive logic lives

| File | Role |
| :-- | :-- |
| `src/hooks/useCognitiveLoad.js` | `useCognitiveLoad` (form fields: focus/blur/keydown/change listeners, dwell timer, per-field error attempts, Focus Mode) and `useTaskDwell` (quiz / simulation hesitation) |
| `src/context/AppContext.jsx` | Friction log store, error/hesitation counters, **auto high-contrast rule**, manual Auto/On/Off override, theme switch |
| `src/components/FrictionPanel.jsx` | Real-time Friction Log overlay (toggle with the **Log** button) |
| `src/components/Field.jsx` | Accessible input: `aria-invalid`, `aria-describedby`, `role="alert"`, hint bubble |
| `src/components/PasswordChecklist.jsx` | Live red/green rule checklist (> 8 chars, uppercase, special char) |
| `src/i18n/strings.js` | English + Arabic dictionary; `t('key', {vars})` from `useApp()` |
| `src/data/*.js` | Careers, quiz and chat data, each with Arabic text (`ar` fields) |
| `src/index.css` | `html.hc` high-contrast tokens and blue/purple theme tokens |

### Default thresholds (editable live in the Friction Log panel)
- **Hesitation / dwell:** 6 s idle on a field (or no answer on a quiz question) – set to 3 s for demos.
- **Auto high-contrast:** 3 failed attempts **or** 2 hesitation events.
- **Focus Mode:** any hesitation, or 2+ errors in one form.



## Bonus: Firebase Firestore (optional)

1. Create a Firebase project, add a **Web app**, and enable **Firestore Database**.
2. Copy `.env.example` to `.env` and paste your config values.
3. Firestore Console → Rules → paste `firestore.rules` → Publish.
4. `npm install && npm run dev`. The Friction Log panel header turns to **“Live from Firestore (latest 40)”**.
5. On Vercel/Netlify add the same `VITE_FIREBASE_*` variables in the project settings before deploying.

Collections: `users` (profile + `theme` + `lang`, never the password) and `friction_logs` (`input_error`, `dwell_exceeded`, `high_contrast_on`). Without `.env` the app runs on localStorage only. Ready-to-paste report text: `FIREBASE_REPORT_SECTION.md`.

## Honest limitations
- Passwords are stored in plain text in `localStorage` (never sent to Firestore) because there is no backend (prototype only).
- Chat is canned keyword-matching (no LLM), as the brief allows.
- The Friction Log overlay is intentionally English-only (evaluator tool); everything else is bilingual. Switch language with the **English / العربية** button in the header (the app also starts in Arabic if the browser language is Arabic).
- Arabic font (Tajawal) loads from Google Fonts; offline it falls back to the system Arabic font.
- Salaries and outlook text are illustrative, not official statistics.
