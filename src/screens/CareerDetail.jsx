import { useApp } from '../context/AppContext';
import { simForCareer, tx } from '../data/simulations';

export default function CareerDetail({ params }) {
  const { go, favorites, toggleFavorite, t, getC, lang } = useApp();
  const c = getC(params.id);
  if (!c) return <p>{t('cd.notFound')}</p>;
  const fav = favorites.includes(c.id);
  const sim = simForCareer(c.id);

  const rows = [
    ['cd.salary', c.salary],
    ['cd.education', c.education],
    ['cd.outlook', c.outlook],
    ['cd.day', c.day],
  ];

  return (
    <article className="space-y-4">
      <div className="card flex items-center gap-4">
        <span aria-hidden="true" className="flex h-16 w-16 items-center justify-center rounded-2xl bg-soft text-4xl">{c.icon}</span>
        <div>
          <h2 className="text-2xl font-extrabold">{c.title}</h2>
          <p className="text-sm text-muted">{t(`cat.${c.category}`)}</p>
        </div>
      </div>

      <p>{c.summary}</p>

      <dl className="card space-y-3">
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt className="text-sm font-semibold text-muted">{t(k)}</dt>
            <dd>{v}</dd>
          </div>
        ))}
        <div>
          <dt className="text-sm font-semibold text-muted">{t('cd.difficulty')}</dt>
          <dd>
            <span aria-hidden="true">{'●'.repeat(c.difficulty)}{'○'.repeat(5 - c.difficulty)}</span>
            <span className="sr-only">{t('cd.outOf', { n: c.difficulty })}</span>
          </dd>
        </div>
      </dl>

      <div>
        <h3 className="mb-2 font-bold">{t('cd.skills')}</h3>
        <ul className="flex flex-wrap gap-2">
          {c.skills.map((s) => <li key={s} className="chip">{s}</li>)}
        </ul>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <button className="btn btn-ghost" onClick={() => toggleFavorite(c.id)} aria-pressed={fav}>{fav ? t('cd.saved') : t('cd.save')}</button>
        <button className="btn btn-primary" onClick={() => go('chat', { ask: t('chip.about', { title: c.title }) })}>{t('cd.ask')}</button>
        {sim && <button className="btn btn-ghost sm:col-span-2" onClick={() => go('sim', { id: sim.id })}>{t('cd.trySim', { title: tx(sim.title, lang) })}</button>}
      </div>
    </article>
  );
}
