import { useApp } from '../context/AppContext';
import Journey, { useJourney } from '../components/Journey';

const TILES = [
  { to: 'quiz', icon: '📝' }, { to: 'sims', icon: '🧪' }, { to: 'careers', icon: '🧭' },
  { to: 'chat', icon: '💬' }, { to: 'compare', icon: '⚖️' }, { to: 'favorites', icon: '❤️' },
];

export default function Home() {
  const { user, go, quizResult, t, getC } = useApp();
  const { current } = useJourney();
  const top = quizResult ? getC(quizResult.ranked[0].id) : null;

  // current: 1 = quiz next, 2 = see matches, 3 = try a simulation, 4 = see card, -1 = all done
  const stage = current === -1 ? 4 : Math.max(current - 1, 0);
  const cta = [
    { label: t('home.startQuiz'), to: 'quiz' },
    { label: t('home.cta1'), to: 'results' },
    { label: t('home.cta2'), to: 'sims' },
    { label: t('home.cta3'), to: 'report' },
    { label: t('home.cta4'), to: 'sims' },
  ][stage];

  return (
    <section className="space-y-5">
      <div className="card bg-brand text-onBrand">
        <p className="text-sm opacity-90">{t('home.hello')}</p>
        <h2 className="text-2xl font-extrabold">{user.name} 👋</h2>
        <p className="mt-1 text-sm opacity-90">{t(`home.msg${stage}`)}</p>
        {top && <p className="mt-1 text-sm font-semibold">{t('home.top', { icon: top.icon, title: top.title })}</p>}
        <button
          className="mt-3 inline-flex min-h-[44px] items-center rounded-xl bg-card px-4 font-semibold text-fg focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-card"
          onClick={() => go(cta.to)}
        >
          {cta.label} {t('arrow.next')}
        </button>
      </div>

      <Journey />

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
