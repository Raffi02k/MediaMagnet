import { PageMeta } from '../components/PageMeta';
import { site } from '../content/siteContent';
import {
  BuildingIcon,
  ScaleIcon,
  ClockIcon,
  MailIcon,
  UserIcon,
  FileTextIcon,
  PhoneIcon,
  DownloadIcon,
  EditIcon,
  TrashIcon,
  ShieldBanIcon,
  LockIcon,
  ShieldCheckIcon
} from '../components/LegalIcons';
import '../styles/legal.css';

export default function PrivacyPage() {
  return (
    <div className="legal-page page-transition">
      <PageMeta
        title="Integritet & GDPR"
        description="Läs om hur MediaMagnet hanterar personuppgifter, GDPR och din integritet. Vi tror på transparens och samlar aldrig mer information än vad som behövs."
      />

      <div className="container">
        <header className="legal-header">
          <div className="legal-meta-bar">
            <span className="legal-pill-tag">INTEGRITET</span>
            <span className="legal-pill-tag">GDPR</span>
            <span className="legal-pill-tag">SENAST UPPDATERAD 2026</span>
          </div>

          <h1 className="legal-h1">Era uppgifter, i trygga händer</h1>
          <p className="legal-lead">
            Vi tror på transparens, även när det gäller data. Här förklarar vi vad vi samlar in, varför, och vilka rättigheter du har.
          </p>
        </header>

        {/* 4 Overview Quick Cards */}
        <div className="legal-overview-grid">
          <div className="legal-overview-card">
            <span className="legal-overview-icon" aria-hidden="true">
              <BuildingIcon />
            </span>
            <span className="legal-overview-label">ANSVARIG</span>
            <p className="legal-overview-val">{site.name} ({site.founder})</p>
          </div>

          <div className="legal-overview-card">
            <span className="legal-overview-icon" aria-hidden="true">
              <ScaleIcon />
            </span>
            <span className="legal-overview-label">LAGLIG GRUND</span>
            <p className="legal-overview-val">Berättigat intresse & avtal</p>
          </div>

          <div className="legal-overview-card">
            <span className="legal-overview-icon" aria-hidden="true">
              <ClockIcon />
            </span>
            <span className="legal-overview-label">LAGRINGSTID</span>
            <p className="legal-overview-val">Upp till 24 månader</p>
          </div>

          <div className="legal-overview-card">
            <span className="legal-overview-icon" aria-hidden="true">
              <MailIcon />
            </span>
            <span className="legal-overview-label">KONTAKT</span>
            <p className="legal-overview-val">{site.email}</p>
          </div>
        </div>

        {/* Section: Vilka uppgifter vi samlar in */}
        <section className="legal-section">
          <span className="legal-section-eyebrow">VILKA UPPGIFTER VI SAMLAR IN</span>
          <h2 className="legal-section-h2">Aldrig mer än vad som behövs för att svara dig</h2>

          <div className="legal-cards-grid">
            <div className="legal-card">
              <div className="legal-card-header">
                <div className="legal-card-icon-wrap" aria-hidden="true">
                  <UserIcon />
                </div>
                <h3>Namn & företagsnamn</h3>
              </div>
              <p>För att veta vem vi pratar med och kunna återkoppla rätt.</p>
            </div>

            <div className="legal-card">
              <div className="legal-card-header">
                <div className="legal-card-icon-wrap" aria-hidden="true">
                  <MailIcon />
                </div>
                <h3>E-postadress</h3>
              </div>
              <p>För att besvara din förfrågan och skicka offert eller projektunderlag.</p>
            </div>

            <div className="legal-card">
              <div className="legal-card-header">
                <div className="legal-card-icon-wrap" aria-hidden="true">
                  <FileTextIcon />
                </div>
                <h3>Ditt meddelande</h3>
              </div>
              <p>För att förstå vad du behöver hjälp med och förbereda ett relevant svar.</p>
            </div>

            <div className="legal-card">
              <div className="legal-card-header">
                <div className="legal-card-icon-wrap" aria-hidden="true">
                  <PhoneIcon />
                </div>
                <h3>Telefonnummer</h3>
              </div>
              <p>Endast när du själv ber oss ringa upp dig eller vill ha kontakt via telefon.</p>
            </div>
          </div>
        </section>

        {/* Section: Dina rättigheter */}
        <section className="legal-section">
          <span className="legal-section-eyebrow">DINA RÄTTIGHETER</span>
          <h2 className="legal-section-h2">Du bestämmer över dina uppgifter</h2>

          <div className="legal-cards-grid">
            <div className="legal-card">
              <div className="legal-card-header">
                <div className="legal-card-icon-wrap" aria-hidden="true">
                  <DownloadIcon />
                </div>
                <h3>Få ett utdrag</h3>
              </div>
              <p>
                Du har rätt att kostnadsfritt begära information om vilka personuppgifter vi har sparade om dig och hur de behandlas.
              </p>
            </div>

            <div className="legal-card">
              <div className="legal-card-header">
                <div className="legal-card-icon-wrap" aria-hidden="true">
                  <EditIcon />
                </div>
                <h3>Rätta uppgifter</h3>
              </div>
              <p>
                Om en uppgift är felaktig, inaktuell eller ofullständig har du rätt att få den rättad utan onödigt dröjsmål.
              </p>
            </div>

            <div className="legal-card">
              <div className="legal-card-header">
                <div className="legal-card-icon-wrap" aria-hidden="true">
                  <TrashIcon />
                </div>
                <h3>Radera uppgifter</h3>
              </div>
              <p>
                Du kan när som helst begära att dina personuppgifter raderas när de inte längre krävs för det ursprungliga ändamålet.
              </p>
            </div>

            <div className="legal-card">
              <div className="legal-card-header">
                <div className="legal-card-icon-wrap" aria-hidden="true">
                  <ShieldBanIcon />
                </div>
                <h3>Invända mot behandling</h3>
              </div>
              <p>
                Du har rätt att invända mot behandlingen av dina uppgifter när den grundar sig på vårt berättigade intresse.
              </p>
            </div>
          </div>
        </section>

        {/* Section: Säkerhet & lagring */}
        <section className="legal-section">
          <span className="legal-section-eyebrow">SÄKERHET & PRINCIPER</span>
          <h2 className="legal-section-h2">Hur vi skyddar och hanterar informationen</h2>

          <div className="legal-cards-grid">
            <div className="legal-card">
              <div className="legal-card-header">
                <div className="legal-card-icon-wrap" aria-hidden="true">
                  <LockIcon />
                </div>
                <h3>Krypterad och säker överföring</h3>
              </div>
              <p>
                All trafik mellan dig och vår webbplats sker via krypterad HTTPS (SSL). Data lagras på säkra servrar med begränsad behörighet.
              </p>
            </div>

            <div className="legal-card">
              <div className="legal-card-header">
                <div className="legal-card-icon-wrap" aria-hidden="true">
                  <ShieldCheckIcon />
                </div>
                <h3>Ingen försäljning av uppgifter</h3>
              </div>
              <p>
                Vi säljer, hyr eller överlåter aldrig dina personuppgifter till tredje part eller externa marknadsföringsföretag.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
