import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useTaskDwell } from '../hooks/useCognitiveLoad';
import { QUESTIONS, scoreQuiz } from '../data/quiz';
import { CAREERS } from '../data/careers';
import FocusBanner from '../components/FocusBanner';

export default function Quiz() {
  const { go, reset, setQuizResult, t, lang } = useApp();
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showAll, setShowAll] = useState(false);

  const q = QUESTIONS[i];
  const { hesitating, ping } = useTaskDwell(`quiz-${q.id}`, `Question ${i + 1}`);
  const txt = (o) => (lang === 'ar' ? o.ar : o.label ?? o.text);

  // Hick's Law adaptation: after hesitation, narrow 4 options to the 2 broadest ones.
  const narrowed = hesitating && !showAll;
  const options = narrowed ? q.options.filter((o) => o.core) : q.options;
  const last = i === QUESTIONS.length - 1;

  const next = () => {
    if (last) {
      const ranked = scoreQuiz(answers, CAREERS);
      setQuizResult({ answers, ranked });
      reset('home');
      go('results');
    } else {
      setI(i + 1);
      setShowAll(false);
    }
  };

  return (
    <section className="space-y-4">
      {!narrowed && (
        <div
          role="progressbar" aria-label={t('quiz.progress', { n: Math.round((i / QUESTIONS.length) * 100) })}
          aria-valuemin={0} aria-valuemax={QUESTIONS.length} aria-valuenow={i} className="flex gap-1"
        >
          {QUESTIONS.map((x, k) => <span key={x.id} className={`h-2 flex-1 rounded-full ${k <= i ? 'bg-brand' : 'bg-line'}`} />)}
        </div>
      )}
      <p className="text-sm font-semibold text-muted">{t('quiz.qOf', { i: i + 1, n: QUESTIONS.length })}{!narrowed && <> · <span className="font-medium">{t(`quiz.enc${i}`)}</span></>}</p>

      {narrowed && <FocusBanner onExit={() => { setShowAll(true); ping(); }} />}
      {narrowed && <p role="status" className="text-sm">{t('quiz.narrow')}</p>}

      <fieldset>
        <legend className="mb-3 text-xl font-bold">{lang === 'ar' ? q.ar : q.text}</legend>
        <div className="space-y-3">
          {options.map((o) => {
            const on = answers[q.id] === o.id;
            return (
              <label key={o.id} className={`flex min-h-[56px] cursor-pointer items-center gap-3 rounded-xl border-2 p-3 transition focus-within:outline focus-within:outline-4 focus-within:outline-brand ${on ? 'border-brand bg-soft' : 'border-line'} ${narrowed ? 'text-lg' : ''}`}>
                <input type="radio" className="sr-only" name={q.id} value={o.id} checked={on}
                  onChange={() => { setAnswers({ ...answers, [q.id]: o.id }); ping(); }} />
                <span aria-hidden="true" className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${on ? 'border-brand bg-brand text-xs text-onBrand' : 'border-line'}`}>{on && '✓'}</span>
                {txt(o)}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="flex gap-3">
        {i > 0 && !narrowed && <button className="btn btn-ghost" onClick={() => { setI(i - 1); setShowAll(false); }}>{t('arrow.back')} {t('quiz.back')}</button>}
        <button className="btn btn-primary flex-1" disabled={!answers[q.id]} onClick={next}>
          {last ? t('quiz.see') : `${t('quiz.next')} ${t('arrow.next')}`}
        </button>
      </div>
    </section>
  );
}
