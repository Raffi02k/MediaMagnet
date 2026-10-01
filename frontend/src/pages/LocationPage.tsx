import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { getLocationBySlug } from '../data/locations';
import '../styles/locations.css';

function UnderlineStroke() {
  return (
    <svg className="brush-stroke" viewBox="0 0 260 22" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
      <path d="M4 14C65 5 175 3 256 12C205 18 95 19 18 18" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function OvalStroke() {
  return (
    <svg className="oval-stroke" viewBox="0 0 290 85" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
      <path d="M14 44C12 20 65 7 145 7C228 7 280 22 278 46C275 67 220 78 140 77C60 76 10 65 16 44" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export default function LocationPage() {
  const { slug } = useParams<{ slug: string }>();
  const location = slug ? getLocationBySlug(slug) : undefined;
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  if (!location) {
    return <Navigate to="/services" replace />;
  }

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(prev => (prev === index ? null : index));
  };

  return (
    <div className="location-page page-transition">
      <PageMeta
        title={location.metaTitle}
        description={location.metaDescription}
      />

      {/* Hero Section */}
      <section className="location-hero">
        <div className="container">
          <div className="location-breadcrumb-wrap">
            <Link to="/services" className="location-breadcrumb">
              ← Alla tjänster
            </Link>
          </div>

          <div className="location-hero-grid">
            <div className="location-hero-main">
              <span className="location-eyebrow">
                WEBBYRÅ · WEBBUTVECKLING · {location.name.toUpperCase()}
              </span>

              <h1 className="location-h1">
                Webbyrå i{' '}
                <span className="accent-underlined">
                  {location.name}
                  <UnderlineStroke />
                </span>
              </h1>

              <p className="location-lead">{location.heroSubtitle}</p>

              <div className="location-quick-answer">
                <span className="location-quick-answer-label">KORT SVAR</span>
                <p>{location.shortAnswer}</p>
              </div>
            </div>

            <div className="location-side-card">
              <div className="location-card-badges">
                <span className="badge-pill-rose">{location.name}</span>
                <span className="badge-pill-dark">FAST PRIS</span>
              </div>

              <div>
                <h4>VI BYGGER I</h4>
                <p className="location-areas-list">
                  {location.nearbyAreas.join(' · ')}
                </p>
              </div>

              <p>
                Digitalt med företag i hela {location.region}, på distans eller på plats efter behov.
              </p>

              <Link to="/contact" className="location-cta-btn">
                Starta ert projekt <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section ("DET VI GÖR I [ORT]") */}
      <section className="location-services-section">
        <div className="container">
          <div className="location-section-header">
            <span className="location-eyebrow">VÅRT ARBETE I {location.name.toUpperCase()}</span>
            <h2 className="location-section-title">
              Allt ni behöver för att{' '}
              <span className="accent-oval">
                bli valda online.
                <OvalStroke />
              </span>
            </h2>
          </div>

          <div className="location-services-grid">
            {location.services.map(item => (
              <Link
                key={item.number}
                to={item.href}
                className={`location-service-card${item.highlight ? ' highlight' : ''}`}
              >
                <div className="location-service-card-top">
                  <span className="service-card-number">{item.number}</span>
                  <span className="service-card-arrow" aria-hidden="true">↗</span>
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <div className="service-card-price">{item.priceNote}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* USPs Section ("VARFÖR MEDIAMAGNET I [ORT]") */}
      <section className="location-usps-section">
        <div className="container">
          <div className="location-section-header">
            <span className="location-eyebrow">VARFÖR MEDIAMAGNET I {location.name.toUpperCase()}</span>
            <h2 className="location-section-title">
              En webbpartner som känns som ert{' '}
              <span className="accent-oval">
                eget team
                <OvalStroke />
              </span>
            </h2>
          </div>

          <div className="location-usps-grid">
            {location.usps.map(usp => (
              <article key={usp.number} className="location-usp-card">
                <span className="usp-card-number">{usp.number}</span>
                <h3>{usp.title}</h3>
                <p>{usp.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section ("VANLIGA FRÅGOR · [ORT]") */}
      <section className="location-faq-section">
        <div className="container">
          <div className="faq-header-top">
            <span className="location-eyebrow">VANLIGA FRÅGOR · {location.name.toUpperCase()}</span>
            <span className="badge-pill-asterisk">INGA ASTERISKER</span>
          </div>

          <h2 className="location-section-title">
            Det ni <span className="faq-highlight-pill">undrar</span> innan ni hör av er
          </h2>

          <div className="location-faq-accordion">
            {location.faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={faq.question}
                  className={`location-faq-item${isOpen ? ' open' : ''}`}
                >
                  <button
                    type="button"
                    className="location-faq-button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                  >
                    <div className="faq-question-wrap">
                      <span className="faq-item-number">0{index + 1}</span>
                      <span className="faq-item-question">{faq.question}</span>
                    </div>
                    <span className="faq-toggle-icon" aria-hidden="true">
                      {isOpen ? '×' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="faq-item-answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="location-bottom-cta">
        <div className="location-bottom-cta-inner">
          <span className="location-eyebrow" style={{ color: 'var(--lime)' }}>
            NÄSTA STEG I {location.name.toUpperCase()}
          </span>
          <h2>Redo för en modernare hemsida i {location.name}?</h2>
          <p>
            Boka ett förutsättningslöst introduktionssamtal eller be om en offert. Vi återkommer alltid inom 24 timmar med ett tydligt förslag till fast pris.
          </p>
          <div className="location-bottom-cta-actions">
            <Link to="/contact" className="cta-pill-button-white">
              Boka introduktionssamtal <span>→</span>
            </Link>
            <Link to="/pricing" className="cta-pill-button-outline">
              Se våra fasta priser
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
