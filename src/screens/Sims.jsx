import { useApp } from '../context/AppContext';
import { SIMS, tx } from '../data/simulations';
import Journey from '../components/Journey';

/** Simulation picker: 5 careers to try, with the ones that match the student's quiz highlighted. */
export default function Sims() {
  const { go, quizResult, simResults, t, getC, lang } = useApp();
  const topCats = quizResult ? quizResult.ranked.slice(0, 2).map((r) => getC(r.id)?.category) : [];
  const doneCount = Object.keys(simResults).length;
  const sims = [...SIMS].sort((a, b) => Number(topCats.includes(b.category)) - Number(topCats.includes(a.category)));

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-2xl font-extrabold">{t('sims.title')}</h2>
        <p className="mt-1 text-muted">{t('sims.sub')}</p>
      </div>

      <Journey />

      <p className="text-sm font-semibold text-muted" role="status">
        {doneCount === SIMS.length ? t('sims.allDone') : t('sims.progress', { n: doneCount, total: SIMS.length })}
      </p>
      {!quizResult && (
        <p className="rounded-xl border border-dashed border-line p-3 text-sm">
          💡 {t('sims.noQuiz')}{' '}
          <button className="font-semibold text-brand underline" onClick={() => go('quiz')}>{t('res.start')}</button>
        </p>
      )}

      <ul className="space-y-3">
        {sims.map((s) => {
          const r = simResults[s.id];
          const rec = topCats.includes(s.category);
          return (
            <li key={s.id}>
              <button
                onClick={() => go('sim', { id: s.id })}
                className={`card flex w-full items-center gap-4 text-start transition hover:-translate-y-0.5 hover:border-brand focus-visible:outline focus-visible:outline-4 focus-visible:outline-brand ${rec ? 'border-2 border-brand' : ''}`}
              >
                <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-soft text-3xl">{s.icon}</span>
                <span className="flex-1">
                  {rec && <span className="mb-1 block text-xs font-bold text-brand">{t('sims.rec')}</span>}
                  <span className="block text-lg font-bold">{tx(s.title, lang)}</span>
                  <span className="block text-sm text-muted">{tx(s.tagline, lang)}</span>
                  <span className="mt-1 flex flex-wrap gap-x-3 text-xs text-muted">
                    <span>{t('sims.meta', { m: s.minutes, s: s.steps.length })}</span>
                    {r && <span className="font-bold text-ok">{t('sims.done', { n: r.percent })}</span>}
                  </span>
                </span>
                <span className="btn btn-primary !min-h-[40px] !px-3 !py-1 text-sm" aria-hidden="true">{r ? t('sims.again') : t('sims.start')}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {doneCount > 0 && <button className="btn btn-ghost w-full" onClick={() => go('report')}>{t('sims.card')}</button>}
    </section>
  );
}
