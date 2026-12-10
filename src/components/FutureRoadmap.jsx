import React from 'react';
import { hasValue } from '../utils/dataLoader';
import { PixelIcon } from './PixelIcons';
import './FutureRoadmap.css';

const STATUS_META = {
  concluido: { label: 'Concluído', className: 'status--done' },
  em_andamento: { label: 'Em andamento', className: 'status--progress' },
  planejado: { label: 'Planejado', className: 'status--planned' },
};

export default function FutureRoadmap({ data }) {
  const safeData = data && typeof data === 'object' ? data : {};
  const roteiro = Array.isArray(safeData.roteiro) ? safeData.roteiro : [];

  const summaryItems = [
    { label: 'Faculdade pretendida', value: safeData.curso },
    { label: 'Onde estudar', value: safeData.ondeEstudar },
    { label: 'Início previsto', value: safeData.inicioPrevisto },
    { label: 'Área de atuação', value: safeData.areaAtuacao },
    { label: 'Estudando agora', value: safeData.estudandoAgora },
    { label: 'Idiomas', value: safeData.idiomas },
  ].filter((item) => hasValue(item.value));

  const metas = Array.isArray(safeData.metas12Meses)
    ? safeData.metas12Meses.filter(hasValue)
    : [];
  const interesses = Array.isArray(safeData.interesses)
    ? safeData.interesses.filter(hasValue)
    : [];
  const certificacoesDesejadas = Array.isArray(safeData.certificacoesDesejadas)
    ? safeData.certificacoesDesejadas.filter(hasValue)
    : [];

  return (
    <section id="futuro" className="section future" data-level="LEVEL 04">
      <div className="container">
        <header className="section-header reveal-header">
          <span className="level-tag">LEVEL 04</span>
          <h2 className="section-title">Futuro &amp; Metas</h2>
          <p className="section-subtitle">
            Roteiro de evolução acadêmica e técnica com status atuais e próximos objetivos.
          </p>
        </header>

        <div className="future__layout">
          {/* Painel de dados estruturados */}
          <article className="retro-window future__panel">
            <div className="retro-window__bar">
              <div className="retro-window__dots" aria-hidden="true">
                <span className="retro-window__dot retro-window__dot--red" />
                <span className="retro-window__dot retro-window__dot--amber" />
                <span className="retro-window__dot retro-window__dot--green" />
              </div>
              <span className="retro-window__title">roadmap_specs.json</span>
            </div>

            <div className="retro-window__body">
              {summaryItems.length > 0 && (
                <dl className="future__specs">
                  {summaryItems.map((item) => (
                    <div key={item.label} className="future__spec-row">
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {metas.length > 0 && (
                <div className="future__list-block">
                  <h3>Metas para 12 meses</h3>
                  <ul>
                    {metas.map((meta, idx) => (
                      <li key={`${meta}-${idx}`}>{meta}</li>
                    ))}
                  </ul>
                </div>
              )}

              {certificacoesDesejadas.length > 0 && (
                <div className="future__list-block">
                  <h3>Certificações desejadas</h3>
                  <ul>
                    {certificacoesDesejadas.map((cert, idx) => (
                      <li key={`${cert}-${idx}`}>{cert}</li>
                    ))}
                  </ul>
                </div>
              )}

              {interesses.length > 0 && (
                <div className="future__tags-block">
                  <h3>Interesses em tecnologia</h3>
                  <div className="future__tags">
                    {interesses.map((tag) => (
                      <span key={tag} className="future__tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </article>

          {/* Roteiro visual com estados */}
          <div className="future__roadmap dynamic-stagger-group">
            {roteiro.length === 0 ? (
              <div className="empty-state-box">
                <span className="empty-state-box__badge">EM BREVE</span>
                <p className="empty-state-box__text">
                  Novas metas e etapas do roteiro serão adicionadas aqui em breve.
                </p>
              </div>
            ) : (
              roteiro.map((step, index) => {
                const statusInfo =
                  STATUS_META[step.status] || STATUS_META.planejado;
                return (
                  <article
                    key={`${step.titulo}-${index}`}
                    className="roadmap-step stagger-item"
                  >
                    <div className="roadmap-step__top">
                      <span className={`roadmap-status ${statusInfo.className}`}>
                        {statusInfo.label}
                      </span>
                      <PixelIcon
                        name={
                          step.status === 'concluido'
                            ? 'shield'
                            : step.status === 'em_andamento'
                              ? 'terminal'
                              : 'gitBranch'
                        }
                        size={18}
                      />
                    </div>
                    <h3 className="roadmap-step__title">{step.titulo}</h3>
                    {hasValue(step.detalhe) && (
                      <p className="roadmap-step__detail">{step.detalhe}</p>
                    )}
                  </article>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
