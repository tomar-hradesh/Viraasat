import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { CRAFTS, DEMO_PURCHASE_COPY } from '../data/journey';
import { Navbar } from './Navbar';
import { CraftMotif, CraftThreadStroke } from './CraftMotif';
import { SourcesDisclosure } from './SourcesDisclosure';
import { ImageLightbox } from './ImageLightbox';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function CraftDetailPage({ craft, onNavigate }) {
  const pageRef = useRef(null);
  const [sourcesOpen, setSourcesOpen] = useState(false);

  const currentIndex = CRAFTS.findIndex((item) => item.id === craft.id);
  const nextCraft = CRAFTS[(currentIndex + 1) % CRAFTS.length];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          reduceMotion: '(prefers-reduced-motion: reduce)',
          allowMotion: '(prefers-reduced-motion: no-preference)'
        },
        (context) => {
          if (context.conditions.reduceMotion) {
            gsap.set('.detail-stagger, .detail-story-reveal, .detail-hero-frame', {
              autoAlpha: 1,
              y: 0,
              clipPath: 'none'
            });
            const threadPath = pageRef.current?.querySelector('.detail-thread-path');
            if (threadPath) {
              gsap.set(threadPath, { strokeDashoffset: 0 });
            }
            return;
          }

          // Draw the fine accent thread stroke once as the craft page appears
          const threadPath = pageRef.current?.querySelector('.detail-thread-path');
          if (threadPath && typeof threadPath.getTotalLength === 'function') {
            const len = threadPath.getTotalLength();
            gsap.set(threadPath, { strokeDasharray: len, strokeDashoffset: len });
            gsap.to(threadPath, {
              strokeDashoffset: 0,
              duration: 1.0,
              delay: 0.15,
              ease: 'power2.out',
              clearProps: 'strokeDasharray,strokeDashoffset'
            });
          }

          gsap.from('.detail-stagger', {
            y: 14,
            autoAlpha: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,visibility'
          });

          gsap.fromTo(
            '.detail-hero-frame',
            { clipPath: 'inset(0 0 0 100%)' },
            {
              clipPath: 'inset(0 0 0 0%)',
              duration: 0.85,
              ease: 'power2.out',
              clearProps: 'clipPath'
            }
          );

          gsap.from('.detail-story-reveal', {
            y: 14,
            autoAlpha: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'transform,visibility',
            scrollTrigger: {
              trigger: '.detail-story-band',
              start: 'top 84%',
              once: true
            }
          });
        }
      );
      return () => mm.revert();
    },
    { scope: pageRef, dependencies: [craft.id], revertOnUpdate: true }
  );

  const handleLink = (event, to) => {
    event.preventDefault();
    onNavigate(to);
  };

  return (
    <div
      ref={pageRef}
      className="detail-page-shell"
      style={{ '--craft-accent': craft.accent }}
    >
      <Navbar
        mode="back"
        backHref="/"
        backLabel="Back to the journey"
        onNavigate={onNavigate}
      />

      <main id="main-content">
        {/* Two-column craft opening: text & 3 fact rows on left, large craft photo on right */}
        <article className="detail-hero">
          <div className="container grid-12 detail-hero-grid">
            <div className="detail-copy-col">
              <p className="chapter-index-line detail-stagger">
                <span className="chapter-number">{craft.number}</span>
                <span className="chapter-place">{craft.place}</span>
              </p>

              <h1 className="detail-title detail-stagger">{craft.name}</h1>
              <p className="detail-lead-title detail-stagger">{craft.title}</p>
              <p className="detail-intro detail-stagger">{craft.intro}</p>

              <div className="detail-stagger">
                <CraftMotif craftId={craft.id} className="detail-motif" />
              </div>

              <dl className="detail-facts detail-stagger">
                <div className="detail-fact-row">
                  <dt>Place</dt>
                  <dd>{craft.place}</dd>
                </div>
                <div className="detail-fact-row">
                  <dt>Material</dt>
                  <dd>{craft.material}</dd>
                </div>
                <div className="detail-fact-row">
                  <dt>Making</dt>
                  <dd>{craft.making}</dd>
                </div>
              </dl>
            </div>

            <div className="detail-hero-media">
              <figure className="chapter-figure">
                <ImageLightbox src={craft.image.src} alt={craft.image.alt} caption={craft.image.caption}>
                  <div
                    className="detail-hero-frame"
                    style={{ aspectRatio: craft.image.ratio }}
                  >
                    <img
                      src={craft.image.src}
                      alt={craft.image.alt}
                      className={craft.image.cropClass || ''}
                      style={
                        craft.image.position
                          ? { objectPosition: craft.image.position }
                          : undefined
                      }
                      fetchPriority="high"
                      decoding="async"
                    />
                  </div>
                </ImageLightbox>
                <div className="detail-caption-row">
                  <CraftThreadStroke craftId={craft.id} />
                  <figcaption className="photo-caption">{craft.image.caption}</figcaption>
                </div>
              </figure>
            </div>
          </div>
        </article>

        {/* Full Researched Story & Three-Step Making Sequence */}
        <section className="detail-story-band" aria-labelledby="story-section-heading">
          <div className="container grid-12 detail-story-grid">
            <div className="detail-prose-col">
              <h2 id="story-section-heading" className="sr-only">
                The craft story
              </h2>
              <p className="detail-story-kicker detail-story-reveal">THE STORY IN THE MATERIAL</p>
              <h3 className="detail-story-heading detail-story-reveal">A practice shaped by place.</h3>
              {craft.paragraphs.map((para) => (
                <p key={para} className="detail-story-paragraph detail-story-reveal">
                  {para}
                </p>
              ))}
              {craft.caution && (
                <p className="detail-caution detail-story-reveal">{craft.caution}</p>
              )}
            </div>

            {craft.steps && craft.steps.length > 0 && (
              <aside className="detail-steps-col detail-story-reveal" aria-labelledby="making-steps-heading">
                <h2 id="making-steps-heading" className="detail-steps-heading">
                  How it is made
                </h2>
                <ol className="detail-steps-list">
                  {craft.steps.map((step, index) => (
                    <li key={step} className="detail-step-item">
                      <span className="detail-step-num">0{index + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </aside>
            )}
          </div>
        </section>

        {/* "Look closely" Editorial Image Section */}
        {craft.lookClosely && craft.lookClosely.length > 0 && (
          <section className="look-closely-band" aria-labelledby="look-closely-heading">
            <div className="container">
              <h2 id="look-closely-heading" className="look-closely-heading">
                Look closely
              </h2>
              <div
                className={`look-closely-grid ${
                  craft.lookClosely.length === 1 ? 'is-single' : 'is-pair'
                }`}
              >
                {craft.lookClosely.map((item) => (
                  <figure key={`${item.src}-${item.caption}`} className="look-closely-figure">
                    <ImageLightbox src={item.src} alt={item.alt} caption={item.caption}>
                      <div
                        className="look-closely-frame"
                        style={{ aspectRatio: item.ratio }}
                      >
                        <img
                          src={item.src}
                          alt={item.alt}
                          className={item.cropClass || ''}
                          style={item.position ? { objectPosition: item.position } : undefined}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </ImageLightbox>
                    <figcaption className="photo-caption">{item.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Separated Demonstration Purchase Panel */}
        <section className="demo-purchase-band" aria-labelledby="demo-panel-heading">
          <div className="container grid-12">
            <div className="demo-purchase-panel">
              <p id="demo-panel-heading" className="demo-badge">
                {DEMO_PURCHASE_COPY.panelBadge}
              </p>

              <div className="demo-panel-row">
                <div className="demo-item-col">
                  <p className="demo-seller-label">{DEMO_PURCHASE_COPY.sellerLabel}</p>
                  <h2 className="demo-sample-title">{craft.samplePiece}</h2>
                </div>

                <div className="demo-price-col">
                  <div className="demo-price-block">
                    <span className="demo-amount">{DEMO_PURCHASE_COPY.amountText}</span>
                    <p className="demo-amount-note">{DEMO_PURCHASE_COPY.amountNote}</p>
                  </div>

                  <a
                    className="btn-demo-buy"
                    href={`/checkout/${craft.id}`}
                    onClick={(e) => handleLink(e, `/checkout/${craft.id}`)}
                  >
                    {DEMO_PURCHASE_COPY.buyButton}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer with Back to the journey + Next craft + Sources disclosure */}
        <footer className="detail-footer">
          <div className="container detail-footer-nav">
            <a
              className="footer-back-link"
              href="/"
              onClick={(e) => handleLink(e, '/')}
            >
              Back to the journey
            </a>

            <a
              className="footer-next-link"
              href={`/craft/${nextCraft.id}`}
              onClick={(e) => handleLink(e, `/craft/${nextCraft.id}`)}
            >
              <span>Next craft</span>
              <strong>{nextCraft.name}</strong>
            </a>
          </div>

          <SourcesDisclosure
            isOpen={sourcesOpen}
            onToggle={() => setSourcesOpen((prev) => !prev)}
            focusedCraftId={craft.id}
          />
        </footer>
      </main>
    </div>
  );
}
