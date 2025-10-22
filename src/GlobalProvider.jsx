import { ThemeProvider } from './ThemeContext';
import { LanguageProvider } from './LanguageContext';

export function GlobalProvider({ children }) {
  return (
    <ThemeProvider>
      <LanguageProvider>{children}</LanguageProvider>
    </ThemeProvider>
  );
}
