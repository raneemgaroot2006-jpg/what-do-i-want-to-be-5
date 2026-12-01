import { useState } from 'react';
import { useApp } from '../context/AppContext';

/**
 * Accessible text field wired to useCognitiveLoad.
 *  - aria-invalid / aria-describedby / role="alert" for errors
 *  - supportive hint bubble appears on hesitation or after an error
 *  - dims itself when the user is in Focus Mode on another field
 * `error` and `hint` are translation KEYS.
 */
export default function Field({ name, label, type = 'text', value, onChange, cog, error, hint, inputMode, autoComplete, placeholder, onBlurValidate, children }) {
  const { t } = useApp();
  const [show, setShow] = useState(false);
  const id = `field-${name}`;
  const hintId = `${id}-hint`;
  const errId = `${id}-err`;
  const isPassword = type === 'password';

  const hesitating = cog.hesitatingField === name;
  const showHint = hint && (hesitating || (error && cog.attempts[name] > 0));
  const dim = cog.focusMode && cog.focusTarget && cog.focusTarget !== name;
  const describedBy = [error ? errId : null, showHint ? hintId : null, children ? `${id}-extra` : null].filter(Boolean).join(' ') || undefined;

  return (
    <div className={`transition-opacity duration-300 ${dim ? 'opacity-40' : 'opacity-100'}`}>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={isPassword && show ? 'text' : type}
          value={value}
          inputMode={inputMode}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={describedBy}
          // passwords / numbers are typed left-to-right even in Arabic UI
          dir={isPassword || inputMode === 'numeric' ? 'ltr' : undefined}
          className={`input ${error ? 'border-danger' : ''} ${hesitating ? 'ring-4 ring-brand/40 border-brand' : ''} ${isPassword ? 'pe-20' : ''}`}
          {...cog.fieldProps(name)}
          onChange={(e) => {
            cog.activity(name);
            onChange(e.target.value);
          }}
          onBlur={(e) => {
            cog.fieldProps(name).onBlur();
            onBlurValidate && onBlurValidate(e.target.value);
          }}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-pressed={show}
            className="absolute end-2 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-sm font-semibold text-brand focus-visible:outline focus-visible:outline-4 focus-visible:outline-brand"
          >
            {show ? t('hide') : t('show')}
          </button>
        )}
      </div>

      {error && (
        <p id={errId} role="alert" className="mt-1 flex gap-1 text-sm font-medium text-danger">
          <span aria-hidden="true">⚠</span> {t(error)}
        </p>
      )}

      {showHint && (
        <div id={hintId} role="note" className="mt-2 animate-pop rounded-xl border border-brand bg-soft p-3 text-sm">
          <span aria-hidden="true">💡 </span>
          <strong>{t('needHand')} </strong>
          {t(hint)}
        </div>
      )}

      {children && <div id={`${id}-extra`}>{children}</div>}
    </div>
  );
}
