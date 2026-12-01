# Prompt Engineering Log (template for the report)

> The assignment grades *critical thinking*, not just prompts. Fill the **"What I tested / what went wrong"** and **"My change"** columns yourself after running the app. Keep entries you really used; delete the rest.

## Entry 1: Master prompt (project generation)
- **Tool:** Claude
- **Prompt (summary):** Role = senior frontend + HCI engineer. Build the "What Do I Want to Be?" Figma app in React + Tailwind; canned chat; password rules (>8 chars, uppercase, special char) with live checklist; hooks `useCognitiveLoad` / friction logger; auto high-contrast; friction log overlay; README with HCI mapping.
- **Why this prompt is structured this way:** explicit constraints (no drag-and-drop, no LLM API, runs with `npm install && npm run dev`) to avoid generic or broken output.
- **What I tested / what went wrong:** _(write: e.g. did hints appear? did contrast trigger at 3 errors?)_
- **My change:** _(write)_

## Entry 2: Hesitation (dwell-time) detection
- **Prompt idea:** "Write a React hook that arms a timer on focus, resets it on keydown/change, and when it fires logs a dwell event and sets `hesitatingField`. Must not double-fire or leak timers on unmount."
- **Design decision:** timer lives in a `useRef`, cleared in `useEffect` cleanup; hesitation clears as soon as the user types.
- **Challenge to document:** React StrictMode runs effects twice in dev, so timers must be cancelled and re-armed in cleanup.
- **Result / verification:** _(Friction Log rows showing `DWELL` after 3 s)_

## Entry 3: Auto high-contrast trigger
- **Prompt idea:** "Trigger a global `hc` class when errors ≥ 3 or hesitations ≥ 2, but let the user override with Auto/On/Off and announce the change to screen readers."
- **Design decision:** counters live in context (refs + state) so every form and the quiz/simulation share one signal; manual override beats auto.
- **Challenge to document:** avoiding one submit adding 4 errors at once, so only the first invalid field is counted per submit.
- **Result:** _(screenshot of normal vs high-contrast)_

## Entry 4: Password validation UX
- **Prompt idea:** "Real-time checklist for > 8 chars, uppercase, special char; not colour-only; announce via aria-live."
- **Debug note:** requirement says *more than 8*, so the rule is `length > 8` (9+), not `>= 8`.

## Entry 5: Debugging / refinement prompts (add your own)
- _Paste the real follow-up prompts you used when something broke or looked wrong, with the error message and the fix._

## Critical reflection (write 4–6 lines in your own words)
- What the AI got right / wrong
- What you changed manually and why
- What you would test with real users next
