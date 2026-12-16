import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { AmMonogram } from './AmMonogram';
import './Masthead.css';

const NAV_ITEMS = [
  { label: 'Selected Systems', href: '#selected-work' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Record', href: '#academic-record' },
  { label: 'Contact', href: '#correspondence' },
];

function getMumbaiTime(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export function Masthead() {
  const [timeIST, setTimeIST] = useState<string>(getMumbaiTime);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeIST(getMumbaiTime());
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(progress);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header className="masthead">
      <div className="container masthead__inner">
        <a href="#top" className="masthead__brand" aria-label="Abhishek Mishra — Home">
          <AmMonogram size={28} variant="dark" className="masthead__monogram" />
          <span className="masthead__name font-editorial">{PROFILE.name}</span>
          <span className="masthead__role">Applied AI &amp; Backend Engineering</span>
        </a>

        <div className="masthead__meta font-mono" aria-label="Location and local time">
          <span>Mumbai, IN</span>
          <span className="masthead__sep" aria-hidden="true">/</span>
          <span>{timeIST} IST</span>
        </div>

        <nav className="masthead__nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="masthead__link">
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="masthead__menu-btn font-mono"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? 'Close' : 'Index'}
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-nav-drawer" className="masthead__drawer" aria-label="Mobile navigation">
          <div className="container masthead__drawer-inner">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="masthead__drawer-link font-editorial"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="masthead__drawer-foot font-mono">
              <span>{PROFILE.location} · {timeIST} IST</span>
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            </div>
          </div>
        </nav>
      )}

      <div
        className="masthead__progress"
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
    </header>
  );
}
