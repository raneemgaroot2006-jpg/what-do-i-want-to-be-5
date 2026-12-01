import { useCallback, useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';

/**
 * useCognitiveLoad: senses hesitation (dwell time) and repeated errors in a form.
 *
 *  - fieldProps(name) -> onFocus / onBlur / onKeyDown listeners to spread on an input.
 *  - activity(name)   -> call from onChange; any typing resets the dwell timer.
 *  - recordError(...) -> call when validation fails; counts attempts per field.
 *
 * Outputs used by the UI to adapt:
 *  - hesitatingField : field the user has been idle on for > dwellMs
 *  - focusMode       : true after hesitation OR >= errorLimit errors (hide secondary UI)
 *  - focusTarget     : the field that should be highlighted
 */
export function useCognitiveLoad(formId, { errorLimit = 2 } = {}) {
  const { settings, logEvent, registerFriction, tEn } = useApp();
  const dwellMs = settings.dwellMs;

  const [activeField, setActiveField] = useState(null);
  const [hesitatingField, setHesitatingField] = useState(null);
  const [lastErrorField, setLastErrorField] = useState(null);
  const [attempts, setAttempts] = useState({});
  const [dismissed, setDismissed] = useState(false);

  const timer = useRef(null);
  const activeRef = useRef(null);

  const arm = useCallback(
    (field) => {
      clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        setHesitatingField(field);
        setDismissed(false);
        registerFriction('hesitation');
        logEvent({
          type: 'dwell',
          form: formId,
          field,
          detail: `Dwell time exceeded: idle > ${dwellMs / 1000}s without typing`,
        });
      }, dwellMs);
    },
    [dwellMs, formId, logEvent, registerFriction]
  );

  useEffect(() => () => clearTimeout(timer.current), []);

  const onFocus = (field) => {
    activeRef.current = field;
    setActiveField(field);
    setHesitatingField((h) => (h === field ? h : null));
    arm(field);
  };
  const onBlur = (field) => {
    if (activeRef.current === field) {
      activeRef.current = null;
      setActiveField(null);
    }
    clearTimeout(timer.current);
  };
  const activity = (field) => {
    setHesitatingField(null);
    if (activeRef.current === field) arm(field);
  };

  const fieldProps = (field) => ({
    onFocus: () => onFocus(field),
    onBlur: () => onBlur(field),
    onKeyDown: () => activity(field),
  });

  const recordError = (field, message) => {
    const n = (attempts[field] || 0) + 1;
    setAttempts((a) => ({ ...a, [field]: n }));
    setLastErrorField(field);
    setDismissed(false);
    registerFriction('error');
    // `message` may be a translation key; the Friction Log is always written in English.
    logEvent({ type: 'error', form: formId, field, detail: tEn(message), attempt: n });
    return n;
  };
  const resetAttempts = (field) => setAttempts((a) => ({ ...a, [field]: 0 }));

  const totalErrors = Object.values(attempts).reduce((a, b) => a + b, 0);
  const focusMode = !dismissed && (hesitatingField !== null || totalErrors >= errorLimit);
  const focusTarget = hesitatingField ?? activeField ?? lastErrorField;

  return {
    activeField, hesitatingField, attempts, totalErrors,
    focusMode, focusTarget,
    dismissFocus: () => setDismissed(true),
    fieldProps, activity, recordError, resetAttempts,
  };
}

/**
 * useTaskDwell: hesitation for non-input tasks (quiz question, simulation step).
 * Fires once per taskId when nothing happens for dwellMs. Call ping() on any user action.
 * Options: { paused } stops the timer (e.g. while the student reads feedback);
 *          { factor } multiplies the threshold for text-heavy tasks (default 1).
 */
export function useTaskDwell(taskId, label, { paused = false, factor = 1 } = {}) {
  const { settings, logEvent, registerFriction } = useApp();
  const [hesitating, setHesitating] = useState(false);
  const [tick, setTick] = useState(0);
  const waitMs = settings.dwellMs * factor;

  useEffect(() => {
    setHesitating(false);
    if (paused) return undefined;
    const t = setTimeout(() => {
      setHesitating(true);
      registerFriction('hesitation');
      logEvent({
        type: 'dwell',
        form: taskId,
        field: label,
        detail: `Dwell time exceeded: no action for ${waitMs / 1000}s`,
      });
    }, waitMs);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [taskId, tick, waitMs, paused]);

  return { hesitating, ping: () => setTick((n) => n + 1) };
}

/** Alias used in the project report: the "friction sensor" is this hook. Events are persisted centrally in AppContext.logEvent. */
export const useFrictionSensor = useCognitiveLoad;
