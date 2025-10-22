import { useContext } from 'react';
import { ThemeContext } from './ThemeContext';
import { LanguageContext } from './LanguageContext';

export function Header() {
  const { toggleTheme } = useContext(ThemeContext);
  const { toggleLanguage } = useContext(LanguageContext);

  return (
    <header style={{ width: '100%', display: 'flex', gap: '0.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
      <h1 style={{ margin: 0 }}>My App</h1>

      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button onClick={toggleTheme} aria-label="Toggle Theme">Toggle Theme</button>
        <button onClick={toggleLanguage} aria-label="Change Language">Change Language</button>
      </div>
    </header>
  );
}