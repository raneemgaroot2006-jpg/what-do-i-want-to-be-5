import { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { useTaskDwell } from '../hooks/useCognitiveLoad';
import { getSim, tx } from '../data/simulations';
import FocusBanner from '../components/FocusBanner';

const LETTERS = { en: ['A', 'B', 'C', 'D'], ar: ['أ', 'ب', 'ج', 'د'] };
const ICON = { 2: '✅', 1: '👍', 0: '⚠️' };

/**
 * One interactive career simulation (3-4 decision steps, instant feedback, fit score).
 * Friction sensing: useTaskDwell watches every step; choices and completion go through logEvent.
 */
export default function Simulation({ params }) {
  const { go, back, reset, saveSimResult, logEvent, t, lang } = useApp();
  const sim = getSim(params?.id);

  const [started, setStarted] = useState(false);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null); // index of the chosen option on this step
  const [choices, setChoices] = useState([]); // [{ idx, p }] one per finished step
  const [showAll, setShowAll] = useState(false);
  const t0 = useRef(0); // mission start
  const stepT0 = useRef(0); // current step start
  const feedbackRef = useRef(null);

  const step = sim?.steps[i];
  const enTitle = step ? tx(step.title, 'en') : '';
  // Scenarios are text-heavy, so allow 2.5x the normal dwell threshold; pause while reading feedback.
  const { hesitating, ping } = useTaskDwell(`sim-${sim?.id}-step${i + 1}`, enTitle, {
    paused: !started || picked !== null,
    factor: 2.5,
  });

  useEffect(() => {
    if (picked !== null && feedbackRef.current?.scrollIntoView) feedbackRef.current.scrollIntoView({ block: 'nearest' });
  }, [picked]);

  if (!sim) {
    return (
      <div className="card space-y-3 text-center">
        <p>{t('simr.start')}</p>
        <button className="btn btn-primary" onClick={() => { reset('home'); go('sims'); }}>{t('sims.title')}</button>
      </div>
    );
  }

  const total = sim.steps.length;
  const last = i === total - 1;
  const narrowed = hesitating && !showAll && picked === null;
  // Hick's Law adaptation: after hesitation hide the riskiest option (keeps 2 of 3).
  const visible = step.options.map((o, idx) => ({ o, idx })).filter(({ o }) => !narrowed || o.p !== 0);
  const best = step.options.find((o) => o.p === 2);
  const pickedOpt = picked !== null ? step.options[picked] : null;

  const begin = () => {
    t0.current = Date.now();
    stepT0.current = Date.now();
    setStarted(true);
    logEvent({ type: 'choice', form: `sim-${sim.id}`, field: 'start', detail: `Started simulation "${tx(sim.title, 'en')}"` });
  };

  const choose = (idx) => {
    if (picked !== null) return;
    const opt = step.options[idx];
    const secs = Math.round((Date.now() - stepT0.current) / 1000);
    setPicked(idx);
    setChoices((c) => [...c, { idx, p: opt.p }]);
    ping();
    logEvent({
      type: 'choice',
      form: `sim-${sim.id}`,
      field: `step ${i + 1}: ${enTitle}`,
      detail: `Chose option ${idx + 1} (${opt.p}/2 points) after ${secs}s${hesitating ? ' (after hesitation)' : ''}`,
    });
  };

  const finish = (all) => {
    const points = all.reduce((a, c) => a + c.p, 0);
    const percent = Math.round((points / (total * 2)) * 100);
    const skills = {};
    sim.steps.forEach((s, k) => { skills[s.skill] = Math.round(((all[k]?.p ?? 0) / 2) * 100); });
    const seconds = Math.max(1, Math.round((Date.now() - t0.current) / 1000));
    saveSimResult({ simId: sim.id, points, max: total * 2, percent, skills, choices: all, seconds });
    logEvent({ type: 'choice', form: `sim-${sim.id}`, field: 'result', detail: `Completed with ${percent}% fit in ${seconds}s` });
    reset('home');
    go('simResult', { id: sim.id });
  };

  const next = () => {
    if (picked === null) return;
    if (last) return finish(choices);
    setI(i + 1);
    setPicked(null);
    setShowAll(false);
    stepT0.current = Date.now();
  };

  // ---------- intro ----------
  if (!started) {
    return (
      <section className="space-y-5 text-center">
        <div aria-hidden="true" className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-brand text-5xl shadow-lg">{sim.icon}</div>
        <h2 className="text-2xl font-extrabold">{tx(sim.title, lang)}</h2>
        <p className="mx-auto max-w-md text-lg">{tx(sim.intro, lang)}</p>
        <p className="text-sm text-muted">{t('sim.how', { n: total })}</p>
        <div className="flex flex-col gap-2">
          <button className="btn btn-primary" onClick={begin}>{t('sim.start')} {t('arrow.next')}</button>
          <button className="btn btn-ghost" onClick={back}>{t('sim.quit')}</button>
        </div>
      </section>
    );
  }

  // ---------- decision step ----------
  const done = picked !== null ? i + 1 : i;
  const letters = LETTERS[lang] || LETTERS.en;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-lg font-bold"><span aria-hidden="true">{sim.icon}</span>{tx(sim.title, lang)}</h2>
        <button className="btn btn-ghost !min-h-[36px] !px-3 !py-1 text-sm" onClick={back}>{t('sim.quit')}</button>
      </div>

      <div>
        <div
          role="progressbar" aria-label={t('sim.progress')} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}
          className="flex gap-1"
        >
          {sim.steps.map((s, k) => <span key={s.skill} className={`h-2 flex-1 rounded-full ${k < done ? 'bg-brand' : k === i ? 'bg-brand/40' : 'bg-line'}`} />)}
        </div>
        <p className="mt-1 text-sm font-semibold text-muted">{t('sim.step', { i: i + 1, n: total })} · {tx(step.title, lang)}</p>
      </div>

      {hesitating && picked === null && <FocusBanner onExit={() => { setShowAll(true); ping(); }} />}
      {hesitating && picked === null && (
        <p role="status" className="animate-pop rounded-xl border border-brand bg-soft p-3 text-sm">
          💡 <strong>{t('sim.hint')}</strong> {tx(step.hint, lang)}
          {narrowed && <span className="mt-1 block">{t('sim.narrow')}</span>}
        </p>
      )}

      <fieldset className="space-y-3">
        <legend className="mb-3 text-xl font-bold">{tx(step.scenario, lang)}</legend>
        <p className="sr-only">{t('sim.choose')}</p>
        {visible.map(({ o, idx }) => {
          const on = picked === idx;
          const locked = picked !== null;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => choose(idx)}
              disabled={locked && !on}
              aria-pressed={on}
              className={`flex min-h-[56px] w-full items-center gap-3 rounded-xl border-2 p-3 text-start transition focus-visible:outline focus-visible:outline-4 focus-visible:outline-brand disabled:opacity-50 ${on ? 'border-brand bg-soft' : 'border-line hover:border-brand'} ${narrowed ? 'text-lg' : ''}`}
            >
              <span aria-hidden="true" className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold ${on ? 'border-brand bg-brand text-onBrand' : 'border-line'}`}>{on ? ICON[o.p] : letters[idx]}</span>
              <span className="flex-1">{tx(o.t, lang)}</span>
            </button>
          );
        })}
      </fieldset>

      <div ref={feedbackRef} aria-live="polite" role="status">
        {pickedOpt && (
          <div className="card animate-pop space-y-2 border-2 border-brand">
            <p className="flex items-center justify-between gap-2 font-bold">
              <span><span aria-hidden="true">{ICON[pickedOpt.p]} </span>{t(`sim.f${pickedOpt.p}`)}</span>
              <span className="chip !min-h-[28px] text-xs" dir="auto">{t('sim.pts', { n: pickedOpt.p })}</span>
            </p>
            <p>{tx(pickedOpt.fb, lang)}</p>
            {pickedOpt.p !== 2 && best && (
              <p className="rounded-lg bg-soft p-2 text-sm"><strong>{t('sim.best')}</strong> {tx(best.t, lang)}</p>
            )}
          </div>
        )}
      </div>

      {pickedOpt && (
        <button className="btn btn-primary w-full" onClick={next}>
          {last ? t('sim.finish') : `${t('sim.next')} ${t('arrow.next')}`}
        </button>
      )}
    </section>
  );
}
