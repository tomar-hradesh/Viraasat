import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { CraftMotif } from './CraftMotif';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function CraftChapter({ chapter, onNavigate }) {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: '(prefers-reduced-motion: reduce)',
          allowMotion: '(prefers-reduced-motion: no-preference)'
        },
        (context) => {
          const textEl = sectionRef.current?.querySelector('.chapter-text-col');
          const mediaEl = sectionRef.current?.querySelector('.chapter-media-frame');
          const imgEl = sectionRef.current?.querySelector('.chapter-media-frame img:not(.crop-blue-pottery)');

          if (context.conditions.reduceMotion) {
            if (textEl) gsap.set(textEl, { autoAlpha: 1, y: 0 });
            if (mediaEl) gsap.set(mediaEl, { autoAlpha: 1, clipPath: 'none' });
            if (imgEl) gsap.set(imgEl, { yPercent: 0 });
            return;
          }

          if (textEl) {
            gsap.from(textEl, {
              y: 14,
              autoAlpha: 0,
              duration: 0.7,
              ease: 'power2.out',
              clearProps: 'transform,visibility',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 82%',
                once: true
              }
            });
          }

          if (mediaEl) {
            const fromClip =
              chapter.imageSide === 'left'
                ? 'inset(0 100% 0 0)'
                : 'inset(0 0 0 100%)';

            gsap.fromTo(
              mediaEl,
              { clipPath: fromClip },
              {
                clipPath: 'inset(0 0% 0 0%)',
                duration: 0.85,
                ease: 'power2.out',
                clearProps: 'clipPath',
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: 'top 82%',
                  once: true
                }
              }
            );
          }

          if (imgEl) {
            gsap.fromTo(
              imgEl,
              { yPercent: -2.5 },
              {
                yPercent: 2.5,
                ease: 'none',
                scrollTrigger: {
                  trigger: mediaEl,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.6
                }
              }
            );
          }
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [chapter.imageSide] }
  );

  const side = chapter.imageSide || 'left';
  const craftHref = `/craft/${chapter.id}`;

  const openCraft = (event) => {
    event.preventDefault();
    onNavigate(craftHref);
  };

  return (
    <section
      id={chapter.id}
      ref={sectionRef}
      className={`craft-chapter side-${side}`}
      style={{ '--craft-accent': chapter.accent }}
      aria-labelledby={`${chapter.id}-title`}
    >
      <div className="container grid-12 chapter-grid">
        <div className="chapter-media-col">
          <a
            className="chapter-image-link"
            href={craftHref}
            onClick={openCraft}
            aria-label={`Explore ${chapter.name}`}
          >
            <figure className="chapter-figure">
              <div
                className="chapter-media-frame"
                style={{ aspectRatio: chapter.image.ratio }}
              >
                <img
                  src={chapter.image.src}
                  alt={chapter.image.alt}
                  className={chapter.image.cropClass || ''}
                  loading="lazy"
                  decoding="async"
                  style={
                    chapter.image.position
                      ? { objectPosition: chapter.image.position }
                      : undefined
                  }
                />
              </div>
              <figcaption className="photo-caption">{chapter.image.caption}</figcaption>
            </figure>
          </a>
        </div>

        <div className="chapter-text-col">
          <p className="chapter-index-line">
            <span className="chapter-number">{chapter.number}</span>
            <span className="chapter-place">{chapter.place}</span>
          </p>

          <h2 id={`${chapter.id}-title`} className="chapter-title">
            <a className="chapter-title-link" href={craftHref} onClick={openCraft}>
              {chapter.name}
            </a>
          </h2>

          <p className="chapter-editorial-title">{chapter.title}</p>

          <CraftMotif craftId={chapter.id} className="chapter-motif" />

          <p className="chapter-story">{chapter.intro}</p>

          <a className="explore-craft-link" href={craftHref} onClick={openCraft}>
            Explore {chapter.name}
          </a>
        </div>
      </div>
    </section>
  );
}
