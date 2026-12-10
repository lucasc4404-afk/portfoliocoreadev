import React, { useEffect, useRef, useState } from 'react';
import { CONSOLE_QUESTIONS, HERO_FLOATING_ICONS, PROFILE } from '../data/profileData';
import { buildPublicUrl } from '../utils/dataLoader';
import { GitHubIcon, LinkedInIcon, PixelIcon } from './PixelIcons';
import './Hero.css';

export default function Hero({ onNavigate }) {
  const [selectedQuestion, setSelectedQuestion] = useState(CONSOLE_QUESTIONS[0]);
  const [typedAnswer, setTypedAnswer] = useState(CONSOLE_QUESTIONS[0].answer);
  const [isTyping, setIsTyping] = useState(false);
  const typingTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) {
        clearInterval(typingTimerRef.current);
      }
    };
  }, []);

  const handleSelectQuestion = (question) => {
    setSelectedQuestion(question);
    if (typingTimerRef.current) {
      clearInterval(typingTimerRef.current);
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setTypedAnswer(question.answer);
      setIsTyping(false);
      return;
    }

    const fullText = question.answer;
    let idx = 0;
    setTypedAnswer('');
    setIsTyping(true);

    typingTimerRef.current = setInterval(() => {
      idx += 2;
      if (idx >= fullText.length) {
        setTypedAnswer(fullText);
        setIsTyping(false);
        clearInterval(typingTimerRef.current);
        typingTimerRef.current = null;
      } else {
        setTypedAnswer(fullText.slice(0, idx));
      }
    }, 16);
  };

  return (
    <section id="inicio" className="hero" data-level="INÍCIO">
      <div className="container hero__grid">
        {/* Coluna 1: Abertura e CTAs */}
        <div className="hero__intro">
          <div className="hero__game-banner">
            <span className="hero__game-year">PORTFÓLIO 2026</span>
            <span className="hero__location">{PROFILE.cidade}</span>
          </div>

          <h1 className="hero__title">{PROFILE.nome}</h1>

          <p className="hero__subtitle">{PROFILE.apresentacao}</p>

          <p className="hero__objective">{PROFILE.objetivo}</p>

          <div className="hero__actions">
            <a
              href="#sobre"
              className="btn btn--primary btn--pixel hero__start-btn"
              onClick={(event) => {
                event.preventDefault();
                if (typeof onNavigate === 'function') {
                  onNavigate('sobre', { isStart: true });
                }
              }}
            >
              <PixelIcon name="gamepad" size={20} />
              <span>START</span>
            </a>

            <a
              href="#contato"
              className="btn btn--ghost"
              onClick={(event) => {
                event.preventDefault();
                if (typeof onNavigate === 'function') {
                  onNavigate('contato');
                }
              }}
            >
              Falar comigo
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
              aria-label="Abrir perfil do GitHub de Lucas Correa em nova aba"
            >
              <GitHubIcon size={18} />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
              aria-label="Abrir perfil do LinkedIn de Lucas Correa em nova aba"
            >
              <LinkedInIcon size={18} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Coluna 2: Personagem em destaque com ícones pixel flutuantes */}
        <div className="hero__stage">
          <div className="hero__character-arena">
            <div className="hero__floating-collage" aria-hidden="true">
              {HERO_FLOATING_ICONS.map((item) => (
                <div
                  key={item.name}
                  className="hero__floating-badge"
                  data-depth={item.depth}
                  style={{ left: item.x, top: item.y }}
                  title={item.label}
                >
                  <PixelIcon name={item.name} size={26} />
                </div>
              ))}
            </div>

            <div className="hero__avatar-wrap">
              <img
                src={buildPublicUrl('personagem.png')}
                alt="Avatar em pixel art de Lucas Correa"
                className="hero__avatar pixel-img"
                width="302"
                height="1024"
                fetchPriority="high"
                decoding="async"
              />
            </div>

            <div className="hero__platform" aria-hidden="true">
              <span className="hero__platform-label">PLAYER 01 // READY</span>
            </div>
          </div>
        </div>

        {/* Coluna 3 / Abaixo no mobile: Console Portátil Interativo */}
        <div className="hero__console-col">
          <div
            className="handheld-console"
            role="region"
            aria-label="Console interativo pergunte sobre mim"
          >
            <div className="handheld-console__top">
              <div className="handheld-console__leds" aria-hidden="true">
                <span className="led led--power" />
                <span className="led led--amber" />
              </div>
              <span className="handheld-console__model">LC-BOY // ASK-ME</span>
            </div>

            <div className="handheld-console__screen">
              <div className="handheld-console__prompt-line">
                <span className="prompt-arrow" aria-hidden="true">
                  &gt;
                </span>
                <span>{selectedQuestion.label}</span>
              </div>
              <p className="handheld-console__answer" aria-live="polite">
                {typedAnswer}
                {isTyping && <span className="typing-cursor" aria-hidden="true">_</span>}
              </p>
            </div>

            <div className="handheld-console__controls">
              <span className="handheld-console__hint">
                PERGUNTE SOBRE MIM:
              </span>
              <div className="handheld-console__buttons">
                {CONSOLE_QUESTIONS.map((q) => {
                  const active = selectedQuestion.id === q.id;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      className={`console-btn ${active ? 'is-active' : ''}`}
                      onClick={() => handleSelectQuestion(q)}
                      aria-pressed={active}
                    >
                      {q.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
