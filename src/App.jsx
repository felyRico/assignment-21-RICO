import { GlobalProvider } from './GlobalProvider';
import { Header } from './Header';
import { Content } from './Content';
import { Footer } from './Footer';
import { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

function Layout() {
  const { theme } = useContext(ThemeContext);

  const styles = {
    backgroundColor: theme === 'light' ? '#ffffff' : '#000000',
    color: theme === 'light' ? '#000000' : '#ffffff',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    padding: '2rem',
    fontFamily: 'sans-serif',
  };

  return (
    <div style={styles}>
      <Header />
      <Content />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <GlobalProvider>
      <Layout />
    </GlobalProvider>
  );
}
