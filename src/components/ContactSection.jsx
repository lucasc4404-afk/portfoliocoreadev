import React, { useState } from 'react';
import { PROFILE } from '../data/profileData';
import { buildPublicUrl } from '../utils/dataLoader';
import { GitHubIcon, LinkedInIcon, PixelIcon } from './PixelIcons';
import './ContactSection.css';

export default function ContactSection({ onNavigate }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const tempInput = document.createElement('input');
        tempInput.value = PROFILE.email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contato" className="section contact" data-level="FINAL">
      <div className="container">
        <div className="contact__card retro-window">
          <div className="retro-window__bar">
            <div className="retro-window__dots" aria-hidden="true">
              <span className="retro-window__dot retro-window__dot--red" />
              <span className="retro-window__dot retro-window__dot--amber" />
              <span className="retro-window__dot retro-window__dot--green" />
            </div>
            <span className="retro-window__title">stage_clear // contato.sh</span>
          </div>

          <div className="retro-window__body contact__layout">
            <div className="contact__content">
              <span className="level-tag">ENCERRAMENTO</span>
              <h2 className="contact__thanks">OBRIGADO</h2>
              <p className="contact__subtitle">
                Obrigado por visitar meu portfólio. Estou disponível para oportunidades como jovem aprendiz, estágio inicial ou posição júnior em desenvolvimento e engenharia de prompt.
              </p>

              <div className="contact__email-box">
                <span className="contact__email-label">E-mail direto:</span>
                <div className="contact__email-row">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="contact__email-text"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    className={`btn ${copied ? 'btn--primary' : 'btn--ghost'}`}
                    onClick={handleCopyEmail}
                  >
                    <PixelIcon name="cursor" size={16} />
                    <span>{copied ? 'E-mail copiado!' : 'Copiar e-mail'}</span>
                  </button>
                </div>
              </div>

              <div className="contact__links">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="btn btn--primary"
                >
                  Enviar e-mail
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost"
                >
                  <GitHubIcon size={18} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost"
                >
                  <LinkedInIcon size={18} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            <div className="contact__avatar-wrap">
              <img
                src={buildPublicUrl('personagem.png')}
                alt="Avatar em pixel art de Lucas Correa"
                className="contact__avatar pixel-img"
                width="302"
                height="1024"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>

        <footer className="site-footer">
          <p>
            © {new Date().getFullYear()} {PROFILE.nome} • {PROFILE.cidade}
          </p>
          <a
            href="#inicio"
            className="site-footer__top"
            onClick={(event) => {
              event.preventDefault();
              if (typeof onNavigate === 'function') {
                onNavigate('inicio');
              }
            }}
          >
            Voltar ao topo ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
