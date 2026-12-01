import { useApp } from '../context/AppContext';

export default function Report() {
  const { user, quizResult, simResult, favorites, counts, log, go, t, getC } = useApp();
  const top = quizResult?.ranked?.slice(0, 3) || [];

  return (
    <section className="space-y-4">
      <div className="card">
        <h2 className="text-xl font-bold">{t('rep.title', { name: user.name })}</h2>
        <p className="text-sm text-muted">{t('rep.sub')}</p>
      </div>

      <div className="card">
        <h3 className="mb-2 font-bold">{t('rep.top')}</h3>
        {top.length ? (
          <ol className="list-decimal space-y-1 ps-5">
            {top.map((r) => { const c = getC(r.id); return <li key={r.id}>{c.icon} {c.title} (<span dir="ltr">{r.percent}%</span>)</li>; })}
          </ol>
        ) : <button className="btn btn-primary" onClick={() => go('quiz')}>{t('rep.takeQuiz')}</button>}
      </div>

      <div className="card">
        <h3 className="mb-2 font-bold">{t('rep.sim')}</h3>
        {simResult ? (
          <p>{t('rep.simLine', { status: simResult.solved ? t('rep.done') : t('rep.notDone'), c: simResult.correct, t: simResult.total, s: simResult.secondsUsed })}</p>
        ) : <button className="btn btn-primary" onClick={() => go('sim')}>{t('rep.trySim')}</button>}
      </div>

      <div className="card">
        <h3 className="mb-2 font-bold">{t('rep.saved')}</h3>
        <p>{favorites.length ? favorites.map((id) => getC(id)?.title).join(t('sep')) : t('rep.none')}</p>
      </div>

      <div className="card">
        <h3 className="mb-2 font-bold">{t('rep.adapt')}</h3>
        <p>{t('rep.adaptLine', { e: counts.errors, h: counts.hesitations, l: log.length })}</p>
      </div>

      <button className="btn btn-ghost w-full" onClick={() => window.print()}>{t('rep.print')}</button>
    </section>
  );
}
