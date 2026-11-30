import { useState } from 'react';
import Sky from './components/sky/Sky.jsx';
import WelcomePage from './pages/WelcomePage.jsx';
import WallPage from './pages/WallPage.jsx';

// Sky lives at the app level so its animations never restart on navigation.
export default function App() {
  const [screen, setScreen] = useState('welcome');
  return (
    <>
      <Sky />
      {screen === 'welcome' ? (
        <WelcomePage key="welcome" onEnter={() => setScreen('wall')} />
      ) : (
        <WallPage key="wall" onBack={() => setScreen('welcome')} />
      )}
    </>
  );
}
