import { useState } from 'react';
import Sky from './components/sky/Sky.jsx';
import WelcomePage from './pages/WelcomePage.jsx';
import WallPage from './pages/WallPage.jsx';

export default function App() {
  const [screen, setScreen] = useState('welcome');

  const [theme, setTheme] = useState(
    () => localStorage.getItem('caelum-theme') || 'day'
  );

  const toggleTheme = () => {
    setTheme((current) => {
      const next = current === 'day' ? 'night' : 'day';
      localStorage.setItem('caelum-theme', next);
      return next;
    });
  };

  return (
    <div className="app-shell" data-theme={theme}>
      <Sky theme={theme} />

      {screen === 'welcome' ? (
        <WelcomePage
          key="welcome"
          onEnter={() => setScreen('wall')}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      ) : (
        <WallPage
          key="wall"
          onBack={() => setScreen('welcome')}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      )}
    </div>
  );
}
