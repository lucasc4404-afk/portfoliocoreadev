import React from 'react';
import { FOCUS_PILLARS, PROFILE } from '../data/profileData';
import { buildPublicUrl } from '../utils/dataLoader';
import { PixelIcon } from './PixelIcons';
import './AboutPlayer.css';

export default function AboutPlayer() {
  return (
    <section id="sobre" className="section about" data-level="LEVEL 01">
      <div className="container">
        <header className="section-header reveal-header">
          <span className="level-tag">LEVEL 01</span>
          <h2 className="section-title">Sobre mim &amp; Foco</h2>
          <p className="section-subtitle">
            Ficha de jogador com perfil profissional, competências comportamentais e as três frentes em que concentro meus estudos.
          </p>
        </header>

        <div className="about__top-grid">
          {/* Avatar em pé na fase 01 */}
          <div className="about__avatar-card">
            <img
              src={buildPublicUrl('personagem.png')}
              alt="Avatar em pixel art de Lucas Correa"
              className="about__avatar pixel-img"
              width="302"
              height="1024"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Ficha do jogador em janela clássica */}
          <article className="retro-window about__sheet">
            <div className="retro-window__bar">
              <div className="retro-window__dots" aria-hidden="true">
                <span className="retro-window__dot retro-window__dot--red" />
                <span className="retro-window__dot retro-window__dot--amber" />
                <span className="retro-window__dot retro-window__dot--green" />
              </div>
              <span className="retro-window__title">ficha_do_jogador.sys</span>
            </div>

            <div className="retro-window__body">
              <dl className="player-stats">
                <div className="player-stats__row">
                  <dt>Nome</dt>
                  <dd>{PROFILE.nome}</dd>
                </div>
                <div className="player-stats__row">
                  <dt>Classe</dt>
                  <dd className="player-stats__class">{PROFILE.classe}</dd>
                </div>
                <div className="player-stats__row">
                  <dt>Cidade</dt>
                  <dd>{PROFILE.cidade}</dd>
                </div>
                <div className="player-stats__row">
                  <dt>Objetivo</dt>
                  <dd>
                    Primeira oportunidade em tecnologia (dev, engenharia de prompt ou jovem aprendiz)
                  </dd>
                </div>
              </dl>

              <div className="player-skills">
                <h3 className="player-skills__title">Competências</h3>
                <ul className="player-skills__list">
                  {PROFILE.competencias.map((skill) => (
                    <li key={skill} className="player-skills__chip">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </div>

        <div className="focus-block">
          <h3 className="focus-block__heading">No que estou focado</h3>
          <div className="focus-grid stagger-group">
            {FOCUS_PILLARS.map((pillar) => (
              <article key={pillar.id} className="focus-card stagger-item retro-window">
                <div className="retro-window__bar">
                  <span className="retro-window__title">{pillar.badge}</span>
                  <PixelIcon name={pillar.icon} size={20} />
                </div>
                <div className="retro-window__body">
                  <h4 className="focus-card__title">{pillar.titulo}</h4>
                  <p className="focus-card__desc">{pillar.descricao}</p>
                  <ul className="focus-card__tags">
                    {pillar.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
