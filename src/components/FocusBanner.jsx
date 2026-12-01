import { useApp } from '../context/AppContext';

/** Shown when the UI has simplified itself (Focus Mode). Always lets the user undo it. */
export default function FocusBanner({ onExit }) {
  const { t } = useApp();
  return (
    <div role="status" className="mb-4 flex animate-pop items-center justify-between gap-3 rounded-xl border border-brand bg-soft p-3 text-sm">
      <span>
        <span aria-hidden="true">🎯 </span>
        <strong>{t('focus.title')}</strong> {t('focus.text')}
      </span>
      <button type="button" onClick={onExit} className="btn btn-ghost !min-h-[36px] !px-3 !py-1 text-sm">
        {t('focus.showAll')}
      </button>
    </div>
  );
}
