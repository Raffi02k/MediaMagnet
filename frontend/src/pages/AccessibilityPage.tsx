import { PageMeta } from '../components/PageMeta';
import { site } from '../content/siteContent';
import {
  SmartphoneIcon,
  TypeIcon,
  KeyboardIcon,
  CodeIcon,
  ZoomInIcon,
  ContrastIcon,
  ListTreeIcon,
  TargetIcon,
  MessageSquareIcon,
  ActivityIcon
} from '../components/LegalIcons';
import '../styles/legal.css';

export default function AccessibilityPage() {
  return (
    <div className="legal-page page-transition">
      <PageMeta
        title="Tillgänglighet & WCAG"
        description="Läs om MediaMagnets arbete med digital tillgänglighet enligt WCAG 2.1 AA. Vårt mål är en sajt som är enkel och tillgänglig för alla."
      />

      <div className="container">
        <header className="legal-header">
          <div className="legal-meta-bar">
            <span className="legal-pill-tag">TILLGÄNGLIGHET</span>
            <span className="legal-pill-tag">WCAG 2.1 AA</span>
            <span className="legal-pill-tag">SENAST UPPDATERAD 2026</span>
          </div>

          <h1 className="legal-h1">En webbplats tillgänglig för alla</h1>
          <p className="legal-lead">
            Vi strävar efter att MediaMagnets hemsida och alla digitala lösningar vi bygger ska vara enkla och tillgängliga att använda för alla besökare, oavsett enhet eller förutsättningar.
          </p>
        </header>

        {/* 4 Overview Quick Cards */}
        <div className="legal-overview-grid">
          <div className="legal-overview-card">
            <span className="legal-overview-icon" aria-hidden="true">
              <SmartphoneIcon />
            </span>
            <span className="legal-overview-label">RESPONSIVITET</span>
            <p className="legal-overview-val">100 % mobilanpassad</p>
          </div>

          <div className="legal-overview-card">
            <span className="legal-overview-icon" aria-hidden="true">
              <TypeIcon />
            </span>
            <span className="legal-overview-label">LÄSBARHET</span>
            <p className="legal-overview-val">Optimerade kontraster</p>
          </div>

          <div className="legal-overview-card">
            <span className="legal-overview-icon" aria-hidden="true">
              <KeyboardIcon />
            </span>
            <span className="legal-overview-label">TANGENTBORD</span>
            <p className="legal-overview-val">Fullt navigerbar</p>
          </div>

          <div className="legal-overview-card">
            <span className="legal-overview-icon" aria-hidden="true">
              <CodeIcon />
            </span>
            <span className="legal-overview-label">SEMANTIK</span>
            <p className="legal-overview-val">HTML5 & ARIA-stöd</p>
          </div>
        </div>

        {/* Section: Våra tillgänglighetsprinciper */}
        <section className="legal-section">
          <span className="legal-section-eyebrow">HUR VI ARBETAR MED TILLGÄNGLIGHET</span>
          <h2 className="legal-section-h2">Tekniska och visuella standarder</h2>

          <div className="legal-cards-grid">
            <div className="legal-card">
              <div className="legal-card-header">
                <div className="legal-card-icon-wrap" aria-hidden="true">
                  <ZoomInIcon />
                </div>
                <h3>Skalbarhet & zoom</h3>
              </div>
              <p>
                Innehåll och text kan zoomas och förstoras upp till 200 % i webbläsaren utan att layouten bryts eller information försvinner.
              </p>
            </div>

            <div className="legal-card">
              <div className="legal-card-header">
                <div className="legal-card-icon-wrap" aria-hidden="true">
                  <ContrastIcon />
                </div>
                <h3>Färgkontraster & tydlighet</h3>
              </div>
              <p>
                Texter och interaktiva element är utformade med godkända kontrastförhållanden mot bakgrunder för att underlätta för personer med nedsatt syn.
              </p>
            </div>

            <div className="legal-card">
              <div className="legal-card-header">
                <div className="legal-card-icon-wrap" aria-hidden="true">
                  <ListTreeIcon />
                </div>
                <h3>Tydlig rubrikstruktur</h3>
              </div>
              <p>
                Alla sidor är uppbyggda med semantisk HTML och logisk rubrikhierarki (H1, H2, H3), vilket gör navigering med skärmläsare smidig.
              </p>
            </div>

            <div className="legal-card">
              <div className="legal-card-header">
                <div className="legal-card-icon-wrap" aria-hidden="true">
                  <TargetIcon />
                </div>
                <h3>Synliga fokusindikatorer</h3>
              </div>
              <p>
                När du navigerar med tangentbordet visas tydliga fokusmarkeringar runt knappar, länkar och formulärfält.
              </p>
            </div>
          </div>
        </section>

        {/* Section: Rapportera brister */}
        <section className="legal-section">
          <span className="legal-section-eyebrow">FEEDBACK & KONTAKT</span>
          <h2 className="legal-section-h2">Hjälp oss att bli ännu bättre</h2>

          <div className="legal-cards-grid">
            <div className="legal-card">
              <div className="legal-card-header">
                <div className="legal-card-icon-wrap" aria-hidden="true">
                  <MessageSquareIcon />
                </div>
                <h3>Upplever du problem med tillgängligheten?</h3>
              </div>
              <p>
                Om du upptäcker brister i tillgängligheten eller behöver innehåll i ett annat format, hör gärna av dig till oss på{' '}
                <a href={`mailto:${site.email}`} style={{ color: 'var(--blue)', fontWeight: 600 }}>
                  {site.email}
                </a>
                . Vi åtgärdar eventuella problem så snabbt som möjligt.
              </p>
            </div>

            <div className="legal-card">
              <div className="legal-card-header">
                <div className="legal-card-icon-wrap" aria-hidden="true">
                  <ActivityIcon />
                </div>
                <h3>Kontinuerlig utveckling</h3>
              </div>
              <p>
                Vi testar löpande vår webbplats med moderna verktyg som Lighthouse och skärmläsare för att säkerställa hög tillgänglighet och snabb prestanda.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
