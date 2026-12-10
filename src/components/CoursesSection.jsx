import React from 'react';
import { COURSE_GROUPS } from '../data/profileData';
import { PixelIcon } from './PixelIcons';
import './CoursesSection.css';

export default function CoursesSection() {
  return (
    <section id="cursos" className="section courses" data-level="LEVEL 05">
      <div className="container">
        <header className="section-header reveal-header">
          <span className="level-tag">LEVEL 05</span>
          <h2 className="section-title">Cursos</h2>
          <p className="section-subtitle">
            Formações complementares organizadas por instituição, cobrindo IA generativa, IoT, redes, cibersegurança e rotinas administrativas.
          </p>
        </header>

        <div className="courses__groups stagger-group">
          {COURSE_GROUPS.map((group) => {
            const orderedCourses = [...group.cursos].sort((a, b) =>
              b.sortKey.localeCompare(a.sortKey)
            );

            return (
              <article key={group.id} className="courses__group retro-window stagger-item">
                <div className="retro-window__bar">
                  <div className="retro-window__title-wrap">
                    <PixelIcon name={group.icon} size={18} />
                    <h3 className="courses__institution">{group.instituicao}</h3>
                  </div>
                  <span className="courses__count">
                    {orderedCourses.length}{' '}
                    {orderedCourses.length === 1 ? 'curso' : 'cursos'}
                  </span>
                </div>

                <div className="retro-window__body">
                  <ul className="courses__list">
                    {orderedCourses.map((course) => (
                      <li key={course.nome} className="courses__item">
                        <span className="courses__name">{course.nome}</span>
                        <span className="courses__period">{course.periodo}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
