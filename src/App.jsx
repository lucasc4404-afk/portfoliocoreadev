import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import Navbar from './components/Navbar';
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

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function App() {
  const appRef = useRef(null);
  const progressRef = useRef(null);

  const [activeLevel, setActiveLevel] = useState('INÍCIO');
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

      // Indicador de LEVEL atual conforme rolagem
      const sections = gsap.utils.toArray('section[data-level]');
      sections.forEach((sec) => {
        const levelName = sec.getAttribute('data-level') || 'INÍCIO';
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => setActiveLevel(levelName),
          onEnterBack: () => setActiveLevel(levelName),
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

        // Parallax na abertura entre nome, avatar e console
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

        // Movimento sutil do personagem ao rolar nas seções onde aparece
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

        // Grupos em cascata (foco, roteiro, cursos)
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
    { scope: appRef, dependencies: [jsonReady, projectsReady], revertOnUpdate: true }
  );

  // Entrada do personagem ao clicar no botão START
  const handleStartClick = contextSafe(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    gsap.fromTo(
      '.about__avatar',
      { y: 24, scale: 0.92, opacity: 0.4 },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.75,
        delay: 0.2,
        ease: 'back.out(1.4)',
      }
    );
  });

  return (
    <div ref={appRef} className="app-shell">
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <Navbar activeLevel={activeLevel} progressRef={progressRef} />

      <main id="conteudo-principal">
        <Hero onStartClick={handleStartClick} />
        <AboutPlayer />
        <ExperienceTimeline />
        <EducationJourney />
        <FutureRoadmap data={futureData} />
        <CoursesSection />
        <CertificatesSection items={certificates} />
        <EventsTimeline items={events} />
        <ProjectsSection onLoaded={handleProjectsLoaded} />
        <ContactSection />
      </main>
    </div>
  );
}
