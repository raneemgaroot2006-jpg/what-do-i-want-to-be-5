import { useApp } from '../context/AppContext';
import { fitLevel, getSim, tx } from '../data/simulations';
import Journey, { useJourney } from '../components/Journey';

const ICON = { 2: '✅', 1: '👍', 0: '⚠️' };

export default function SimResult({ params }) {
  const { simResults, go, t, lang } = useApp();
  const { simsDone, simsTotal } = useJourney();
  const sim = getSim(params?.id);
  const r = sim ? simResults[sim.id] : null;

  if (!sim || !r) {
    return (
      <div className="card space-y-3 text-center">
        <button className="btn btn-primary" onClick={() => go('sims')}>{t('simr.start')}</button>
      </div>
    );
  }

  const level = fitLevel(r.percent);
  const time = t('simr.fmt', { m: Math.floor(r.seconds / 60), s: r.seconds % 60 });
  const careerId = sim.careers[0];

  return (
    <section className="space-y-4">
      <div className="card bg-brand text-center text-onBrand">
        <div aria-hidden="true" className="text-5xl">{level === 'high' ? '🎉' : level === 'mid' ? '🌟' : '💪'}</div>
        <h2 className="mt-1 text-2xl font-extrabold">{t('simr.title')}</h2>
        <p className="text-sm opacity-90">{sim.icon} {tx(sim.title, lang)}</p>
        <p className="mt-3 text-sm opacity-90">{t('simr.fit')}</p>
        <p className="text-5xl font-extrabold" dir="ltr">{r.percent}%</p>
        <p className="mt-1">{t(`simr.fit.${level}`)}</p>
      </div>

      <div className="card">
        <h3 className="mb-3 font-bold">{t('simr.skills')}</h3>
        <ul className="space-y-3">
          {Object.entries(sim.skills).map(([k, label]) => (
            <li key={k}>
              <div className="mb-1 flex justify-between text-sm">
                <span>{tx(label, lang)}</span>
                <span className="font-semibold" dir="ltr">{r.skills[k] ?? 0}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-line" role="img" aria-label={`${tx(label, lang)}: ${r.skills[k] ?? 0}%`}>
                <div className="h-full rounded-full bg-brand" style={{ width: `${r.skills[k] ?? 0}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h3 className="mb-2 font-bold">{t('simr.review')}</h3>
        <ol className="space-y-1 text-sm">
          {sim.steps.map((s, k) => (
            <li key={s.skill} className="flex items-center justify-between gap-2">
              <span>{k + 1}. {tx(s.title, lang)}</span>
              <span><span aria-hidden="true">{ICON[r.choices[k]?.p ?? 0]} </span>{t(`sim.f${r.choices[k]?.p ?? 0}`)}</span>
            </li>
          ))}
        </ol>
        <p className="mt-2 text-xs text-muted">{t('simr.time')}: {time}</p>
      </div>

      <Journey />
      <p className="text-center text-sm font-semibold text-muted">{t('sims.progress', { n: simsDone, total: simsTotal })}</p>

      <div className="grid gap-2 sm:grid-cols-2">
        <button className="btn btn-primary" onClick={() => go('sims')}>{t('simr.another')}</button>
        <button className="btn btn-primary" onClick={() => go('report')}>{t('simr.card')}</button>
        <button className="btn btn-ghost" onClick={() => go('sim', { id: sim.id })}>{t('simr.retry')}</button>
        <button className="btn btn-ghost" onClick={() => go('career', { id: careerId })}>{t('simr.about')}</button>
        <button className="btn btn-ghost sm:col-span-2" onClick={() => go('quiz')}>{t('simr.retake')}</button>
      </div>
    </section>
  );
}
