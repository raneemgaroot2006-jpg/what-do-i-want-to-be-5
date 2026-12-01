import { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { getReply, starterChips } from '../data/chat';

/** Canned-response advisor (English + Arabic): user messages trigger a simulated "typing" delay, then a keyword-matched reply. */
export default function Chat({ params }) {
  const { user, quizResult, t, lang, careers } = useApp();
  const ctx = { name: user?.name, top: quizResult?.ranked?.[0]?.id, t, careers, lang };

  const [msgs, setMsgs] = useState(() => {
    const first = {
      from: 'bot',
      text: t('chat.greet', { name: user?.name || '' }),
      chips: starterChips(t, careers),
    };
    return params?.ask ? [first, { from: 'user', text: params.ask }] : [first];
  });
  const [text, setText] = useState('');
  const endRef = useRef(null);

  const last = msgs[msgs.length - 1];
  const typing = last.from === 'user';

  // Reply effect: safe under React StrictMode (cleanup cancels, re-run reschedules).
  useEffect(() => {
    if (!typing) return;
    const timer = setTimeout(() => {
      const r = getReply(last.text, ctx);
      setMsgs((m) => [...m, { from: 'bot', ...r }]);
    }, 700);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [msgs]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [msgs]);

  const send = (v0) => {
    const v = (v0 ?? text).trim();
    if (!v || typing) return;
    setMsgs((m) => [...m, { from: 'user', text: v }]);
    setText('');
  };

  return (
    <section className="flex flex-col gap-3 pb-2">
      <div role="log" aria-live="polite" aria-label={t('chat.convo')} className="space-y-3">
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            <p dir="auto" className={`max-w-[85%] animate-pop rounded-2xl px-4 py-2 ${m.from === 'user' ? 'rounded-ee-sm bg-brand text-onBrand' : 'rounded-es-sm border border-line bg-card'}`}>
              <span className="sr-only">{m.from === 'user' ? t('chat.you') : t('chat.advisor')}</span>
              {m.text}
            </p>
          </div>
        ))}
        {typing && <p className="text-sm text-muted">{t('chat.typing')}</p>}
      </div>

      {!typing && last.chips && (
        <div className="flex flex-wrap gap-2" aria-label={t('chat.quick')} role="group">
          {last.chips.map((c) => <button key={c} className="chip" onClick={() => send(c)}>{c}</button>)}
        </div>
      )}
      <div ref={endRef} />

      <form onSubmit={(e) => { e.preventDefault(); send(); }} className="sticky bottom-16 flex gap-2 bg-bg py-2">
        <label htmlFor="chat-input" className="sr-only">{t('chat.label')}</label>
        <input id="chat-input" dir="auto" className="input" placeholder={t('chat.ph')} value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn btn-primary" type="submit" disabled={!text.trim() || typing}>{t('chat.send')}</button>
      </form>
    </section>
  );
}
