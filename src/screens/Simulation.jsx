import { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { useTaskDwell } from '../hooks/useCognitiveLoad';
import FocusBanner from '../components/FocusBanner';

const TOTAL_SECONDS = 180;
// Correct order is the array order; the screen shows a shuffled copy. Code stays LTR in both languages.
const LINES = [
  'def average(numbers):',
  '    total = 0',
  '    for n in numbers:',
  '        total += n',
  '    return total / len(numbers)',
];

const shuffle = () => {
  let arr;
  do {
    arr = LINES.map((_, i) => i).sort(() => Math.random() - 0.5);
  } while (arr.every((v, i) => v === i));
  return arr;
};
const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

export default function Simulation() {
  const { go, reset, setSimResult, reportError, t } = useApp();
  const [order, setOrder] = useState(shuffle);
  const [left, setLeft] = useState(TOTAL_SECONDS);
  const [wrong, setWrong] = useState(0);
  const [msg, setMsg] = useState('');
  const doneRef = useRef(false);
  const { hesitating, ping } = useTaskDwell('simulation', 'Code ordering');

  const firstWrong = useMemo(() => order.findIndex((v, i) => v !== i), [order]);
  const helping = wrong >= 2 || hesitating; // adaptive hint level

  const finish = (solved, wrongNow = wrong) => {
    if (doneRef.current) return;
    doneRef.current = true;
    const correct = order.filter((v, i) => v === i).length;
    setSimResult({ solved, correct, total: LINES.length, secondsUsed: TOTAL_SECONDS - left, wrongChecks: wrongNow });
    reset('home');
    go('simResult');
  };

  // Countdown
  useEffect(() => {
    const timer = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    if (left <= 0) finish(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left]);

  const move = (idx, dir) => {
    const j = idx + dir;
    if (j < 0 || j >= order.length) return;
    const next = [...order];
    [next[idx], next[j]] = [next[j], next[idx]];
    setOrder(next);
    setMsg(t(dir < 0 ? 'sim.movedUp' : 'sim.movedDown', { n: j + 1 }));
    ping();
  };

  const check = () => {
    ping();
    if (firstWrong === -1) return finish(true);
    const n = wrong + 1;
    setWrong(n);
    reportError('simulation', 'Code ordering', `Wrong order submitted (attempt ${n})`);
    setMsg(t('sim.notQuite', { c: order.filter((v, i) => v === i).length, t: LINES.length }));
  };

  // Screen readers get time updates only at key moments (a ticking live region would be noisy).
  const announce = [120, 60, 30, 10].includes(left) ? t('sim.left', { n: left }) : '';

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold">{t('sim.title')}</h2>
        <div role="timer" dir="ltr" aria-label={t('sim.timeLeft')} className={`rounded-xl border-2 px-3 py-1 font-mono text-xl font-bold ${left <= 30 ? 'border-danger text-danger' : 'border-brand'}`}>
          {fmt(Math.max(left, 0))}
        </div>
      </div>
      <p className="text-sm text-muted">{t('sim.desc')}</p>

      {helping && <FocusBanner onExit={() => { setWrong(0); ping(); }} />}
      {helping && (
        <p role="status" className="animate-pop rounded-xl border border-brand bg-soft p-3 text-sm">
          💡 <strong>{t('sim.hint')}</strong>{' '}
          {firstWrong === -1 ? t('sim.ok') : t('sim.should', { n: firstWrong + 1, hint: t(`sim.h${firstWrong}`) })}
        </p>
      )}

      <ol className="space-y-2" aria-label={t('sim.lines')}>
        {order.map((lineIdx, pos) => {
          const highlight = helping && pos === firstWrong;
          return (
            <li key={lineIdx} className={`flex items-center gap-2 rounded-xl border-2 p-2 transition ${highlight ? 'border-brand ring-4 ring-brand/30' : 'border-line'} ${helping && pos !== firstWrong ? 'opacity-60' : ''}`}>
              <span aria-hidden="true" className="w-5 text-center text-sm text-muted">{pos + 1}</span>
              <code dir="ltr" className="flex-1 overflow-x-auto whitespace-pre text-start font-mono text-sm">{LINES[lineIdx]}</code>
              <button className="btn btn-ghost !min-h-[40px] !px-3 !py-1" onClick={() => move(pos, -1)} disabled={pos === 0} aria-label={t('sim.moveUp', { n: pos + 1 })}>↑</button>
              <button className="btn btn-ghost !min-h-[40px] !px-3 !py-1" onClick={() => move(pos, 1)} disabled={pos === order.length - 1} aria-label={t('sim.moveDown', { n: pos + 1 })}>↓</button>
            </li>
          );
        })}
      </ol>

      <div aria-live="polite" role="status" className="min-h-[1.5rem] text-sm">{msg} {announce}</div>

      <div className="flex gap-3">
        <button className="btn btn-ghost" onClick={() => finish(false)}>{t('sim.giveUp')}</button>
        <button className="btn btn-primary flex-1" onClick={check}>{t('sim.check')}</button>
      </div>
    </section>
  );
}
