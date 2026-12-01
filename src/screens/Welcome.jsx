import { useApp } from '../context/AppContext';

const STEPS = [['📝', 'welcome.s1'], ['🧭', 'welcome.s2'], ['🧪', 'welcome.s3'], ['🎓', 'welcome.s4']];

export default function Welcome() {
  const { go, t } = useApp();
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <div aria-hidden="true" className="mb-6 flex h-28 w-28 items-center justify-center rounded-3xl bg-brand text-6xl shadow-lg">🎓</div>
      <h2 className="text-3xl font-extrabold">{t('app.name')}</h2>
      <p className="mt-3 max-w-sm text-muted">{t('welcome.tag')}</p>

      <div className="mt-6 w-full max-w-xs text-start">
        <h3 className="mb-2 text-sm font-bold text-muted">{t('welcome.how')}</h3>
        <ol className="space-y-2">
          {STEPS.map(([icon, key], i) => (
            <li key={key} className="flex items-center gap-3 text-sm">
              <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-soft">{icon}</span>
              <span><span className="font-bold">{i + 1}.</span> {t(key)}</span>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs text-muted">{t('welcome.time')}</p>
      </div>

      <div className="mt-8 flex w-full max-w-xs flex-col gap-3">
        <button className="btn btn-primary" onClick={() => go('signup')}>{t('welcome.signup')}</button>
        <button className="btn btn-ghost" onClick={() => go('login')}>{t('welcome.login')}</button>
      </div>
    </section>
  );
}
