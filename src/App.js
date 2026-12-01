import { useEffect, useState } from 'react';
import { ThemeProvider } from 'styled-components';
import { darkTheme, lightTheme } from './utils/Themes';
import GlobalStyle from './styles/GlobalStyle';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SelectedWork from './components/SelectedWork';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectDetails from './components/ProjectDetails';

const STORAGE_KEY = 'jc-theme';

const getInitialMode = () => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch (e) { /* storage unavailable */ }
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) return 'light';
  return 'dark';
};

function App() {
  const [mode, setMode] = useState(getInitialMode);
  const [openModal, setOpenModal] = useState({ state: false, project: null });

  useEffect(() => {
    try { window.localStorage.setItem(STORAGE_KEY, mode); } catch (e) { /* storage unavailable */ }
    document.documentElement.style.colorScheme = mode;
  }, [mode]);

  const toggleMode = () => setMode((m) => (m === 'dark' ? 'light' : 'dark'));
  const openProject = (project) => setOpenModal({ state: true, project });

  return (
    <ThemeProvider theme={mode === 'dark' ? darkTheme : lightTheme}>
      <GlobalStyle />
      <Navbar mode={mode} onToggleMode={toggleMode} />
      <main>
        <HeroSection />
        <SelectedWork onOpen={openProject} />
        <Projects onOpen={openProject} />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
      {openModal.state && (
        <ProjectDetails openModal={openModal} setOpenModal={setOpenModal} />
      )}
    </ThemeProvider>
  );
}

export default App;
