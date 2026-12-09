import React, { useEffect, useRef, useState } from 'react';

export function ImageLightbox({ src, alt, caption, children, className = '' }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
      ref={triggerRef}
        className={`image-zoom-trigger ${className}`.trim()}
        onClick={() => setOpen(true)}
        aria-label={`Enlarge image: ${alt}`}
      >
        {children}
        <span className="image-zoom-hint" aria-hidden="true">↗ View detail</span>
      </button>

      {open && (
        <div
          className="image-lightbox-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <section
            className="image-lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={`Image detail: ${alt}`}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="image-lightbox-close"
              onClick={() => setOpen(false)}
              aria-label="Close enlarged image"
            >
              ×
            </button>
            <img src={src} alt={alt} />
            <p>{caption}</p>
          </section>
        </div>
      )}
    </>
  );
}
