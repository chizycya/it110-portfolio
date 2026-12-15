
import React, { useEffect, useState } from 'react';

import Navbar from './components/Navbar';
import Links from './components/Links';

import Home from './sections/Home';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Certifications from './sections/Certifications';
import Contact from './sections/Contact';

import { profile } from './data';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'dark'
        ? 'dark'
        : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem('theme', theme);
    } catch {
      // The theme still works if storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.section').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  function toggleTheme() {
    setTheme((current) =>
      current === 'dark' ? 'light' : 'dark'
    );
  }

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <Navbar theme={theme} toggle={toggleTheme} />

      <main id="main">
        <Home />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>

      <footer>
        <div className="wrap footer">
          <p>
            © {new Date().getFullYear()} {profile.name} · IT110
          </p>

          <Links />

          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
