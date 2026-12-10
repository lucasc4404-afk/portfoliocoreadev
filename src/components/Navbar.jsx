import React, { useEffect, useState } from 'react';
import './Navbar.css';

export const NAV_LINKS = [
  { id: 'inicio', label: 'Início', level: 'INÍCIO' },
  { id: 'sobre', label: 'Sobre', level: 'LEVEL 01' },
  { id: 'experiencia', label: 'Experiência', level: 'LEVEL 02' },
  { id: 'educacao', label: 'Formação', level: 'LEVEL 03' },
  { id: 'futuro', label: 'Futuro', level: 'LEVEL 04' },
  { id: 'cursos', label: 'Cursos', level: 'LEVEL 05' },
  { id: 'certificados', label: 'Certificados', level: 'LEVEL 06' },
  { id: 'eventos', label: 'Eventos', level: 'LEVEL 07' },
  { id: 'projetos', label: 'Projetos', level: 'LEVEL 08' },
  { id: 'contato', label: 'Contato', level: 'FINAL' },
];

export default function Navbar({
  activeLevel,
  activeSection,
  onNavigate,
  progressRef,
}) {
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

  const handleLinkClick = (event, id) => {
    event.preventDefault();
    setMenuOpen(false);
    if (typeof onNavigate === 'function') {
      onNavigate(id);
    }
  };

  return (
    <header className="navbar">
      <div className="scroll-progress" aria-hidden="true">
        <div ref={progressRef} className="scroll-progress__bar" />
      </div>

      <div className="container navbar__inner">
        <a
          href="#inicio"
          className="navbar__brand"
          onClick={(event) => handleLinkClick(event, 'inicio')}
        >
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
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`navbar__link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(event) => handleLinkClick(event, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
