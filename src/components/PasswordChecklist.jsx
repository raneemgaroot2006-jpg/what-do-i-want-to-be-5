import { useApp } from '../context/AppContext';
import { passwordRules } from '../utils/validation';

/** Live checklist: each rule turns green (✓) or red (✗) while typing. Not colour-only: icon + text. */
export default function PasswordChecklist({ password }) {
  const { t } = useApp();
  const rules = passwordRules(password);
  const met = rules.filter((r) => r.ok).length;
  const started = password.length > 0;

  return (
    <div className="mt-2 rounded-xl border border-line p-3" aria-live="polite">
      <p className="mb-1 text-sm font-semibold">{t('pw.title', { met, total: rules.length })}</p>
      <ul className="space-y-1 text-sm">
        {rules.map((r) => (
          <li key={r.id} className={`flex items-start gap-2 transition-colors ${r.ok ? 'text-ok' : started ? 'text-danger' : 'text-muted'}`}>
            <span aria-hidden="true" className="font-bold">{r.ok ? '✓' : started ? '✗' : '○'}</span>
            <span>
              {t(r.labelKey)}
              <span className="sr-only">{r.ok ? t('pw.met') : t('pw.unmet')}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
