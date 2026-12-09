import React from 'react';
import { ABOUT_COPY } from '../data/journey';
import { Navbar } from './Navbar';

export function AboutPage({ onNavigate }) {
  return (
    <div className="about-page-shell">
      <Navbar mode="menu" onNavigate={onNavigate} />

      <main id="main-content" className="about-main">
        <div className="container grid-12">
          <div className="about-copy-col">
            <h1 className="about-title">{ABOUT_COPY.title}</h1>
            {ABOUT_COPY.paragraphs.map((text) => (
              <p key={text} className="about-paragraph">
                {text}
              </p>
            ))}

            <a
              className="opening-cta"
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
            >
              Back to the journey
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
