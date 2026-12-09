import React from 'react';

export function ChapterProgress({ chapters, activeChapterId }) {
  return (
    <nav className="chapter-rail" aria-label="Story progress">
      {chapters.map((chapter) => {
        const isActive = chapter.id === activeChapterId;
        return (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            className={`rail-tick${isActive ? ' is-active' : ''}`}
            aria-label={chapter.name}
            aria-current={isActive ? 'true' : undefined}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(chapter.id)?.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        );
      })}
    </nav>
  );
}
