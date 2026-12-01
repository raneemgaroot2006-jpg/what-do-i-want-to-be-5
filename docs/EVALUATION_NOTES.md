# Evaluation notes (HCI mapping and demo script)

Academic material for the Phase 3 report. None of this appears in the student-facing UI.
To see the evaluator tools in the running app, open it with `?debug=1` (e.g. `http://localhost:5173/?debug=1`): the header then shows the **HCI** info table and the real-time **Log** panel.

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

1. Open the app with `?debug=1`, then open the **Log** panel (header) and set *Dwell threshold* to **3 s**.
2. **Sign up**: click *Name* and wait 3 s → hint bubble + Focus Mode (extra UI hidden, other fields dimmed) + a **dwell** row appears in the log.
3. Type a short password such as `abc`, then leave the field → red checklist items, error message, **error** logged. Repeat until the third error → **high-contrast switches on automatically** (log: `auto-contrast`) and is announced by a live region.
4. Choose *Girl* → purple theme; *Boy* → blue theme.
5. **Quiz**: do nothing on a question → options narrow from 4 to 2 (Hick's Law).
6. **Simulation**: start any career simulation and stay idle on a step for ~8 s (3 s threshold × 2.5) → Focus Mode banner, a hint, and the riskiest option is hidden (Hick's Law). A `dwell` row appears in the log, and each choice is logged as `SIM CHOICE`.
7. **Profile → Contrast mode** to override Auto / On / Off.

