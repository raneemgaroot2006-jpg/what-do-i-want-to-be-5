# What Do I Want to Be? – Career guidance for students

A bilingual (English / Arabic with full RTL) React + Vite + Tailwind app that helps students discover a suitable career:

**Sign up → Interest quiz → Career matches → Hands-on career simulation → Personal career card**

- 5-question interest quiz with progress bar and encouraging micro-copy
- Ranked career recommendations (match %)
- **5 interactive career simulations** (3–4 decisions each, instant feedback, skill breakdown and fit score):
  Doctor · Software / AI Engineer · Architect / Civil Engineer · Graphic / UX Designer · Entrepreneur / Business Manager
- Personal **career card**: top matches, simulation fit scores, strongest skills, next steps (printable / save as PDF)
- Career explorer, comparison, favourites and a keyword-based career advisor chat
- Blue theme for boys, purple for girls; English / العربية switch at any time

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```

Deploy: push to GitHub and import the repo in **Vercel** (framework preset: Vite) or Netlify (build `npm run build`, publish `dist`).

Create your own account on the Sign-up screen (or use the built-in test accounts listed in the debug view below).

## Adaptive UX (works silently under the hood)

| Feature | Where |
| :-- | :-- |
| Hesitation / error sensing in forms (`useCognitiveLoad`) | `src/hooks/useCognitiveLoad.js` |
| Dwell sensing in quiz and every simulation step (`useTaskDwell`) | `src/hooks/useCognitiveLoad.js`, `src/screens/Quiz.jsx`, `src/screens/Simulation.jsx` |
| Focus Mode (hide extras, narrow choices, show hint) | `src/components/FocusBanner.jsx` + screens |
| Auto high-contrast (3 errors or 2 hesitations) with manual Auto/On/Off | `src/context/AppContext.jsx`, `src/index.css` |
| Event logging (`logEvent`) to memory, `localStorage` (`wdiwtb_friction_log`, last 200) and optional Firestore | `src/context/AppContext.jsx`, `src/services/db.js` |

Students never see logs or tables. Evaluators can open the app with **`?debug=1`** to reveal the Log panel, the HCI mapping table, the adaptive-state card in Profile and the demo-account hint (`demo` blue / `sara` purple, password `Demo@12345`).

## Adding or editing a simulation

All simulations live in `src/data/simulations.js`. Every text is an `[English, Arabic]` pair; each option scores `p: 2` (best), `1` or `0`. Add an object to `SIMS` with 3–4 `steps` and it appears automatically in the picker, results and career card. Map it to careers with `careers: [...]` and to a quiz category with `category`.

## Optional: Firebase Firestore

1. Create a Firebase project, add a **Web app**, and enable **Firestore Database**.
2. Copy `.env.example` to `.env` and paste your config values.
3. Firestore Console → Rules → paste `firestore.rules` → Publish.
4. `npm install && npm run dev`.

Collections: `users` (profile + `theme` + `lang`, never the password) and `friction_logs` (`input_error`, `dwell_exceeded`, `high_contrast_on`). Without `.env` the app runs on localStorage only.
On Vercel/Netlify add the same `VITE_FIREBASE_*` variables in the project settings before deploying.

## Project documents

`docs/` holds the course report material: `PROMPT_LOG.md`, `EVALUATION_NOTES.md` (HCI mapping + demo script) and `FIREBASE_REPORT_SECTION.md`.

## Known limitations

- Passwords are stored in plain text in `localStorage` (never sent to Firestore) because there is no backend. Prototype only.
- The advisor chat uses canned keyword matching (no LLM).
- The signed-in session, current screen, quiz result and simulation scores are saved in `localStorage`, so pressing F5 keeps the student signed in. Use Profile → Log out to end the session (important on shared computers). Progress is stored per student name and restored on the next login.
- Arabic font (Tajawal) loads from Google Fonts; offline it falls back to the system Arabic font.
- Salaries and outlook text are illustrative, not official statistics.
