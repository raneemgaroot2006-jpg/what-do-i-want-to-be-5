import { useApp } from '../context/AppContext';

export default function Profile() {
  const { user, debug, logout, contrastMode, setContrast, highContrast, counts, resetAdaptive, theme, go, t } = useApp();

  return (
    <section className="space-y-4">
      <div className="card flex items-center gap-4">
        <span aria-hidden="true" className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-3xl text-onBrand">{user.gender === 'female' ? '👧' : '👦'}</span>
        <div>
          <h2 className="text-xl font-bold">{user.name}</h2>
          <p className="text-sm text-muted">{t('prof.age', { n: user.age })} · {t(theme === 'purple' ? 'prof.purple' : 'prof.blue')}</p>
        </div>
      </div>

      <fieldset className="card">
        <legend className="px-1 font-bold">{t('prof.contrast')}</legend>
        <p className="mb-2 text-sm text-muted">{t('prof.contrastText')} <strong>{highContrast ? t('prof.hc') : t('prof.normal')}</strong>.</p>
        <div className="grid grid-cols-3 gap-2">
          {[['auto', 'prof.auto'], ['on', 'prof.alwaysOn'], ['off', 'prof.off']].map(([v, k]) => (
            <label key={v} className={`flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl border-2 text-sm font-semibold focus-within:outline focus-within:outline-4 focus-within:outline-brand ${contrastMode === v ? 'border-brand bg-soft' : 'border-line'}`}>
              <input type="radio" name="contrast" className="sr-only" checked={contrastMode === v} onChange={() => setContrast(v)} />
              {t(k)}{contrastMode === v && ' ✓'}
            </label>
          ))}
        </div>
      </fieldset>

      {debug && (
        <div className="card text-sm">
          <h3 className="mb-1 font-bold">{t('prof.status')}</h3>
          <p>{t('prof.errors', { n: counts.errors })} · {t('prof.hes', { n: counts.hesitations })}</p>
          <button className="btn btn-ghost mt-2 !min-h-[40px] text-sm" onClick={resetAdaptive}>{t('prof.reset')}</button>
        </div>
      )}

      <div className="grid gap-2 sm:grid-cols-2">
        <button className="btn btn-ghost" onClick={() => go('favorites')}>{t('prof.favs')}</button>
        <button className="btn btn-ghost" onClick={() => go('report')}>{t('prof.report')}</button>
      </div>
      <button className="btn btn-primary w-full" onClick={logout}>{t('prof.logout')}</button>
    </section>
  );
}
