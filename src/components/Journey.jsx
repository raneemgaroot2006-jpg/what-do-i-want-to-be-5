import { useApp } from '../context/AppContext';
import { SIMS } from '../data/simulations';

/** Shared progress tracker: Sign up -> Quiz -> Matches -> Simulation -> Career card. */
export function useJourney() {
  const { quizResult, simResults, seen } = useApp();
  const done = [true, !!quizResult, !!quizResult && seen.results, Object.keys(simResults).length > 0, seen.summary];
  const keys = ['signup', 'quiz', 'matches', 'sim', 'card'];
  const current = done.findIndex((d) => !d); // -1 = everything finished
  return { keys, done, current, count: done.filter(Boolean).length, simsDone: Object.keys(simResults).length, simsTotal: SIMS.length };
}

export default function Journey() {
  const { t } = useApp();
  const { keys, done, current, count } = useJourney();

  return (
    <div className="card !p-3">
      <div className="mb-2 flex items-center justify-between gap-2 text-sm">
        <h3 className="font-bold">{t('jr.title')}</h3>
        <span className="text-muted">{t('jr.progress', { n: count, total: keys.length })}</span>
      </div>
      <ol className="flex items-start">
        {keys.map((k, i) => {
          const state = done[i] ? 'done' : i === current ? 'current' : 'todo';
          const name = t(`jr.${k === 'card' ? 'card' : k}`);
          return (
            <li
              key={k}
              className="relative flex flex-1 flex-col items-center text-center"
              aria-current={state === 'current' ? 'step' : undefined}
              aria-label={t('jr.aria', { n: i + 1, total: keys.length, name, state: t(`jr.${state}`) })}
            >
              {i > 0 && (
                <span aria-hidden="true" className={`absolute end-1/2 top-3.5 h-0.5 w-full ${done[i - 1] && done[i] ? 'bg-brand' : done[i - 1] ? 'bg-brand/50' : 'bg-line'}`} />
              )}
              <span
                aria-hidden="true"
                className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full border-2 text-xs font-bold ${
                  state === 'done' ? 'border-brand bg-brand text-onBrand' : state === 'current' ? 'border-brand bg-card text-brand ring-4 ring-brand/25' : 'border-line bg-card text-muted'
                }`}
              >
                {state === 'done' ? '✓' : i + 1}
              </span>
              <span aria-hidden="true" className={`mt-1 text-[11px] leading-tight ${state === 'todo' ? 'text-muted' : 'font-semibold'}`}>{name}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
