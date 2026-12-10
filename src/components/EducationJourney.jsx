import React from 'react';
import { EDUCATION_STEPS } from '../data/profileData';
import { PixelIcon } from './PixelIcons';
import './EducationJourney.css';

export default function EducationJourney() {
  return (
    <section id="educacao" className="section education" data-level="LEVEL 03">
      <div className="container education__container">
        <header className="section-header reveal-header">
          <span className="level-tag">LEVEL 03</span>
          <h2 className="section-title">Jornada Estudantil</h2>
          <p className="section-subtitle">
            Três etapas da minha formação entre o ensino médio regular e a formação técnica em Internet das Coisas.
          </p>
        </header>

        <div className="education__grid">
          {EDUCATION_STEPS.map((step) => (
            <article key={step.id} className="education__card retro-window">
              <div className="retro-window__bar">
                <span className="retro-window__title">{step.etapa}</span>
                <PixelIcon name={step.icon} size={20} />
              </div>

              <div className="retro-window__body education__body">
                <span
                  className={`education__status ${
                    step.status === 'Cursando' ? 'is-progress' : 'is-done'
                  }`}
                >
                  {step.status}
                </span>

                <h3 className="education__title">{step.titulo}</h3>
                <p className="education__school">{step.instituicao}</p>
                <p className="education__detail">{step.detalhe}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
