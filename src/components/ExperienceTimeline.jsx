import React from 'react';
import { WORK_EXPERIENCE } from '../data/profileData';
import { PixelIcon } from './PixelIcons';
import './ExperienceTimeline.css';

export default function ExperienceTimeline() {
  return (
    <section id="experiencia" className="section experience" data-level="LEVEL 02">
      <div className="container">
        <header className="section-header reveal-header">
          <span className="level-tag">LEVEL 02</span>
          <h2 className="section-title">Jornada Profissional</h2>
          <p className="section-subtitle">
            Histórico de trabalho da experiência mais recente para a mais antiga, com vivência prática em atendimento, agilidade e trabalho em equipe.
          </p>
        </header>

        <div className="timeline timeline--work">
          <div className="timeline__track" aria-hidden="true">
            <div className="timeline__fill" />
          </div>

          <ol className="timeline__list">
            {WORK_EXPERIENCE.map((item) => (
              <li key={item.id} className="timeline__item">
                <span
                  className={`timeline__node ${item.atual ? 'is-current' : ''}`}
                  aria-hidden="true"
                />
                <article className="timeline__card retro-window">
                  <div className="retro-window__bar">
                    <span className="retro-window__title">
                      {item.periodo || 'Freelancer / Sem datas definidas'}
                    </span>
                    <PixelIcon name={item.icon} size={18} />
                  </div>
                  <div className="retro-window__body">
                    <div className="timeline__headline">
                      <h3 className="timeline__role">{item.cargo}</h3>
                      {item.atual && <span className="timeline__badge">Atual</span>}
                    </div>
                    {item.empresa && (
                      <p className="timeline__company">{item.empresa}</p>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
