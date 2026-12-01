import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useCognitiveLoad } from '../hooks/useCognitiveLoad';
import { validate, passwordRules } from '../utils/validation';
import Field from '../components/Field';
import FocusBanner from '../components/FocusBanner';
import PasswordChecklist from '../components/PasswordChecklist';

export default function Signup() {
  const { go, reset, registerUser, setThemeGender, t } = useApp();
  const cog = useCognitiveLoad('signup');
  const [f, setF] = useState({ name: '', gender: '', age: '', password: '' });
  const [errors, setErrors] = useState({}); // values are translation keys

  const set = (k, v) => {
    setF((p) => ({ ...p, [k]: v }));
    // Real-time recovery: once an error was shown, re-validate while typing so it clears as soon as fixed.
    if (errors[k]) setErrors((e) => ({ ...e, [k]: validate[k](v) }));
  };

  const blurCheck = (k) => (v) => {
    const msg = validate[k](v);
    setErrors((e) => ({ ...e, [k]: msg }));
    if (msg && v !== '') cog.recordError(k, msg);
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    Object.keys(f).forEach((k) => {
      const m = validate[k](f[k]);
      if (m) errs[k] = m;
    });
    setErrors(errs);
    const firstKey = Object.keys(errs)[0];
    if (firstKey) {
      cog.recordError(firstKey, errs[firstKey]); // one failed attempt per submit
      document.getElementById(`field-${firstKey}`)?.focus();
      return;
    }
    registerUser({ name: f.name.trim(), gender: f.gender, age: Number(f.age), password: f.password });
    reset('home');
  };

  const genderDim = cog.focusMode && cog.focusTarget && cog.focusTarget !== 'gender';
  const genderHint = cog.hesitatingField === 'gender' || (errors.gender && cog.attempts.gender > 0);

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      {!cog.focusMode && (
        <div className="card flex items-center gap-3 bg-soft">
          <span aria-hidden="true" className="text-3xl">✨</span>
          <p className="text-sm">{t('signup.intro')}</p>
        </div>
      )}
      {cog.focusMode && <FocusBanner onExit={cog.dismissFocus} />}

      <Field name="name" label={t('signup.name')} value={f.name} cog={cog} error={errors.name} autoComplete="given-name" hint="hint.name"
        onChange={(v) => set('name', v)} onBlurValidate={blurCheck('name')} />

      <fieldset className={`transition-opacity duration-300 ${genderDim ? 'opacity-40' : ''}`} aria-describedby={errors.gender ? 'gender-err' : undefined}>
        <legend className="mb-1 text-sm font-semibold">{t('signup.gender')}</legend>
        <div className="grid grid-cols-2 gap-3">
          {[
            { v: 'male', label: t('signup.boy'), icon: '👦' },
            { v: 'female', label: t('signup.girl'), icon: '👧' },
          ].map((o) => (
            <label
              key={o.v}
              className={`flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 p-3 font-semibold transition focus-within:outline focus-within:outline-4 focus-within:outline-brand ${f.gender === o.v ? 'border-brand bg-soft' : 'border-line'}`}
            >
              <input
                type="radio" name="gender" value={o.v} checked={f.gender === o.v} className="sr-only"
                {...cog.fieldProps('gender')}
                onChange={() => { cog.activity('gender'); set('gender', o.v); setThemeGender(o.v); }}
              />
              <span aria-hidden="true">{o.icon}</span> {o.label}
              {f.gender === o.v && <span aria-hidden="true">✓</span>}
            </label>
          ))}
        </div>
        {errors.gender && <p id="gender-err" role="alert" className="mt-1 text-sm font-medium text-danger">⚠ {t(errors.gender)}</p>}
        {genderHint && <div role="note" className="mt-2 animate-pop rounded-xl border border-brand bg-soft p-3 text-sm">💡 <strong>{t('needHand')} </strong>{t('hint.gender')}</div>}
      </fieldset>

      <Field name="age" label={t('signup.age')} inputMode="numeric" value={f.age} cog={cog} error={errors.age} hint="hint.age"
        onChange={(v) => set('age', v.replace(/[^\d]/g, ''))} onBlurValidate={blurCheck('age')} placeholder={t('signup.agePh')} />

      <Field name="password" label={t('signup.pass')} type="password" autoComplete="new-password" value={f.password} cog={cog}
        error={errors.password} hint="hint.password" onChange={(v) => set('password', v)} onBlurValidate={blurCheck('password')}>
        <PasswordChecklist password={f.password} />
      </Field>

      <button type="submit" className="btn btn-primary w-full">
        {t('signup.submit')} {passwordRules(f.password).every((r) => r.ok) && <span aria-hidden="true">✓</span>}
      </button>

      {!cog.focusMode && (
        <p className="text-center text-sm">
          {t('signup.have')}{' '}
          <button type="button" className="font-semibold text-brand underline" onClick={() => go('login')}>{t('login.submit')}</button>
        </p>
      )}
    </form>
  );
}
