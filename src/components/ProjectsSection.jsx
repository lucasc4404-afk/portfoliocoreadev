import React, { useEffect, useState } from 'react';
import { PROFILE } from '../data/profileData';
import { GitHubIcon, PixelIcon } from './PixelIcons';
import './ProjectsSection.css';

export default function ProjectsSection({ onLoaded }) {
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let active = true;

    async function loadRepos() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=30`,
          {
            headers: {
              Accept: 'application/vnd.github+json',
            },
          }
        );

        if (!res.ok) {
          throw new Error('GitHub API unavailable');
        }

        const data = await res.json();
        if (!active) return;

        const ownRepos = Array.isArray(data)
          ? data.filter((repo) => repo && !repo.fork).slice(0, 6)
          : [];

        setRepos(ownRepos);
        setStatus(ownRepos.length > 0 ? 'ready' : 'empty');
      } catch {
        if (!active) return;
        setRepos([]);
        setStatus('error');
      } finally {
        if (active && typeof onLoaded === 'function') {
          onLoaded();
        }
      }
    }

    loadRepos();
    return () => {
      active = false;
    };
  }, [onLoaded]);

  return (
    <section id="projetos" className="section projects" data-level="LEVEL 08">
      <div className="container">
        <header className="section-header reveal-header">
          <span className="level-tag">LEVEL 08</span>
          <h2 className="section-title">Projetos</h2>
          <p className="section-subtitle">
            Repositórios públicos carregados diretamente do meu GitHub (sem forks).
          </p>
        </header>

        {status === 'loading' && (
          <div className="projects__loading" role="status">
            <PixelIcon name="gitBranch" size={20} />
            <span>Buscando repositórios em github.com/{PROFILE.githubUsername}...</span>
          </div>
        )}

        {status === 'ready' && (
          <>
            <div className="projects__grid dynamic-stagger-group">
              {repos.map((repo) => (
                <article
                  key={repo.id}
                  className="project-card retro-window stagger-item"
                >
                  <div className="retro-window__bar">
                    <span className="retro-window__title">{repo.name}</span>
                    <PixelIcon name="braces" size={18} />
                  </div>

                  <div className="retro-window__body project-card__body">
                    <h3 className="project-card__title">{repo.name}</h3>

                    {repo.description && (
                      <p className="project-card__desc">{repo.description}</p>
                    )}

                    <div className="project-card__footer">
                      {repo.language && (
                        <span className="project-card__lang">
                          {repo.language}
                        </span>
                      )}

                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--ghost project-card__link"
                      >
                        <GitHubIcon size={16} />
                        <span>Abrir repositório</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="projects__more">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <GitHubIcon size={18} />
                <span>Ver perfil no GitHub</span>
              </a>
            </div>
          </>
        )}

        {(status === 'empty' || status === 'error') && (
          <div className="projects__fallback">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <GitHubIcon size={18} />
              <span>Acessar meu GitHub</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
