import { useContext } from 'react';
import { ThemeContext } from './ThemeContext';
import { LanguageContext } from './LanguageContext';

export function Footer() {
  const { theme } = useContext(ThemeContext);
  const { language } = useContext(LanguageContext);

  return (
    <footer style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
      <small>
        Current theme: <strong>{theme}</strong> — Language: <strong>{language}</strong>
      </small>
    </footer>
  );
}