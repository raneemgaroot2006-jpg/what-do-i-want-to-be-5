import { useApp } from '../context/AppContext';

export default function Welcome() {
  const { go, t } = useApp();
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <div aria-hidden="true" className="mb-6 flex h-28 w-28 items-center justify-center rounded-3xl bg-brand text-6xl shadow-lg">🎓</div>
      <h2 className="text-3xl font-extrabold">{t('app.name')}</h2>
      <p className="mt-3 max-w-sm text-muted">{t('welcome.tag')}</p>
      <div className="mt-8 flex w-full max-w-xs flex-col gap-3">
        <button className="btn btn-primary" onClick={() => go('login')}>{t('welcome.login')}</button>
        <button className="btn btn-ghost" onClick={() => go('signup')}>{t('welcome.signup')}</button>
      </div>
    </section>
  );
}
