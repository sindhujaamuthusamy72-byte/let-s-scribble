import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { InkTrailCursor } from '@/components/home/InkTrailCursor';
import { Navbar } from '@/components/layout/Navbar';
import { RouteMetadata } from '@/components/layout/RouteMetadata';
import { BrandMark } from '@/components/ui/BrandMark';
import { Container } from '@/components/ui/Container';
import { ScrollTrigger } from '@/utils/gsap';
import './MainLayout.css';

export function MainLayout() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    if (pathname === '/') {
      const raf = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
      return () => window.cancelAnimationFrame(raf);
    }

    return undefined;
  }, [pathname, hash, key]);

  return (
    <div className="site-shell">
      <RouteMetadata />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="site-shell__main" tabIndex={-1}>
        <Outlet />
      </main>

      <footer className="site-footer">
        <Container className="site-footer__inner">
          <div className="site-footer__brand">
            <BrandMark size={20} />
            <span className="site-footer__tagline">
              Every big idea begins with a little scribble.
            </span>
          </div>
          <p className="site-footer__note">
            let&apos;s scribble. &middot; Contemporary Stationery
          </p>
        </Container>
      </footer>

      <InkTrailCursor active />
    </div>
  );
}
