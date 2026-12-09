import React from 'react';
import { ATTRIBUTION_CREDITS, CRAFTS, SOURCES_COPY } from '../data/journey';

export function SourcesDisclosure({ isOpen, onToggle, focusedCraftId = null }) {
  const orderedCrafts = focusedCraftId
    ? [
        ...CRAFTS.filter((c) => c.id === focusedCraftId),
        ...CRAFTS.filter((c) => c.id !== focusedCraftId)
      ]
    : CRAFTS;

  return (
    <section id="sources" className="sources-band" aria-labelledby="sources-control-heading">
      <div className="container grid-12">
        <div className="sources-col">
          <h2 id="sources-control-heading" className="sr-only">
            {SOURCES_COPY.heading}
          </h2>

          <button
            type="button"
            className="sources-toggle-btn"
            aria-expanded={isOpen}
            aria-controls="sources-panel"
            onClick={onToggle}
          >
            <span>{SOURCES_COPY.controlLabel}</span>
            <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
          </button>

          {isOpen && (
            <div id="sources-panel" className="sources-panel">
              <h3 className="sources-panel-heading">{SOURCES_COPY.heading}</h3>
              <p className="sources-panel-copy">{SOURCES_COPY.body}</p>

              <div className="sources-columns">
                {orderedCrafts.map((craft) => (
                  <div
                    key={craft.id}
                    className={`sources-group${craft.id === focusedCraftId ? ' is-focused' : ''}`}
                  >
                    <h4>
                      {craft.number} — {craft.name}
                    </h4>
                    <p className="sources-image-note">{craft.image.caption}</p>
                    <ul>
                      {craft.sources.map((link) => (
                        <li key={link.url}>
                          <a href={link.url} target="_blank" rel="noopener noreferrer">
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="attribution-block">
                <h4 className="attribution-heading">Editorial &amp; museum image credits</h4>
                <div className="sources-columns">
                  {ATTRIBUTION_CREDITS.map((credit) => (
                    <div key={credit.title} className="sources-group">
                      <h5>{credit.title}</h5>
                      <p className="sources-image-note">
                        Photograph: {credit.photographer} ·{' '}
                        <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">
                          {credit.licenseLabel}
                        </a>
                      </p>
                      <p className="sources-image-note">
                        Source:{' '}
                        <a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer">
                          {credit.sourceLabel}
                        </a>
                      </p>
                      <p className="sources-adaptation-note">{credit.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
