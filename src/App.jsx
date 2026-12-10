import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { useGSAP } from '@gsap/react';

import Navbar, { NAV_LINKS } from './components/Navbar';
import Hero from './components/Hero';
import AboutPlayer from './components/AboutPlayer';
import ExperienceTimeline from './components/ExperienceTimeline';
import EducationJourney from './components/EducationJourney';
import FutureRoadmap from './components/FutureRoadmap';
import CoursesSection from './components/CoursesSection';
import CertificatesSection from './components/CertificatesSection';
import EventsTimeline from './components/EventsTimeline';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import { fetchJsonSafe } from './utils/dataLoader';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP);

export default function App() {
  const appRef = useRef(null);
  const progressRef = useRef(null);
  const transitionRef = useRef(null);
  const sweepRef = useRef(null);
  const hudRef = useRef(null);
  const navTimelineRef = useRef(null);

  const [activeLevel, setActiveLevel] = useState('INÍCIO');
  const [activeSection, setActiveSection] = useState('inicio');
  const [transitionLabel, setTransitionLabel] = useState('INÍCIO');
  const [futureData, setFutureData] = useState(null);
  const [certificates, setCertificates] = useState([]);
  const [events, setEvents] = useState([]);
  const [jsonReady, setJsonReady] = useState(false);
  const [projectsReady, setProjectsReady] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadEditableData() {
      const [futureRes, certRes, eventsRes] = await Promise.all([
        fetchJsonSafe('dados/futuro.json', {}),
        fetchJsonSafe('dados/certificados.json', { certificados: [] }),
        fetchJsonSafe('dados/eventos.json', { eventos: [] }),
      ]);

      if (!active) return;

      setFutureData(futureRes.data || {});
      setCertificates(
        Array.isArray(certRes.data?.certificados)
          ? certRes.data.certificados
          : []
      );
      setEvents(
        Array.isArray(eventsRes.data?.eventos) ? eventsRes.data.eventos : []
      );
      setJsonReady(true);
    }

    loadEditableData();
    return () => {
      active = false;
    };
  }, []);

  const handleProjectsLoaded = useCallback(() => {
    setProjectsReady(true);
  }, []);

  // Recalcula o ScrollTrigger após carregar os JSONs e os projetos do GitHub
  useEffect(() => {
    if (!jsonReady && !projectsReady) return undefined;
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(rafId);
  }, [jsonReady, projectsReady, certificates, events]);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Barra de progresso no topo (funciona em qualquer tamanho de tela)
      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: appRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.15,
          },
        });
      }

      // Indicador de LEVEL e link ativo do menu conforme rolagem
      const sections = gsap.utils.toArray('section[data-level]');
      sections.forEach((sec) => {
        const levelName = sec.getAttribute('data-level') || 'INÍCIO';
        const secId = sec.getAttribute('id') || 'inicio';
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => {
            setActiveLevel(levelName);
            setActiveSection(secId);
          },
          onEnterBack: () => {
            setActiveLevel(levelName);
            setActiveSection(secId);
          },
        });
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Flutuação leve do avatar em repouso (sem distorcer partes)
        gsap.to('.hero__avatar-wrap', {
          y: -8,
          duration: 2.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.to('.contact__avatar-wrap', {
          y: -7,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        // Flutuação individual e parallax dos ícones pixelados na abertura
        const badges = gsap.utils.toArray('.hero__floating-badge');
        badges.forEach((badge, index) => {
          const depth = Number(badge.getAttribute('data-depth')) || 18;

          gsap.to(badge, {
            y: index % 2 === 0 ? -9 : 9,
            duration: 2 + (index % 3) * 0.45,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: index * 0.14,
          });

          gsap.to(badge, {
            yPercent: -depth * 1.4,
            ease: 'none',
            scrollTrigger: {
              trigger: '.hero',
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        });

        // Parallax na abertura entre nome e console
        gsap.to('.hero__intro', {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to('.hero__console-col', {
          y: 26,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        // Movimento sutil do personagem ao rolar
        gsap.to('.about__avatar', {
          y: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });

        // Títulos das seções revelados de baixo para cima (repete ao subir/descer)
        gsap.utils.toArray('.reveal-header').forEach((header) => {
          gsap.fromTo(
            header,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: header,
                start: 'top 92%',
                end: 'bottom 8%',
                toggleActions: 'play reverse play reverse',
              },
            }
          );
        });

        // Grupos em cascata (foco e cursos)
        gsap.utils.toArray('.stagger-group').forEach((group) => {
          const items = group.querySelectorAll('.stagger-item');
          if (!items.length) return;

          gsap.fromTo(
            items,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.09,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: group,
                start: 'top 90%',
                end: 'bottom 10%',
                toggleActions: 'play reverse play reverse',
              },
            }
          );
        });

        // Linhas do tempo (trabalho e eventos) desenhadas com scrub e pontos acendendo
        gsap.utils.toArray('.timeline').forEach((timelineEl) => {
          const fill = timelineEl.querySelector('.timeline__fill');
          const items = timelineEl.querySelectorAll('.timeline__item');

          if (fill) {
            gsap.fromTo(
              fill,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: timelineEl,
                  start: 'top 76%',
                  end: 'bottom 62%',
                  scrub: true,
                },
              }
            );
          }

          items.forEach((item) => {
            const node = item.querySelector('.timeline__node');
            const card = item.querySelector('.retro-window');

            if (node) {
              ScrollTrigger.create({
                trigger: item,
                start: 'top 72%',
                end: 'bottom 20%',
                toggleClass: { targets: node, className: 'is-lit' },
              });
            }

            if (card) {
              gsap.fromTo(
                card,
                { x: -16, opacity: 0 },
                {
                  x: 0,
                  opacity: 1,
                  duration: 0.48,
                  ease: 'power2.out',
                  scrollTrigger: {
                    trigger: item,
                    start: 'top 90%',
                    end: 'bottom 10%',
                    toggleActions: 'play reverse play reverse',
                  },
                }
              );
            }
          });
        });

        // Contato surgindo com leve aumento de escala
        gsap.fromTo(
          '.contact__card',
          { scale: 0.94, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.contact',
              start: 'top 90%',
              end: 'bottom 10%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
      });

      // Jornada estudantil responsiva com gsap.matchMedia
      mm.add(
        '(min-width: 1024px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)',
        () => {
          const cards = gsap.utils.toArray('.education__card');
          if (!cards.length) return;

          const eduTl = gsap.timeline({
            scrollTrigger: {
              trigger: '.education',
              start: 'top 12%',
              end: '+=780',
              pin: true,
              scrub: 0.5,
              anticipatePin: 1,
            },
          });

          eduTl.fromTo(
            cards,
            { y: 36, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.35,
              duration: 0.6,
              ease: 'power2.out',
            }
          );
        }
      );

      mm.add(
        '(max-width: 1023px) and (prefers-reduced-motion: no-preference), (max-height: 679px) and (prefers-reduced-motion: no-preference)',
        () => {
          const cards = gsap.utils.toArray('.education__card');
          if (!cards.length) return;

          gsap.fromTo(
            cards,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.14,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: '.education__grid',
                start: 'top 90%',
                end: 'bottom 10%',
                toggleActions: 'play reverse play reverse',
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    { scope: appRef }
  );

  // Anima cards carregados dinamicamente (futuro, certificados e projetos)
  useGSAP(
    () => {
      if (!projectsReady && !jsonReady) return;
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const dynamicGroups = gsap.utils.toArray('.dynamic-stagger-group');
        dynamicGroups.forEach((group) => {
          const items = group.querySelectorAll('.stagger-item');
          if (!items.length) return;

          gsap.fromTo(
            items,
            { y: 22, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.48,
              stagger: 0.08,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: group,
                start: 'top 92%',
                end: 'bottom 10%',
                toggleActions: 'play reverse play reverse',
              },
            }
          );
        });
      });

      return () => mm.revert();
    },
    {
      scope: appRef,
      dependencies: [jsonReady, projectsReady],
      revertOnUpdate: true,
    }
  );

  // Navegação e transição GSAP ao clicar em qualquer item do menu ou CTA
  const navigateToSection = contextSafe((sectionId, options = {}) => {
    const targetEl = document.getElementById(sectionId);
    if (!targetEl) return;

    const navMeta = NAV_LINKS.find((item) => item.id === sectionId);
    const levelLabel = navMeta
      ? `${navMeta.level} // ${navMeta.label}`
      : sectionId.toUpperCase();

    setActiveSection(sectionId);
    if (navMeta) {
      setActiveLevel(navMeta.level);
    }
    setTransitionLabel(levelLabel);

    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', `#${sectionId}`);
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (navTimelineRef.current) {
      navTimelineRef.current.kill();
    }

    const scrollOffsetY = sectionId === 'inicio' ? 0 : 72;

    if (prefersReduced) {
      gsap.set(window, {
        scrollTo: { y: targetEl, offsetY: scrollOffsetY },
      });
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        ScrollTrigger.refresh();
      },
    });
    navTimelineRef.current = tl;

    // 1) Abertura rápida da transição HUD de fase
    if (transitionRef.current && sweepRef.current && hudRef.current) {
      tl.set(transitionRef.current, { autoAlpha: 1 })
        .fromTo(
          sweepRef.current,
          { xPercent: -100 },
          { xPercent: 100, duration: 0.52, ease: 'power2.inOut' },
          0
        )
        .fromTo(
          hudRef.current,
          { scale: 0.88, opacity: 0, y: 8 },
          { scale: 1, opacity: 1, y: 0, duration: 0.22, ease: 'back.out(1.6)' },
          0.04
        );
    }

    // 2) Scroll suave controlado por GSAP ScrollToPlugin até a seção
    tl.to(
      window,
      {
        scrollTo: { y: targetEl, offsetY: scrollOffsetY, autoKill: true },
        duration: 0.85,
        ease: 'power3.inOut',
      },
      0.08
    );

    // 3) Encerramento da transição HUD quando chega na seção
    if (transitionRef.current && hudRef.current) {
      tl.to(
        hudRef.current,
        { scale: 0.94, opacity: 0, y: -8, duration: 0.22, ease: 'power2.in' },
        0.58
      ).set(transitionRef.current, { autoAlpha: 0 }, 0.82);
    }

    // 4) Efeito de chegada na seção de destino
    const levelBadge = targetEl.querySelector('.level-tag, .hero__game-year');
    if (levelBadge) {
      tl.fromTo(
        levelBadge,
        { scale: 1.14, opacity: 0.7 },
        { scale: 1, opacity: 1, duration: 0.42, ease: 'back.out(1.8)' },
        0.72
      );
    }

    if (options.isStart) {
      tl.fromTo(
        '.about__avatar',
        { y: 26, scale: 0.9, opacity: 0.4 },
        { y: 0, scale: 1, opacity: 1, duration: 0.65, ease: 'back.out(1.5)' },
        0.65
      );
    }
  });

  return (
    <div ref={appRef} className="app-shell">
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo principal
      </a>

      {/* Overlay leve da transição de fase ao navegar pelo menu */}
      <div
        ref={transitionRef}
        className="stage-transition"
        aria-hidden="true"
      >
        <div ref={sweepRef} className="stage-transition__sweep" />
        <div ref={hudRef} className="stage-transition__hud">
          <span className="stage-transition__dot" />
          <span>{transitionLabel}</span>
        </div>
      </div>

      <Navbar
        activeLevel={activeLevel}
        activeSection={activeSection}
        onNavigate={navigateToSection}
        progressRef={progressRef}
      />

      <main id="conteudo-principal">
        <Hero onNavigate={navigateToSection} />
        <AboutPlayer />
        <ExperienceTimeline />
        <EducationJourney />
        <FutureRoadmap data={futureData} />
        <CoursesSection />
        <CertificatesSection items={certificates} />
        <EventsTimeline items={events} />
        <ProjectsSection onLoaded={handleProjectsLoaded} />
        <ContactSection onNavigate={navigateToSection} />
      </main>
    </div>
  );
}
