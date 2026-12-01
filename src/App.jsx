import { useApp } from './context/AppContext';
import Shell from './components/Shell';
import Welcome from './screens/Welcome';
import Login from './screens/Login';
import Signup from './screens/Signup';
import Home from './screens/Home';
import Careers from './screens/Careers';
import CareerDetail from './screens/CareerDetail';
import Quiz from './screens/Quiz';
import Results from './screens/Results';
import Sims from './screens/Sims';
import Simulation from './screens/Simulation';
import SimResult from './screens/SimResult';
import Chat from './screens/Chat';
import Compare from './screens/Compare';
import Favorites from './screens/Favorites';
import Profile from './screens/Profile';
import Report from './screens/Report';

const SCREENS = {
  welcome: Welcome, login: Login, signup: Signup, home: Home, careers: Careers, career: CareerDetail,
  quiz: Quiz, results: Results, sims: Sims, sim: Simulation, simResult: SimResult, chat: Chat,
  compare: Compare, favorites: Favorites, profile: Profile, report: Report,
};

export default function App() {
  const { screen, user } = useApp();
  const PUBLIC = ['welcome', 'login', 'signup'];
  // Guard: private screens need a user.
  const Current = SCREENS[!user && !PUBLIC.includes(screen.name) ? 'welcome' : screen.name] || Welcome;
  return (
    <Shell>
      <Current key={screen.name + JSON.stringify(screen.params)} params={screen.params} />
    </Shell>
  );
}
