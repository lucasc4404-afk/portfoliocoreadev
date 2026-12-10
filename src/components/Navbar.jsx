import React, { useEffect, useState } from 'react';
import './Navbar.css';

const NAV_LINKS = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'educacao', label: 'Formação' },
  { id: 'futuro', label: 'Futuro' },
  { id: 'cursos', label: 'Cursos' },
  { id: 'certificados', label: 'Certificados' },
  { id: 'eventos', label: 'Eventos' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'contato', label: 'Contato' },
];

export default function Navbar({ activeLevel, progressRef }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="scroll-progress" aria-hidden="true">
        <div ref={progressRef} className="scroll-progress__bar" />
      </div>

      <div className="container navbar__inner">
        <a href="#inicio" className="navbar__brand" onClick={handleLinkClick}>
          <span className="navbar__brand-mark" aria-hidden="true">
            LC
          </span>
          <span className="navbar__brand-text">Lucas Correa</span>
        </a>

        <div className="navbar__level-pill" aria-live="polite">
          <span className="navbar__level-dot" aria-hidden="true" />
          <span>{activeLevel}</span>
        </div>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="navbar__toggle-lines" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="navbar__toggle-label">{menuOpen ? 'Fechar' : 'Menu'}</span>
        </button>

        <nav
          id="nav-menu"
          className={`navbar__nav ${menuOpen ? 'is-open' : ''}`}
          aria-label="Navegação principal"
        >
          <ul className="navbar__list">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="navbar__link"
                  onClick={handleLinkClick}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
