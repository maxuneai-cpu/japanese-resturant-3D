import { STORY_SECTIONS } from '../config/siteConfig';

export default function ScrollStoryOverlay({ activeIndex, onJumpToSection }) {
  const activeSection = STORY_SECTIONS[activeIndex] || STORY_SECTIONS[0];
  const showOverlay = Boolean(activeSection.showRightOverlay);

  return (
    <>
      {/* Full-height seamless translucent black gradient over the right half (no box/card) */}
      <div
        className={`story-backdrop ${showOverlay ? 'is-visible' : ''}`}
        aria-hidden="true"
      />

      {/* Right-half editorial content synchronized with active scroll section */}
      <aside
        className={`story-content-region ${showOverlay ? 'is-visible' : ''}`}
        aria-live="polite"
      >
        <div key={activeSection.id} className="story-text-stage">
          <p className="story-eyebrow">{activeSection.eyebrow}</p>

          {activeSection.headingCn && (
            <p className="story-heading-cn">{activeSection.headingCn}</p>
          )}

          <h2 className="story-title">{activeSection.title}</h2>

          <p className="story-description">{activeSection.description}</p>

          {activeSection.speciality && (
            <div className="story-speciality">
              <span className="story-speciality-label">House Speciality · こだわり</span>
              <span className="story-speciality-value">{activeSection.speciality}</span>
            </div>
          )}

          {activeSection.highlights && (
            <dl className="story-highlights">
              {activeSection.highlights.map((item) => (
                <div key={item.label} className="story-highlight-row">
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {activeSection.reviews && (
            <div className="story-reviews">
              {activeSection.reviews.map((rev) => (
                <blockquote key={rev.author} className="story-review-item">
                  <p>{rev.quote}</p>
                  <cite>{rev.author}</cite>
                </blockquote>
              ))}
            </div>
          )}

          {activeSection.isFinale && (
            <button
              type="button"
              className="story-replay-btn"
              onClick={() => onJumpToSection(0)}
            >
              Return to Top · 最初へ戻る
            </button>
          )}
        </div>
      </aside>

      {/* Opening hero scroll prompt */}
      <div className={`hero-scroll-cue ${activeIndex === 0 ? 'is-visible' : ''}`}>
        <span className="scroll-cue-text">Scroll to Explore · スクロールして入店</span>
        <span className="scroll-cue-line" aria-hidden="true" />
      </div>

      {/* Subtle right-edge chapter progress rail */}
      <nav className="story-rail" aria-label="Story chapters">
        {STORY_SECTIONS.map((sec, idx) => (
          <button
            key={sec.id}
            type="button"
            className={`story-rail-dot ${idx === activeIndex ? 'is-active' : ''}`}
            aria-label={`Jump to ${sec.navLabel}`}
            title={sec.navLabel}
            onClick={() => onJumpToSection(idx)}
          />
        ))}
      </nav>
    </>
  );
}
