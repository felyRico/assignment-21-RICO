import { useContext } from 'react';
import { LanguageContext } from './LanguageContext';

export function Content() {
  const { language } = useContext(LanguageContext);

  return (
    <main style={{ textAlign: 'center' }}>
      {language === 'en' ? (
        <p style={{ fontSize: '1.25rem' }}>Welcome to My App</p>
      ) : (
        <p style={{ fontSize: '1.25rem' }}>Selamat Datang di Aplikasi Saya</p>
      )}
    </main>
  );
}
