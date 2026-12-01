import { useState } from 'react';
import { useApp } from '../context/AppContext';

const CATS = ['tech', 'health', 'business', 'creative', 'engineering', 'education'];

export default function Careers() {
  const { go, favorites, toggleFavorite, t, careers } = useApp();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');

  const list = careers.filter(
    (c) => (cat === 'all' || c.category === cat) && (c.title + c.summary).toLowerCase().includes(q.toLowerCase())
  );

  return (
    <section className="space-y-4">
      <div>
        <label htmlFor="career-search" className="sr-only">{t('careers.search')}</label>
        <input id="career-search" type="search" className="input" placeholder={t('careers.search')} value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label={t('careers.filter')}>
        {['all', ...CATS].map((k) => (
          <button key={k} onClick={() => setCat(k)} aria-pressed={cat === k} className={`chip ${cat === k ? 'chip-on' : ''}`}>
            {k === 'all' ? t('careers.all') : t(`cat.${k}`)}
          </button>
        ))}
      </div>

      <p className="text-sm text-muted" aria-live="polite">{t('careers.count', { n: list.length })}</p>

      <ul className="space-y-3">
        {list.map((c) => {
          const fav = favorites.includes(c.id);
          return (
            <li key={c.id} className="card flex items-center gap-3">
              <button className="flex flex-1 items-center gap-3 text-start focus-visible:outline focus-visible:outline-4 focus-visible:outline-brand" onClick={() => go('career', { id: c.id })}>
                <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-soft text-2xl">{c.icon}</span>
                <span>
                  <span className="block font-bold">{c.title}</span>
                  <span className="block text-sm text-muted">{t(`cat.${c.category}`)} · {c.outlook}</span>
                </span>
              </button>
              <button
                className="btn btn-ghost !min-h-[44px] !px-3"
                onClick={() => toggleFavorite(c.id)}
                aria-pressed={fav}
                aria-label={t(fav ? 'fav.remove' : 'fav.add', { title: c.title })}
              >
                {fav ? '❤️' : '🤍'}
              </button>
            </li>
          );
        })}
      </ul>
      {list.length === 0 && <p className="card text-center text-muted">{t('careers.none')}</p>}
    </section>
  );
}
