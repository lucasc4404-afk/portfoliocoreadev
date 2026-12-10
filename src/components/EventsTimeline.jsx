import React, { useMemo } from 'react';
import {
  buildPublicUrl,
  formatDatePtBr,
  hasValue,
  sortByDateDesc,
} from '../utils/dataLoader';
import { PixelIcon } from './PixelIcons';
import './EventsTimeline.css';

export default function EventsTimeline({ items }) {
  const orderedEvents = useMemo(() => {
    const valid = Array.isArray(items)
      ? items.filter((item) => item && hasValue(item.nome))
      : [];
    return sortByDateDesc(valid, 'data');
  }, [items]);

  return (
    <section id="eventos" className="section events" data-level="LEVEL 07">
      <div className="container">
        <header className="section-header reveal-header">
          <span className="level-tag">LEVEL 07</span>
          <div className="events__header-row">
            <h2 className="section-title">Eventos Tech</h2>
            <span className="events__total">
              Total de eventos: {orderedEvents.length}
            </span>
          </div>
          <p className="section-subtitle">
            Encontros, palestras, feiras e eventos online de tecnologia, ordenados do mais recente para o mais antigo.
          </p>
        </header>

        {orderedEvents.length === 0 ? (
          <div className="empty-state-box">
            <span className="empty-state-box__badge">EM BREVE</span>
            <p className="empty-state-box__text">
              Participações em eventos de tecnologia serão registradas aqui em breve.
            </p>
          </div>
        ) : (
          <div className="timeline timeline--events">
            <div className="timeline__track" aria-hidden="true">
              <div className="timeline__fill" />
            </div>

            <ol className="timeline__list">
              {orderedEvents.map((ev, index) => (
                <li key={`${ev.nome}-${index}`} className="timeline__item">
                  <span className="timeline__node" aria-hidden="true" />
                  <article className="retro-window event-card">
                    <div className="retro-window__bar">
                      <span className="retro-window__title">
                        {[
                          hasValue(ev.data) ? formatDatePtBr(ev.data) : '',
                          hasValue(ev.local) ? ev.local : '',
                        ]
                          .filter(Boolean)
                          .join(' • ') || 'Evento Tech'}
                      </span>
                      <PixelIcon name="promptBubble" size={18} />
                    </div>

                    <div className="retro-window__body event-card__body">
                      <div className="event-card__content">
                        <h3 className="event-card__title">{ev.nome}</h3>

                        {hasValue(ev.aprendizado) && (
                          <p className="event-card__learning">{ev.aprendizado}</p>
                        )}

                        {hasValue(ev.link) && (
                          <a
                            href={ev.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn--ghost event-card__link"
                          >
                            Ver publicação / evento
                          </a>
                        )}
                      </div>

                      {hasValue(ev.foto) && (
                        <div className="event-card__photo-wrap">
                          <img
                            src={buildPublicUrl(ev.foto)}
                            alt={`Registro do evento ${ev.nome}`}
                            className="event-card__photo"
                            loading="lazy"
                          />
                        </div>
                      )}
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
