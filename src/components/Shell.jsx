import { useState } from 'react';
import { useApp } from '../context/AppContext';
import FrictionPanel from './FrictionPanel';
import HciModal from './HciModal';

const NAV = [
  { name: 'home', icon: '🏠' },
  { name: 'careers', icon: '🧭' },
  { name: 'chat', icon: '💬', label: 'advisor' },
  { name: 'profile', icon: '👤' },
];
const NO_NAV = ['welcome', 'login', 'signup', 'quiz', 'sim'];

export default function Shell({ children }) {
  const { screen, go, back, reset, user, highContrast, toggleContrast, panelOpen, setPanelOpen, log, notice, setNotice, setContrast, t, lang, setLang } = useApp();
  const { debug } = useApp();
  const [hciOpen, setHciOpen] = useState(false);
  const showNav = user && !NO_NAV.includes(screen.name);
  const canBack = screen.name !== 'welcome' && screen.name !== 'home';
  const title = screen.name === 'welcome' ? '' : t(`title.${screen.name}`);

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-brand focus:p-2 focus:text-onBrand">
        {t('skip')}
      </a>

      <header className="sticky top-0 z-30 flex print:hidden items-center gap-2 border-b border-line bg-bg/95 px-3 py-2 backdrop-blur">
        {canBack ? (
          <button className="btn btn-ghost !min-h-[40px] !px-3 !py-1" onClick={back} aria-label={t('back')}>{t('arrow.back')}</button>
        ) : (
          <span className="w-10" />
        )}
        <h1 className="flex-1 truncate text-lg font-bold">{title}</h1>

        <button
          className="btn btn-ghost !min-h-[40px] !px-3 !py-1 text-sm"
          onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
          lang={lang === 'ar' ? 'en' : 'ar'}
        >
          {t('lang.switch')}
        </button>
        <button
          className="btn btn-ghost !min-h-[40px] !px-3 !py-1 text-sm"
          onClick={toggleContrast}
          aria-pressed={highContrast}
          title={t('contrast')}
        >
          <span aria-hidden="true">◐</span>
          <span className="sr-only">{t('contrast.aria', { state: highContrast ? t('on') : t('off') })}</span>
        </button>
        {/* Evaluator tools: only rendered with ?debug=1 so students see a clean product UI */}
        {debug && (
          <>
            <button className="btn btn-ghost !min-h-[40px] !px-3 !py-1 text-sm" onClick={() => setHciOpen(true)} aria-haspopup="dialog">
              {t('hci.short')} <span className="hidden sm:inline">{t('hci.long')}</span>
            </button>
            <button
              className={`btn !min-h-[40px] !px-3 !py-1 text-sm ${panelOpen ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setPanelOpen(!panelOpen)}
              aria-pressed={panelOpen}
            >
              {t('log')}{log.length > 0 && <span className="rounded-full bg-brand px-1.5 text-xs text-onBrand">{log.length}</span>}
            </button>
          </>
        )}
      </header>

      {/* Announced to screen readers when the interface adapts by itself */}
      <div aria-live="polite" role="status">
        {notice && (
          <div className="mx-3 mt-3 flex animate-pop items-start justify-between gap-3 rounded-xl border-2 border-brand bg-soft p-3 text-sm">
            <span><span aria-hidden="true">◐ </span>{t(notice)}</span>
            <span className="flex shrink-0 gap-2">
              <button className="font-semibold underline" onClick={() => setContrast('off')}>{t('turnoff')}</button>
              <button className="font-semibold underline" onClick={() => setNotice('')}>{t('ok')}</button>
            </span>
          </div>
        )}
      </div>

      <main id="main" tabIndex={-1} className={`flex-1 px-4 py-5 ${showNav ? 'pb-24' : ''}`}>
        {children}
      </main>

      {showNav && (
        <nav aria-label={t('nav.aria')} className="fixed inset-x-0 bottom-0 z-30 mx-auto grid w-full max-w-2xl grid-cols-4 border-t border-line bg-card print:hidden">
          {NAV.map((n) => (
            <button
              key={n.name}
              onClick={() => (n.name === 'home' ? reset('home') : go(n.name))}
              aria-current={screen.name === n.name ? 'page' : undefined}
              className={`flex min-h-[56px] flex-col items-center justify-center text-xs font-semibold focus-visible:outline focus-visible:outline-4 focus-visible:outline-brand ${screen.name === n.name ? 'text-brand' : 'text-muted'}`}
            >
              <span aria-hidden="true" className="text-lg">{n.icon}</span>
              {t(`nav.${n.label || n.name}`)}
            </button>
          ))}
        </nav>
      )}

      {debug && <FrictionPanel />}
      {debug && <HciModal open={hciOpen} onClose={() => setHciOpen(false)} />}
    </div>
  );
}
