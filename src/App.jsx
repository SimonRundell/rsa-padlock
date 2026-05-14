import { useState } from 'react';
import ModeSwitch from './components/ModeSwitch';
import TeachingMode from './components/teaching/TeachingMode';
import SimulationMode from './components/simulation/SimulationMode';

/**
 * Root component. Manages top-level mode and theme state.
 */
export default function App() {
  const [mode, setMode] = useState('teaching');
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-title-group">
          <h1>RSA Padlock</h1>
          <p className="app-subtitle">Asymmetric encryption and digital signatures — padlock metaphor</p>
        </div>
        <ModeSwitch mode={mode} onModeChange={setMode} />
        <button className="theme-toggle" onClick={toggleTheme} title="Toggle light/dark mode">
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </header>
      <main className="app-main">
        {mode === 'teaching' ? <TeachingMode /> : <SimulationMode />}
      </main>
      <footer className="app-footer">
        <p>Teaching tool for BTEC / T-Level Computing · Cryptography unit · Textbook RSA only — real RSA uses OAEP padding.</p>
      </footer>
    </div>
  );
}
