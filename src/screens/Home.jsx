import { useApp } from '../context/AppContext';

const TILES = [
  { to: 'quiz', icon: '📝' }, { to: 'sim', icon: '⏱️' }, { to: 'careers', icon: '🧭' },
  { to: 'chat', icon: '💬' }, { to: 'compare', icon: '⚖️' }, { to: 'favorites', icon: '❤️' },
];

export default function Home() {
  const { user, go, quizResult, t, getC } = useApp();
  const top = quizResult ? getC(quizResult.ranked[0].id) : null;

  return (
    <section className="space-y-5">
      <div className="card bg-brand text-onBrand">
        <p className="text-sm opacity-90">{t('home.hello')}</p>
        <h2 className="text-2xl font-extrabold">{user.name} 👋</h2>
        <p className="mt-1 text-sm opacity-90">
          {top ? t('home.top', { icon: top.icon, title: top.title }) : t('home.ready')}
        </p>
        <button
          className="mt-3 inline-flex min-h-[44px] items-center rounded-xl bg-card px-4 font-semibold text-fg focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-card"
          onClick={() => go(top ? 'results' : 'quiz')}
        >
          {top ? t('home.viewResults') : t('home.startQuiz')} {t('arrow.next')}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {TILES.map((x) => (
          <button key={x.to} onClick={() => go(x.to)} className="card text-start transition hover:-translate-y-0.5 hover:border-brand focus-visible:outline focus-visible:outline-4 focus-visible:outline-brand">
            <span aria-hidden="true" className="text-3xl">{x.icon}</span>
            <span className="mt-2 block font-bold">{t(`tile.${x.to}`)}</span>
            <span className="block text-sm text-muted">{t(`tile.${x.to}.t`)}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
