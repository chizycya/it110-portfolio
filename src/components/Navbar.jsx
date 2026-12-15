
import React, { useState, useEffect, useRef } from 'react';
import { sections } from '../data';

export default function Navbar({ theme, toggle }) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        menuButton.current?.focus();
      }
    }

    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  return (
    <header>
      <nav className="wrap nav" aria-label="Main navigation">
        <a
          className="brand"
          href="#home"
          onClick={() => setOpen(false)}
        >
          JM | Portfolio
        </a>

        <div
          id="navigation"
          className={`navlinks ${open ? 'open' : ''}`}
        >
          {sections.map((section) => (
            <a
              key={section}
              href={`#${section.toLowerCase()}`}
              onClick={() => setOpen(false)}
            >
              {section}
            </a>
          ))}
        </div>

        <div className="actions">
          <button
            type="button"
            className="icon"
            onClick={toggle}
            aria-label={
              theme === 'dark'
                ? 'Switch to light mode'
                : 'Switch to dark mode'
            }
          >
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>

          <button
            type="button"
            ref={menuButton}
            className="icon hamburger"
            aria-expanded={open}
            aria-controls="navigation"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </nav>
    </header>
  );
}
