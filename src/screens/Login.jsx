import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useCognitiveLoad } from '../hooks/useCognitiveLoad';
import Field from '../components/Field';
import FocusBanner from '../components/FocusBanner';

export default function Login() {
  const { go, reset, login, debug, t } = useApp();
  const cog = useCognitiveLoad('login');
  const [f, setF] = useState({ name: '', password: '' });
  const [formError, setFormError] = useState(''); // translation key
  const [errors, setErrors] = useState({}); // translation keys

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!f.name.trim()) errs.name = 'err.user';
    if (!f.password) errs.password = 'err.pass';
    setErrors(errs);
    const firstKey = Object.keys(errs)[0];
    if (firstKey) {
      cog.recordError(firstKey, errs[firstKey]);
      document.getElementById(`field-${firstKey}`)?.focus();
      return;
    }
    if (login(f.name, f.password)) {
      reset('home');
    } else {
      setFormError('err.wrong');
      cog.recordError('password', 'err.wrong');
      document.getElementById('field-password')?.focus();
    }
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-4" aria-describedby="login-error">
      {!cog.focusMode && <p className="text-muted">{t('login.intro')}</p>}
      {cog.focusMode && <FocusBanner onExit={cog.dismissFocus} />}

      {formError && (
        <p id="login-error" role="alert" className="rounded-xl border border-danger p-3 text-sm font-medium text-danger">
          ⚠ {t(formError)}
        </p>
      )}

      <Field
        name="name" label={t('login.user')} value={f.name} cog={cog} error={errors.name} autoComplete="username"
        hint="login.userHint"
        onChange={(v) => { setF({ ...f, name: v }); setErrors({ ...errors, name: '' }); setFormError(''); }}
      />
      <Field
        name="password" label={t('login.pass')} type="password" value={f.password} cog={cog} error={errors.password} autoComplete="current-password"
        hint="login.passHint"
        onChange={(v) => { setF({ ...f, password: v }); setErrors({ ...errors, password: '' }); }}
      />

      <button type="submit" className="btn btn-primary w-full">{t('login.submit')}</button>

      {!cog.focusMode && (
        <>
          <p className="text-center text-sm">
            {t('login.new')}{' '}
            <button type="button" className="font-semibold text-brand underline" onClick={() => go('signup')}>{t('login.create')}</button>
          </p>
          {debug && <p dir="auto" className="rounded-xl border border-dashed border-line p-3 text-center text-xs text-muted">{t('login.demo')}</p>}
        </>
      )}
    </form>
  );
}
