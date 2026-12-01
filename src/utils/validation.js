// Password rules required by the brief: > 8 chars, 1 uppercase, 1 special symbol.
// `labelKey` is translated by the component. validate.* return a translation KEY (or '' when valid).
export const passwordRules = (pw = '') => [
  { id: 'len', labelKey: 'pw.len', ok: pw.length > 8 },
  { id: 'upper', labelKey: 'pw.upper', ok: /[A-Z]/.test(pw) },
  { id: 'special', labelKey: 'pw.special', ok: /[^A-Za-z0-9\s؀-ۿ]/.test(pw) },
];

export const validate = {
  name: (v) => (v.trim().length < 2 ? 'err.name' : ''),
  gender: (v) => (v ? '' : 'err.gender'),
  age: (v) => {
    const n = Number(v);
    if (v === '' || Number.isNaN(n)) return 'err.ageNum';
    if (n < 10 || n > 25) return 'err.ageRange';
    return '';
  },
  password: (v) => (passwordRules(v).every((r) => r.ok) ? '' : 'err.password'),
};

export const safeGet = (key, fallback) => {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
};
export const safeSet = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable: app still works in memory */
  }
};
