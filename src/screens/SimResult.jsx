import { useApp } from '../context/AppContext';

export default function SimResult() {
  const { simResult: r, go, reset, t } = useApp();
  if (!r) return <button className="btn btn-primary" onClick={() => go('sim')}>{t('simr.start')}</button>;
  const time = t('simr.fmt', { m: Math.floor(r.secondsUsed / 60), s: r.secondsUsed % 60 });

  return (
    <section className="space-y-4 text-center">
      <div aria-hidden="true" className="text-6xl">{r.solved ? '🎉' : '💪'}</div>
      <h2 className="text-2xl font-extrabold">{r.solved ? t('simr.win') : t('simr.lose')}</h2>
      <p className="text-muted">{r.solved ? t('simr.winText') : t('simr.loseText')}</p>
      <dl className="card grid grid-cols-3 gap-2 text-center">
        <div><dt className="text-xs text-muted">{t('simr.correct')}</dt><dd className="text-xl font-bold" dir="ltr">{r.correct}/{r.total}</dd></div>
        <div><dt className="text-xs text-muted">{t('simr.time')}</dt><dd className="text-xl font-bold">{time}</dd></div>
        <div><dt className="text-xs text-muted">{t('simr.wrong')}</dt><dd className="text-xl font-bold">{r.wrongChecks}</dd></div>
      </dl>
      <div className="grid gap-2 sm:grid-cols-2">
        <button className="btn btn-primary" onClick={() => go('sim')}>{t('simr.again')}</button>
        <button className="btn btn-ghost" onClick={() => go('career', { id: 'software' })}>{t('simr.about')}</button>
        <button className="btn btn-ghost" onClick={() => go('report')}>{t('simr.report')}</button>
        <button className="btn btn-ghost" onClick={() => reset('home')}>{t('simr.home')}</button>
      </div>
    </section>
  );
}
