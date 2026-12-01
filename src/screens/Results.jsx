import { useApp } from '../context/AppContext';

export default function Results() {
  const { quizResult, go, t, getC } = useApp();
  if (!quizResult) {
    return (
      <div className="card space-y-3 text-center">
        <p>{t('res.none')}</p>
        <button className="btn btn-primary" onClick={() => go('quiz')}>{t('res.start')}</button>
      </div>
    );
  }
  const top = quizResult.ranked.slice(0, 3);

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold">{t('res.top')}</h2>
      <ol className="space-y-3">
        {top.map((r, idx) => {
          const c = getC(r.id);
          return (
            <li key={r.id} className="card">
              <button className="flex w-full items-center gap-3 text-start focus-visible:outline focus-visible:outline-4 focus-visible:outline-brand" onClick={() => go('career', { id: c.id })}>
                <span aria-hidden="true" className="text-3xl">{c.icon}</span>
                <span className="flex-1">
                  <span className="block font-bold">{idx + 1}. {c.title}</span>
                  <span className="mt-1 block h-2 overflow-hidden rounded-full bg-line" role="img" aria-label={t('res.match', { n: r.percent })}>
                    <span className="block h-full rounded-full bg-brand" style={{ width: `${r.percent}%` }} />
                  </span>
                </span>
                <span className="font-bold" dir="ltr">{r.percent}%</span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="grid gap-2 sm:grid-cols-2">
        <button className="btn btn-primary" onClick={() => go('sim')}>{t('res.sim')}</button>
        <button className="btn btn-ghost" onClick={() => go('chat', { ask: t('chip.suit') })}>{t('res.ask')}</button>
        <button className="btn btn-ghost" onClick={() => go('compare')}>{t('res.compare')}</button>
        <button className="btn btn-ghost" onClick={() => go('report')}>{t('res.report')}</button>
      </div>
    </section>
  );
}
