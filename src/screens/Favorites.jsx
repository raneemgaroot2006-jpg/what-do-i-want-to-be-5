import { useApp } from '../context/AppContext';

export default function Favorites() {
  const { favorites, toggleFavorite, go, t, getC } = useApp();
  if (favorites.length === 0) {
    return (
      <div className="card space-y-3 text-center">
        <p className="text-4xl" aria-hidden="true">🤍</p>
        <p>{t('fav.empty')}</p>
        <button className="btn btn-primary" onClick={() => go('careers')}>{t('fav.explore')}</button>
      </div>
    );
  }
  return (
    <ul className="space-y-3">
      {favorites.map((id) => {
        const c = getC(id);
        if (!c) return null;
        return (
          <li key={id} className="card flex items-center gap-3">
            <button className="flex flex-1 items-center gap-3 text-start focus-visible:outline focus-visible:outline-4 focus-visible:outline-brand" onClick={() => go('career', { id })}>
              <span aria-hidden="true" className="text-3xl">{c.icon}</span>
              <span><span className="block font-bold">{c.title}</span><span className="block text-sm text-muted">{c.salary}</span></span>
            </button>
            <button className="btn btn-ghost !px-3" onClick={() => toggleFavorite(id)} aria-label={t('fav.remove', { title: c.title })}>✕</button>
          </li>
        );
      })}
    </ul>
  );
}
