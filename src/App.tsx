import {useCallback, useEffect, useState} from 'react';
import About from './components/About';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Education from './components/Education';
import Footer from './components/Footer';
import Home from './components/Home';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Skills from './components/Skills';
import {NAV_LINKS, PERSONAL_INFO} from './data/portfolioData';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark')
        ? 'dark'
        : 'light';
    }
    return 'dark';
  });

  const [activeSection, setActiveSection] = useState<string>('home');
  const [resumeAvailable, setResumeAvailable] = useState<boolean>(false);
  const [checkingResume, setCheckingResume] = useState<boolean>(false);

  const checkResumeAvailability = useCallback(async () => {
    setCheckingResume(true);
    try {
      const response = await fetch(PERSONAL_INFO.resumePdfPath, {
        method: 'HEAD',
        cache: 'no-store',
      });
      const contentType = response.headers.get('content-type') || '';
      setResumeAvailable(
        response.ok && contentType.toLowerCase().includes('application/pdf'),
      );
    } catch {
      setResumeAvailable(false);
    } finally {
      setCheckingResume(false);
    }
  }, []);

  useEffect(() => {
    checkResumeAvailability();
  }, [checkResumeAvailability]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors in restricted iframes
    }
  }, [theme]);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top),
          );
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.05, 0.2],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#070B16] dark:text-slate-100 transition-colors duration-200">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
      />
      <main>
        <Home resumeAvailable={resumeAvailable} />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Certifications />
        <Resume
          resumeAvailable={resumeAvailable}
          checkingResume={checkingResume}
          onRecheckResume={checkResumeAvailability}
        />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
