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

## HCI & Accessibility Mapping

| Adaptive UX Feature | Implementation Logic | HCI / Accessibility Principle | Impact / Human-Centric Goal |
| :--- | :--- | :--- | :--- |
| **Dynamic Error Adaptation** | `useCognitiveLoad` counts failed attempts per field; live password checklist; supportive step-by-step hints and Focus Mode after 2+ errors | **Nielsen #5 & #9:** Error Prevention & Recovery | Minimizes user frustration via proactive, clear correction guidance |
| **Cognitive Load Reduction** | On dwell trigger: secondary UI hidden, other fields dimmed, quiz options narrowed from 4 to 2, simulation hint highlights the next line | **Hick's Law & Miller's Law** | Simplifies decision-making and reduces mental load when hesitation is detected |
| **Auto-Contrast for Accessibility** | Global CSS class `hc` on `<html>` added when errors ≥ 3 or hesitations ≥ 2; manual override (Auto / On / Off) | **Universal Design / WCAG 1.4.3 & 1.4.6** | Assists users with visual fatigue, stress or confusion |
| **Real-time Friction Telemetry** | Timers + `onFocus/onBlur/onKeyDown/onChange` write timestamped events to the Friction Log; export as JSON | **Iterative Usability Evaluation** | Gives empirical data to find and fix UX friction |
| **Screen-reader support (ARIA)** | `aria-invalid`, `aria-describedby`, `role="alert"`, `aria-live` regions, `role="timer"`, radio groups, labelled modal dialog, skip link | **WCAG 3.3.1, 4.1.2, 4.1.3; Nielsen #1** Visibility of System Status | Adaptive changes and errors are announced, not just shown |
| **Gender-based colour themes** | `data-theme="blue\|purple"` swaps CSS variables; colour never the only signal | Personalisation; **WCAG 1.4.1** Use of Colour | Personal feel without hurting accessibility |
| **Arabic / RTL localisation** | Language state sets `<html lang dir>`; Tailwind logical utilities (`start`/`end`, `ps`/`pe`) mirror the layout; text, data and chat replies exist in both languages; code, numbers and passwords stay LTR | **Inclusive Design; WCAG 3.1.1** Language of Page; **Nielsen #2** Match between system and real world | Students use the app in their own language with a correctly mirrored layout |
| **Visible user control** | "Show all" button exits Focus Mode; "Turn off" on the contrast notice | **Nielsen #3** User Control & Freedom | Adaptation never traps or surprises the user |

## 2-minute evaluator demo script

1. Open the **Log** panel (header) and set *Dwell threshold* to **3 s**.
2. **Sign up**: click *Name* and wait 3 s → hint bubble + Focus Mode (extra UI hidden, other fields dimmed) + a **dwell** row appears in the log.
3. Type a short password such as `abc`, then leave the field → red checklist items, error message, **error** logged. Repeat until the third error → **high-contrast switches on automatically** (log: `auto-contrast`) and is announced by a live region.
4. Choose *Girl* → purple theme; *Boy* → blue theme.
5. **Quiz**: do nothing on a question → options narrow from 4 to 2 (Hick's Law).
6. **Simulation**: press *Check* twice with a wrong order → the next line to move is highlighted with a hint.
7. **Profile → Contrast mode** to override Auto / On / Off.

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
