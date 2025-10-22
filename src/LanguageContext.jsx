import { createContext, useState, useMemo } from 'react';

export const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en'); // 'en' | 'id'
  const toggleLanguage = () => setLanguage((l) => (l === 'en' ? 'id' : 'en'));

  const value = useMemo(() => ({ language, toggleLanguage }), [language]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
