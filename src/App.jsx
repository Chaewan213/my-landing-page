import content from './content.js'
import './App.css'

function SectionHeading({ eyebrow, title, description, headingId, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' section-heading--centered' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={headingId}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function App() {
  return (
    <>
      <title>{content.metadata.title}</title>
      <meta name="description" content={content.metadata.description} />
      <header className="site-header">
        <div className="site-header__inner">
          <a className="brand" href="#top" aria-label={content.brand.homeLabel}>
            <span className="brand__mark" aria-hidden="true">P</span>
            <span>{content.brand.name}</span>
          </a>
          <nav className="site-nav" aria-label={content.header.navLabel}>
            {content.header.links.map((link) => (
              <a key={link.href} href={link.href}>{link.label}</a>
            ))}
          </nav>
          <a className="button button--small button--outline" href="#waitlist">
            {content.header.cta}
          </a>
        </div>
      </header>

      <main>
        <section className="hero section-shell" id="top" aria-labelledby="hero-title">
          <div className="hero__copy">
            <p className="eyebrow eyebrow--pill">
              <span className="status-dot" aria-hidden="true" />
              {content.hero.eyebrow}
            </p>
            <h1 id="hero-title">
              {content.hero.title.map((line) => <span key={line}>{line}</span>)}
            </h1>
            <p className="hero__description">{content.hero.description}</p>
            <a className="button button--primary" href="#how-it-works">
              {content.hero.cta}
              <span className="button__arrow" aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="hero-visual" role="img" aria-label={content.hero.visual.label}>
            <div className="hero-visual__halo" aria-hidden="true" />
            <div className="map-card" aria-hidden="true">
              <div className="map-card__road map-card__road--one" />
              <div className="map-card__road map-card__road--two" />
              <div className="map-card__road map-card__road--three" />
              <div className="map-card__park map-card__park--one" />
              <div className="map-card__park map-card__park--two" />
              <span className="map-pin map-pin--main"><span>P</span></span>
              <span className="map-pin map-pin--one"><span>P</span></span>
              <span className="map-pin map-pin--two"><span>P</span></span>
            </div>
            <div className="preview-card">
              <div className="preview-card__topline">
                <span className="preview-card__icon" aria-hidden="true">P</span>
                <span>{content.hero.visual.title}</span>
                <span className="preview-card__dots" aria-hidden="true">•••</span>
              </div>
              <div className="preview-card__destination">
                <span className="preview-card__label">{content.hero.visual.destinationLabel}</span>
                <span className="preview-card__placeholder">
                  <span className="preview-card__search-icon" aria-hidden="true" />
                  {content.hero.visual.destinationPlaceholder}
                </span>
              </div>
              <div className="preview-card__comparison">
                <span className="preview-card__comparison-mark" aria-hidden="true">↗</span>
                <span>
                  <strong>{content.hero.visual.compareTitle}</strong>
                  <small>{content.hero.visual.compareDescription}</small>
                </span>
              </div>
            </div>
            <div className="voice-chip" aria-hidden="true">
              <span className="voice-chip__bars"><i /><i /><i /><i /><i /></span>
            </div>
          </div>
        </section>

        <section
          className="how-section section-shell section-shell--tinted"
          id={content.howItWorks.id}
          aria-labelledby="how-title"
        >
          <SectionHeading
            eyebrow={content.howItWorks.eyebrow}
            title={content.howItWorks.title}
            description={content.howItWorks.description}
            headingId={content.howItWorks.headingId}
            centered
          />
          <div className="steps-grid">
            {content.howItWorks.steps.map((step) => (
              <article className="step-card" key={step.number}>
                <span className="step-card__number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="features-section section-shell"
          id={content.features.id}
          aria-labelledby="features-title"
        >
          <SectionHeading
            eyebrow={content.features.eyebrow}
            title={content.features.title}
            description={content.features.description}
            headingId={content.features.headingId}
            centered
          />
          <div className="features-grid">
            {content.features.items.map((item) => (
              <article className="feature-card" key={item.number}>
                <span className={`feature-card__mark feature-card__mark--${item.number}`} aria-hidden="true">
                  {item.number}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="faq-section section-shell section-shell--tinted"
          id={content.faq.id}
          aria-labelledby="faq-title"
        >
          <SectionHeading
            eyebrow={content.faq.eyebrow}
            title={content.faq.title}
            headingId={content.faq.headingId}
            centered
          />
          <div className="faq-list">
            {content.faq.items.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>
                  <span>{item.question}</span>
                  <span className="faq-item__toggle" aria-hidden="true" />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section
          className="waitlist-section section-shell"
          id={content.waitlist.id}
          aria-labelledby="waitlist-title"
        >
          <div className="waitlist-card">
            <span className="waitlist-card__decoration" aria-hidden="true">P</span>
            <p className="eyebrow eyebrow--light">{content.waitlist.eyebrow}</p>
            <h2 id="waitlist-title">{content.waitlist.title}</h2>
            <p className="waitlist-card__description">{content.waitlist.description}</p>
            <button className="button button--disabled" type="button" disabled>
              {content.waitlist.status}
            </button>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <a className="brand brand--footer" href="#top" aria-label={content.brand.homeLabel}>
            <span className="brand__mark" aria-hidden="true">P</span>
            <span>{content.brand.name}</span>
          </a>
          <p>{content.footer.description}</p>
          <a className="site-footer__top" href="#top">
            {content.footer.backToTop}<span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </>
  )
}

export default App
