import React, { useEffect, useState } from 'react';
import { DEMO_PURCHASE_COPY } from '../data/journey';
import { Navbar } from './Navbar';

export function CheckoutPage({ craft, onNavigate }) {
  const [orderComplete, setOrderComplete] = useState(false);

  useEffect(() => {
    setOrderComplete(false);
  }, [craft.id]);

  const craftHref = `/craft/${craft.id}`;

  return (
    <div className="checkout-page-shell" style={{ '--craft-accent': craft.accent }}>
      <Navbar
        mode="back"
        backHref={craftHref}
        backLabel={`Back to ${craft.name}`}
        onNavigate={onNavigate}
      />

      <main id="main-content" className="checkout-main">
        <div className="container grid-12">
          <section className="checkout-card" aria-labelledby="checkout-heading">
            {!orderComplete ? (
              <>
                <p className="demo-badge">{DEMO_PURCHASE_COPY.panelBadge}</p>
                <h1 id="checkout-heading" className="checkout-title">
                  Demo checkout
                </h1>

                <div className="checkout-reference-row">
                  <div className="checkout-thumb-frame">
                    <img
                      src={craft.image.src}
                      alt={craft.image.alt}
                      className={craft.image.cropClass || ''}
                      style={
                        craft.image.position
                          ? { objectPosition: craft.image.position }
                          : undefined
                      }
                    />
                  </div>
                  <div className="checkout-ref-copy">
                    <p className="checkout-ref-craft">{craft.name}</p>
                    <p className="checkout-ref-piece">{craft.samplePiece}</p>
                    <p className="checkout-ref-note">
                      Illustrative craft reference image; no real object is offered for sale.
                    </p>
                  </div>
                </div>

                <dl className="checkout-summary">
                  <div className="checkout-summary-row">
                    <dt>Craft tradition</dt>
                    <dd>{craft.name}</dd>
                  </div>
                  <div className="checkout-summary-row">
                    <dt>Sample piece</dt>
                    <dd>{craft.samplePiece}</dd>
                  </div>
                  <div className="checkout-summary-row">
                    <dt>Listing</dt>
                    <dd>{DEMO_PURCHASE_COPY.sellerLabel}</dd>
                  </div>
                  <div className="checkout-summary-row is-total">
                    <dt>Demo amount</dt>
                    <dd>{DEMO_PURCHASE_COPY.amountText}</dd>
                  </div>
                </dl>

                <p className="checkout-amount-subnote">{DEMO_PURCHASE_COPY.amountNote}</p>
                <p className="checkout-notice">{DEMO_PURCHASE_COPY.checkoutNotice}</p>

                <button
                  type="button"
                  className="btn-demo-pay"
                  onClick={() => setOrderComplete(true)}
                >
                  {DEMO_PURCHASE_COPY.payButton}
                </button>
              </>
            ) : (
              <div className="checkout-confirmation" role="status" aria-live="polite">
                <p className="demo-badge">{DEMO_PURCHASE_COPY.panelBadge}</p>
                <h1 id="checkout-heading" className="checkout-title">
                  {DEMO_PURCHASE_COPY.completeHeading}
                </h1>

                <p className="checkout-ref">
                  Reference: <strong>{DEMO_PURCHASE_COPY.completeReference}</strong>
                </p>

                <p className="checkout-summary-text">
                  {craft.name} — {craft.samplePiece} ({DEMO_PURCHASE_COPY.amountText})
                </p>

                <p className="checkout-notice">{DEMO_PURCHASE_COPY.completeNote}</p>

                <div className="checkout-complete-actions">
                  <a
                    className="btn-demo-pay"
                    href={craftHref}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(craftHref);
                    }}
                  >
                    Return to {craft.name}
                  </a>

                  <a
                    className="checkout-journey-link"
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/');
                    }}
                  >
                    Return to the journey
                  </a>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
