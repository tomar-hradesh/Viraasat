import React, { useCallback, useEffect, useState } from 'react';
import { CRAFTS } from './data/journey';
import { JourneyPage } from './components/JourneyPage';
import { CraftDetailPage } from './components/CraftDetailPage';
import { CheckoutPage } from './components/CheckoutPage';
import { AboutPage } from './components/AboutPage';

function getLocationPath() {
  return window.location.pathname || '/';
}

export default function App() {
  const [pathname, setPathname] = useState(getLocationPath);

  useEffect(() => {
    const onPopState = () => {
      setPathname(getLocationPath());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((target) => {
    const [rawPath, hashPart] = target.split('#');
    const nextPath = rawPath || '/';

    if (nextPath !== window.location.pathname) {
      window.history.pushState({}, '', target);
      setPathname(nextPath);
    } else if (hashPart) {
      window.history.pushState({}, '', target);
    }

    if (hashPart) {
      window.requestAnimationFrame(() => {
        document.getElementById(hashPart)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  let page = null;

  if (pathname === '/about') {
    page = <AboutPage onNavigate={navigate} />;
  } else if (pathname.startsWith('/craft/')) {
    const craftId = pathname.replace('/craft/', '').replace(/\/+$/, '');
    const craft = CRAFTS.find((c) => c.id === craftId);
    page = craft ? (
      <CraftDetailPage craft={craft} onNavigate={navigate} />
    ) : (
      <JourneyPage onNavigate={navigate} />
    );
  } else if (pathname.startsWith('/checkout/')) {
    const craftId = pathname.replace('/checkout/', '').replace(/\/+$/, '');
    const craft = CRAFTS.find((c) => c.id === craftId);
    page = craft ? (
      <CheckoutPage craft={craft} onNavigate={navigate} />
    ) : (
      <JourneyPage onNavigate={navigate} />
    );
  } else {
    page = <JourneyPage onNavigate={navigate} />;
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      {page}
    </>
  );
}
