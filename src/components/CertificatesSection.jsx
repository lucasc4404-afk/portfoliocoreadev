import React, { useEffect, useMemo, useState } from 'react';
import {
  buildPublicUrl,
  formatDatePtBr,
  hasValue,
  isPdfFile,
  sortByDateDesc,
} from '../utils/dataLoader';
import { PixelIcon } from './PixelIcons';
import './CertificatesSection.css';

export default function CertificatesSection({ items }) {
  const [selectedInstitution, setSelectedInstitution] = useState('Todas');
  const [activeCertificate, setActiveCertificate] = useState(null);

  const orderedItems = useMemo(() => {
    const valid = Array.isArray(items)
      ? items.filter((item) => item && hasValue(item.nome))
      : [];
    return sortByDateDesc(valid, 'data');
  }, [items]);

  const institutions = useMemo(() => {
    const unique = new Set();
    orderedItems.forEach((item) => {
      if (hasValue(item.instituicao)) {
        unique.add(item.instituicao.trim());
      }
    });
    return ['Todas', ...Array.from(unique)];
  }, [orderedItems]);

  const filteredItems = useMemo(() => {
    if (selectedInstitution === 'Todas') return orderedItems;
    return orderedItems.filter(
      (item) =>
        hasValue(item.instituicao) &&
        item.instituicao.trim() === selectedInstitution
    );
  }, [orderedItems, selectedInstitution]);

  useEffect(() => {
    if (!activeCertificate) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveCertificate(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCertificate]);

  return (
    <section id="certificados" className="section certificates" data-level="LEVEL 06">
      <div className="container">
        <header className="section-header reveal-header">
          <span className="level-tag">LEVEL 06</span>
          <h2 className="section-title">Certificados</h2>
          <p className="section-subtitle">
            Galeria de certificações verificáveis com visualização ampliada e filtro por instituição.
          </p>
        </header>

        {orderedItems.length === 0 ? (
          <div className="empty-state-box">
            <span className="empty-state-box__badge">EM BREVE</span>
            <p className="empty-state-box__text">
              Os certificados serão publicados aqui em breve.
            </p>
          </div>
        ) : (
          <>
            {institutions.length > 1 && (
              <div
                className="certificates__filters"
                role="group"
                aria-label="Filtrar certificados por instituição"
              >
                {institutions.map((inst) => (
                  <button
                    key={inst}
                    type="button"
                    className={`filter-btn ${selectedInstitution === inst ? 'is-active' : ''}`}
                    onClick={() => setSelectedInstitution(inst)}
                    aria-pressed={selectedInstitution === inst}
                  >
                    {inst}
                  </button>
                ))}
              </div>
            )}

            <div className="certificates__grid dynamic-stagger-group">
              {filteredItems.map((cert, index) => {
                const mediaPath = hasValue(cert.arquivo)
                  ? buildPublicUrl(cert.arquivo)
                  : '';
                const pdf = isPdfFile(mediaPath);

                return (
                  <article
                    key={`${cert.nome}-${index}`}
                    className="cert-card retro-window stagger-item"
                  >
                    <div className="retro-window__bar">
                      <span className="retro-window__title">
                        {hasValue(cert.instituicao)
                          ? cert.instituicao
                          : 'Certificado'}
                      </span>
                      <PixelIcon name="floppy" size={18} />
                    </div>

                    <div className="retro-window__body cert-card__body">
                      {mediaPath && !pdf && (
                        <button
                          type="button"
                          className="cert-card__preview-btn"
                          onClick={() => setActiveCertificate(cert)}
                          aria-label={`Ampliar certificado ${cert.nome}`}
                        >
                          <img
                            src={mediaPath}
                            alt={`Certificado ${cert.nome}`}
                            className="cert-card__thumb"
                            loading="lazy"
                          />
                        </button>
                      )}

                      {mediaPath && pdf && (
                        <button
                          type="button"
                          className="cert-card__pdf-box"
                          onClick={() => setActiveCertificate(cert)}
                        >
                          <PixelIcon name="folder" size={28} />
                          <span>Abrir PDF do certificado</span>
                        </button>
                      )}

                      <h3 className="cert-card__title">{cert.nome}</h3>

                      <div className="cert-card__meta">
                        {hasValue(cert.data) && (
                          <span>{formatDatePtBr(cert.data)}</span>
                        )}
                        {hasValue(cert.cargaHoraria) && (
                          <span>{cert.cargaHoraria}</span>
                        )}
                      </div>

                      <div className="cert-card__actions">
                        <button
                          type="button"
                          className="btn btn--ghost cert-card__btn"
                          onClick={() => setActiveCertificate(cert)}
                        >
                          Ampliar
                        </button>

                        {hasValue(cert.linkValidacao) && (
                          <a
                            href={cert.linkValidacao}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn--primary cert-card__btn"
                          >
                            Validar
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </div>

      {activeCertificate && (
        <div
          className="cert-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setActiveCertificate(null);
            }
          }}
        >
          <div className="cert-modal__dialog retro-window">
            <div className="retro-window__bar">
              <span id="cert-modal-title" className="retro-window__title">
                {activeCertificate.nome}
              </span>
              <button
                type="button"
                className="cert-modal__close"
                onClick={() => setActiveCertificate(null)}
                aria-label="Fechar visualização do certificado"
              >
                Fechar (Esc)
              </button>
            </div>

            <div className="retro-window__body cert-modal__body">
              <div className="cert-modal__info">
                {hasValue(activeCertificate.instituicao) && (
                  <span>{activeCertificate.instituicao}</span>
                )}
                {hasValue(activeCertificate.data) && (
                  <span>{formatDatePtBr(activeCertificate.data)}</span>
                )}
                {hasValue(activeCertificate.cargaHoraria) && (
                  <span>{activeCertificate.cargaHoraria}</span>
                )}
              </div>

              {hasValue(activeCertificate.arquivo) && (
                <div className="cert-modal__media">
                  {isPdfFile(activeCertificate.arquivo) ? (
                    <iframe
                      title={activeCertificate.nome}
                      src={buildPublicUrl(activeCertificate.arquivo)}
                      className="cert-modal__pdf"
                    />
                  ) : (
                    <img
                      src={buildPublicUrl(activeCertificate.arquivo)}
                      alt={`Certificado ${activeCertificate.nome}`}
                      className="cert-modal__img"
                    />
                  )}
                </div>
              )}

              <div className="cert-modal__footer">
                {hasValue(activeCertificate.arquivo) && (
                  <a
                    href={buildPublicUrl(activeCertificate.arquivo)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--ghost"
                  >
                    Abrir arquivo em nova aba
                  </a>
                )}
                {hasValue(activeCertificate.linkValidacao) && (
                  <a
                    href={activeCertificate.linkValidacao}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary"
                  >
                    Validar certificado
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
