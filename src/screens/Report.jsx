import { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { SIMS, fitLevel, tx } from '../data/simulations';
import Journey, { useJourney } from '../components/Journey';

/** Personalised Career Summary Card: quiz matches, simulation fit scores, strengths and next steps. */
export default function Report() {
  const { user, quizResult, simResults, favorites, debug, counts, log, go, markSeen, t, lang, getC } = useApp();
  const { simsDone, simsTotal } = useJourney();

  useEffect(() => { if (quizResult && simsDone > 0) markSeen('summary'); }, [quizResult, simsDone, markSeen]);

  const top = quizResult?.ranked?.slice(0, 3) || [];
  const tried = SIMS.filter((s) => simResults[s.id]);
  const bestSim = tried.reduce((b, s) => (!b || simResults[s.id].percent > simResults[b.id].percent ? s : b), null);

  // Strongest skills across every simulation tried (top 3, 50%+ only).
  const strengths = tried
    .flatMap((s) => Object.entries(s.skills).map(([k, label]) => ({ key: `${s.id}-${k}`, label, pct: simResults[s.id].skills[k] ?? 0 })))
    .filter((x) => x.pct >= 50)
    .sort((a, b) => b.pct - a.pct)
    .slice(0, 3);

  const topCareer = top[0] ? getC(top[0].id) : null;
  const next = [];
  if (!quizResult) next.push(t('rep.n.quiz'));
  if (simsDone < simsTotal) next.push(t('rep.n.sim', { n: simsTotal - simsDone }));
  if (topCareer) next.push(t('rep.n.best', { title: topCareer.title }));
  next.push(t('rep.n.talk'));

  return (
    <section className="space-y-4">
      <div className="card bg-brand text-onBrand">
        <div aria-hidden="true" className="text-4xl">🎓</div>
        <h2 className="mt-1 text-2xl font-extrabold">{t('rep.title', { name: user.name })}</h2>
        <p className="text-sm opacity-90">{t('rep.sub')}</p>
        <p className="mt-2 font-semibold">{quizResult && simsDone > 0 ? t('rep.cheer', { name: user.name }) : t('rep.cheer0')}</p>
      </div>

      <Journey />

      <div className="card">
        <h3 className="mb-2 font-bold">{t('rep.top')}</h3>
        {top.length ? (
          <ol className="space-y-2">
            {top.map((r, k) => {
              const c = getC(r.id);
              return (
                <li key={r.id} className="flex items-center gap-2">
                  <span aria-hidden="true" className="text-2xl">{c.icon}</span>
                  <button className="flex-1 text-start font-semibold underline-offset-2 hover:underline" onClick={() => go('career', { id: c.id })}>{k + 1}. {c.title}</button>
                  <span className="font-bold" dir="ltr">{r.percent}%</span>
                </li>
              );
            })}
          </ol>
        ) : <button className="btn btn-primary" onClick={() => go('quiz')}>{t('rep.takeQuiz')}</button>}
      </div>

      <div className="card">
        <h3 className="mb-2 font-bold">{t('rep.sim')}</h3>
        {tried.length ? (
          <ul className="space-y-3">
            {tried.map((s) => {
              const r = simResults[s.id];
              return (
                <li key={s.id}>
                  <div className="mb-1 flex items-center justify-between gap-2 text-sm">
                    <span><span aria-hidden="true">{s.icon} </span>{tx(s.title, lang)}</span>
                    <span className="font-bold" dir="ltr">{r.percent}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-line" role="img" aria-label={`${tx(s.title, lang)}: ${r.percent}%, ${t(`simr.fit.${fitLevel(r.percent)}`)}`}>
                    <div className="h-full rounded-full bg-brand" style={{ width: `${r.percent}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="space-y-2">
            <p className="text-muted">{t('rep.noSim')}</p>
            <button className="btn btn-primary" onClick={() => go('sims')}>{t('rep.trySim')}</button>
          </div>
        )}
        {bestSim && tried.length > 1 && (
          <p className="mt-3 rounded-lg bg-soft p-2 text-sm"><strong>{t('rep.best')}:</strong> {bestSim.icon} {tx(bestSim.title, lang)} (<span dir="ltr">{simResults[bestSim.id].percent}%</span>)</p>
        )}
      </div>

      <div className="card">
        <h3 className="mb-2 font-bold">{t('rep.strengths')}</h3>
        {strengths.length ? (
          <ul className="flex flex-wrap gap-2">
            {strengths.map((x) => <li key={x.key} className="chip chip-on">⭐ {tx(x.label, lang)}</li>)}
          </ul>
        ) : <p className="text-muted">{t('rep.noStrengths')}</p>}
      </div>

      <div className="card">
        <h3 className="mb-2 font-bold">{t('rep.saved')}</h3>
        <p>{favorites.length ? favorites.map((id) => getC(id)?.title).filter(Boolean).join(t('sep')) : t('rep.none')}</p>
      </div>

      <div className="card">
        <h3 className="mb-2 font-bold">{t('rep.next')}</h3>
        <ul className="list-disc space-y-1 ps-5">
          {next.map((n) => <li key={n}>{n}</li>)}
        </ul>
      </div>

      {debug && (
        <div className="card border-dashed">
          <h3 className="mb-2 font-bold">{t('rep.adapt')}</h3>
          <p>{t('rep.adaptLine', { e: counts.errors, h: counts.hesitations, l: log.length })}</p>
        </div>
      )}

      <div className="grid gap-2 sm:grid-cols-2 print:hidden">
        <button className="btn btn-primary" onClick={() => go('sims')}>{t('rep.another')}</button>
        <button className="btn btn-ghost" onClick={() => go('quiz')}>{t('rep.retake')}</button>
        <button className="btn btn-ghost sm:col-span-2" onClick={() => window.print()}>{t('rep.print')}</button>
      </div>
    </section>
  );
}
