import { useEffect, useRef, useState } from 'react';
import { BRAND_CONFIG, SOCIAL_LINKS, STORY_SECTIONS } from '../config/siteConfig';

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.25" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.4" cy="6.6" r="1.05" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TwitterXIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function OverlayUI({
  activeIndex,
  onJumpToSection,
  animateConveyor,
  onToggleConveyor,
  socialLinks = SOCIAL_LINKS,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const handlePointerDown = (e) => {
      if (menuContainerRef.current && !menuContainerRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  return (
    <div className="hud-overlay">
      {/* Top Left: White Chinese Brand Title */}
      <header className="brand-corner">
        <h1 className="brand-title">{BRAND_CONFIG.title}</h1>
        <p className="brand-subtitle">{BRAND_CONFIG.subtitle}</p>
      </header>

      {/* Top Right: Translucent Black Blurred 3-Line Hamburger Menu */}
      <nav className="menu-corner" ref={menuContainerRef} aria-label="Scene chapters navigation">
        <button
          type="button"
          className="hamburger-btn"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="scene-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>

        <div id="scene-drawer" className={`menu-drawer ${menuOpen ? 'is-open' : ''}`}>
          <div>
            <p className="drawer-section-label">Story Chapters · 案内</p>
            <div className="preset-list">
              {STORY_SECTIONS.map((sec, idx) => (
                <button
                  key={sec.id}
                  type="button"
                  className={`preset-item ${activeIndex === idx ? 'is-active' : ''}`}
                  onClick={() => {
                    onJumpToSection(idx);
                    setMenuOpen(false);
                  }}
                >
                  <span>{sec.navLabel}</span>
                  <span className="preset-jp">{sec.jp}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="drawer-section-label">Conveyor · 回転ベルト</p>
            <button
              type="button"
              className={`toggle-pill toggle-full ${animateConveyor ? 'is-on' : ''}`}
              onClick={onToggleConveyor}
            >
              Conveyor Belt: {animateConveyor ? 'Running' : 'Paused'}
            </button>
          </div>

          <p className="controls-hint">
            Scroll down or up to glide through the restaurant story
          </p>
        </div>
      </nav>

      {/* Bottom Left: Configurable Social Links */}
      <footer className="social-corner" aria-label="Social links">
        <a
          className="social-link"
          href={socialLinks.instagram.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={socialLinks.instagram.label}
          title={socialLinks.instagram.label}
        >
          <InstagramIcon />
        </a>
        <a
          className="social-link"
          href={socialLinks.twitter.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={socialLinks.twitter.label}
          title={socialLinks.twitter.label}
        >
          <TwitterXIcon />
        </a>
      </footer>
    </div>
  );
}
