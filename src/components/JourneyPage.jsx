import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  CLOSING_SCENE,
  CRAFTS,
  MUSEUM_GALLERY_CONTEXT,
  OPENING_SCENE,
  TRANSITION_SCENE
} from '../data/journey';
import { Navbar } from './Navbar';
import { Wordmark } from './Wordmark';
import { ChapterProgress } from './ChapterProgress';
import { CraftChapter } from './CraftChapter';
import { SourcesDisclosure } from './SourcesDisclosure';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PIGMENT_DOTS = [
  { id: 'garnet', color: '#963B42', dx: 6, dy: -7, dur: 11.5, delay: 0 },
  { id: 'turmeric', color: '#B98729', dx: -6, dy: 6, dur: 13.5, delay: -3.2 },
  { id: 'indigo', color: '#486C87', dx: 5, dy: 7, dur: 9.8, delay: -5.4 },
  { id: 'bronze', color: '#A66F48', dx: -7, dy: -5, dur: 14.2, delay: -2.1 },
  { id: 'plum', color: '#76566F', dx: 4, dy: -6, dur: 10.6, delay: -6.8 }
];

export function JourneyPage({ onNavigate }) {
  const pageRef = useRef(null);
  const [activeChapterId, setActiveChapterId] = useState(CRAFTS[0].id);
  const [sourcesOpen, setSourcesOpen] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: '(prefers-reduced-motion: reduce)',
          desktopMotion: '(prefers-reduced-motion: no-preference) and (min-width: 901px)',
          mobileMotion: '(prefers-reduced-motion: no-preference) and (max-width: 900px)'
        },
        (context) => {
          const { reduceMotion, desktopMotion } = context.conditions;

          if (reduceMotion) {
            gsap.set(
              '.opening-wordmark-wrap, .opening-text-group, .opening-media-pane, .transition-inner, .closing-reveal',
              {
                autoAlpha: 1,
                x: 0,
                y: 0,
                scale: 1
              }
            );
            gsap.set('.opening-image-frame', { clipPath: 'none' });
            gsap.set('.pigment-dot', { x: 0, y: 0, opacity: 0.18 });
            const heroThread = pageRef.current?.querySelector('.hero-thread-path');
            if (heroThread) {
              gsap.set(heroThread, { strokeDashoffset: 0, y: 0, opacity: 1 });
            }
            gsap.set('.hero-arch-path, .hero-arch-sill, .hero-ornament-marks', {
              autoAlpha: 1,
              scale: 1
            });
          } else {
            // Draw the delicate opening wordmark thread gently in on load
            const heroThread = pageRef.current?.querySelector('.hero-thread-path');
            if (heroThread && typeof heroThread.getTotalLength === 'function') {
              const threadLength = heroThread.getTotalLength();
              gsap.set(heroThread, {
                strokeDasharray: threadLength,
                strokeDashoffset: threadLength
              });
              gsap.to(heroThread, {
                strokeDashoffset: 0,
                duration: 1.15,
                delay: 0.12,
                ease: 'power2.out',
                clearProps: 'strokeDasharray,strokeDashoffset'
              });
            }

            gsap.from('.hero-arch-path, .hero-arch-sill, .hero-ornament-marks', {
              autoAlpha: 0,
              duration: 0.85,
              ease: 'power2.out',
              clearProps: 'opacity,visibility'
            });

            // Subtle drifting pigment traces near outer opening margins
            pageRef.current?.querySelectorAll('.pigment-dot').forEach((dot, idx) => {
              const cfg = PIGMENT_DOTS[idx];
              if (!cfg) return;
              gsap.fromTo(
                dot,
                { x: 0, y: 0, opacity: 0.13 },
                {
                  x: cfg.dx,
                  y: cfg.dy,
                  opacity: 0.28,
                  duration: cfg.dur,
                  delay: cfg.delay,
                  ease: 'sine.inOut',
                  repeat: -1,
                  yoyo: true
                }
              );
            });

            gsap.from('.opening-text-group', {
              y: 16,
              autoAlpha: 0,
              duration: 0.75,
              ease: 'power2.out',
              clearProps: 'transform,visibility'
            });

            gsap.fromTo(
              '.opening-image-frame',
              { clipPath: 'inset(0 100% 0 0)' },
              {
                clipPath: 'inset(0 0% 0 0%)',
                duration: 0.95,
                ease: 'power2.out',
                clearProps: 'clipPath'
              }
            );

            // Preserve the oversized VIRAASAT scroll animation
            const wordmarkTl = gsap.timeline({
              scrollTrigger: {
                trigger: '.opening-scene',
                start: 'top 68px',
                end: 'bottom 35%',
                scrub: 0.6
              }
            });

            wordmarkTl
              .to(
                '.opening-wordmark-wrap',
                {
                  y: desktopMotion ? -92 : -40,
                  x: desktopMotion ? -30 : -12,
                  scale: desktopMotion ? 0.72 : 0.85,
                  opacity: 0.16,
                  ease: 'none'
                },
                0
              )
              .to(
                '.opening-media-pane',
                {
                  y: desktopMotion ? -22 : -8,
                  ease: 'none'
                },
                0
              )
              .to(
                '.hero-thread-path',
                {
                  y: desktopMotion ? 5 : 2,
                  opacity: 0.55,
                  ease: 'none'
                },
                0
              )
              .to(
                '.hero-wordmark-ornament',
                {
                  scale: 0.985,
                  ease: 'none'
                },
                0
              );

            gsap.from('.transition-inner', {
              y: 14,
              autoAlpha: 0,
              duration: 0.7,
              ease: 'power2.out',
              clearProps: 'transform,visibility',
              scrollTrigger: {
                trigger: '#journey',
                start: 'top 82%',
                once: true
              }
            });

            gsap.from('.closing-reveal', {
              y: 14,
              autoAlpha: 0,
              duration: 0.7,
              stagger: 0.08,
              ease: 'power2.out',
              clearProps: 'transform,visibility',
              scrollTrigger: {
                trigger: '#closing',
                start: 'top 82%',
                once: true
              }
            });
          }
        }
      );

      CRAFTS.forEach((craft) => {
        ScrollTrigger.create({
          trigger: `#${craft.id}`,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveChapterId(craft.id),
          onEnterBack: () => setActiveChapterId(craft.id)
        });
      });

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  useEffect(() => {
    const refreshAfterImages = () => ScrollTrigger.refresh();
    window.addEventListener('load', refreshAfterImages);
    return () => window.removeEventListener('load', refreshAfterImages);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div ref={pageRef} id="top">
      <Navbar mode="menu" onNavigate={onNavigate} />
      <ChapterProgress chapters={CRAFTS} activeChapterId={activeChapterId} />

      <main id="main-content">
        {/* Opening Title + Museum Context Opening (Sahasra Devata) */}
        <section className="opening-scene" aria-labelledby="opening-heading">
          <div className="opening-pigment-field" aria-hidden="true">
            {PIGMENT_DOTS.map((dot) => (
              <span
                key={dot.id}
                className={`pigment-dot dot-${dot.id}`}
                style={{ backgroundColor: dot.color }}
              />
            ))}
          </div>

          <div className="container">
            <div className="opening-wordmark-stage">
              <div className="opening-wordmark-wrap">
                <Wordmark variant="hero" />
              </div>
            </div>

            <div className="grid-12 opening-grid">
              <div className="opening-copy-pane opening-text-group">
                <p className="opening-eyebrow">{OPENING_SCENE.eyebrow}</p>
                <h1 id="opening-heading" className="opening-title">
                  {OPENING_SCENE.title}
                </h1>
                <p className="opening-paragraph">{OPENING_SCENE.paragraph}</p>

                <div className="opening-actions">
                  <a
                    className="opening-cta"
                    href={`#${CRAFTS[0].id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(CRAFTS[0].id);
                    }}
                  >
                    {OPENING_SCENE.actionLabel}
                  </a>
                  <p className="scroll-cue">{OPENING_SCENE.scrollCue}</p>
                </div>
              </div>

              <div className="opening-media-pane">
                <figure className="opening-figure">
                  <div
                    className="opening-image-frame"
                    style={{ aspectRatio: OPENING_SCENE.image.ratio }}
                  >
                    <img
                      src={OPENING_SCENE.image.src}
                      alt={OPENING_SCENE.image.alt}
                      style={{ objectPosition: OPENING_SCENE.image.position }}
                      fetchPriority="high"
                      decoding="async"
                    />
                  </div>
                  <figcaption className="photo-caption">{OPENING_SCENE.image.caption}</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Transition into the journey */}
        <section id="journey" className="transition-band" aria-labelledby="transition-heading">
          <div className="container grid-12">
            <div className="transition-inner">
              <h2 id="transition-heading" className="transition-title">
                {TRANSITION_SCENE.title}
              </h2>
              <p className="transition-paragraph">{TRANSITION_SCENE.paragraph}</p>
            </div>
          </div>
        </section>

        {/* Eight Craft Chapters */}
        {CRAFTS.map((craft) => (
          <CraftChapter key={craft.id} chapter={craft} onNavigate={onNavigate} />
        ))}

        {/* Closing Museum Context & Continuation */}
        <section id="closing" className="closing-band" aria-labelledby="closing-heading">
          <div className="container grid-12 closing-grid">
            <div className="closing-copy-col closing-reveal">
              <h2 id="closing-heading" className="closing-title">
                {CLOSING_SCENE.copy}
              </h2>
              <div className="closing-actions">
                <a
                  className="closing-cta"
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('top');
                  }}
                >
                  {CLOSING_SCENE.actionLabel}
                </a>
              </div>
              <p className="closing-quiet-note">{CLOSING_SCENE.quietNote}</p>
            </div>

            <div className="closing-media-col closing-reveal">
              <figure className="chapter-figure">
                <div
                  className="closing-image-frame"
                  style={{ aspectRatio: MUSEUM_GALLERY_CONTEXT.image.ratio }}
                >
                  <img
                    src={MUSEUM_GALLERY_CONTEXT.image.src}
                    alt={MUSEUM_GALLERY_CONTEXT.image.alt}
                    style={{ objectPosition: MUSEUM_GALLERY_CONTEXT.image.position }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption className="photo-caption">
                  {MUSEUM_GALLERY_CONTEXT.image.caption}
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <footer className="journey-footer">
          <SourcesDisclosure
            isOpen={sourcesOpen}
            onToggle={() => setSourcesOpen((prev) => !prev)}
          />
        </footer>
      </main>
    </div>
  );
}
