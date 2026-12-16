import { useCallback, useEffect, useState } from 'react';
import Header from './ui/Header.jsx';
import Home from './content/Home.jsx';
import About from './content/About.jsx';
import Projects from './content/Projects.jsx';
import Experience from './content/Experience.jsx';
import Skills from './content/Skills.jsx';
import Education from './content/Education.jsx';
import Contact from './content/Contact.jsx';
import { SECTIONS } from './sections.js';

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeSection, setActiveSection] = useState('top');
  const [highlightedProject, setHighlightedProject] = useState(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  // Track active section while scrolling for header nav highlighting
  useEffect(() => {
    const ids = ['top', ...SECTIONS.map((s) => s.id)];
    const getActive = () => {
      const offset = 140;
      let current = 'top';
      for (const id of ids) {
        const el = document.getElementById(id === 'top' ? 'top' : `sec-${id}`);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    getActive();
    window.addEventListener('scroll', getActive, { passive: true });
    return () => window.removeEventListener('scroll', getActive);
  }, []);

  const navigateTo = useCallback((sectionId, projectId = null) => {
    const targetEl =
      sectionId === 'top'
        ? document.getElementById('top')
        : document.getElementById(projectId || `sec-${sectionId}`);

    if (projectId) {
      setHighlightedProject(projectId);
      setTimeout(() => setHighlightedProject(null), 2200);
    }

    if (targetEl) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      targetEl.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }

    const hash = sectionId === 'top' ? window.location.pathname : `#${sectionId}`;
    history.replaceState(null, '', hash);
    setActiveSection(sectionId);
  }, []);

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header
        activeSection={activeSection}
        onNavigate={navigateTo}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main" className="main">
        <Home onNavigate={navigateTo} />
        <About />
        <Projects highlightedProject={highlightedProject} />
        <Experience onNavigate={navigateTo} />
        <Skills />
        <Education />
        <Contact />
      </main>
    </div>
  );
}
