import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import '../styles/legal.css';
import '../styles/locations.css';

interface FaqCategory {
  title: string;
  items: {
    question: string;
    answer: string;
  }[];
}

const faqCategories: FaqCategory[] = [
  {
    title: 'Allmänt & Samarbete',
    items: [
      {
        question: 'Hur börjar ett projekt?',
        answer:
          'Vi börjar med ett kort och förutsättningslöst samtal där du berättar om företaget, vad du säljer, vilka kunder du vill nå och vad den nya hemsidan ska hjälpa dig att uppnå. Därefter tar jag fram ett tydligt förslag med fast pris.'
      },
      {
        question: 'Varför välja MediaMagnet framför en storbyrå?',
        answer:
          'Hos oss slipper du dyra byråpåslag för innerstadskontor och krångliga mellanhänder. Du har direktkontakt med mig (Raffi) som faktiskt bygger och designar din sajt, med svar inom 24 timmar och fullt fokus på ditt resultat.'
      },
      {
        question: 'Hur snabbt kan vi komma igång?',
        answer:
          'Oftast kan vi ha vårt första introduktionssamtal inom 24 till 48 timmar och starta själva projektet inom en vecka. En normal hemsida lanseras vanligen inom 2 till 3 veckor.'
      },
      {
        question: 'Arbetar ni endast i Trollhättan eller i hela Sverige?',
        answer:
          'Vi utgår från Trollhättan men arbetar helt digitalt och har kunder över hela Sverige, från Stockholm och Göteborg till Malmö, Uppsala och Norrland.'
      }
    ]
  },
  {
    title: 'Hemsidor, Teknik & Design',
    items: [
      {
        question: 'Vilken teknik bygger ni hemsidorna i?',
        answer:
          'Vi bygger moderna, skräddarsydda webbplatser med React, TypeScript och blixtsnabb kod. Till skillnad från gamla WordPress-teman med dussintals sega tillägg ger detta en extremt snabb laddtid, hög säkerhet och fantastisk användarupplevelse.'
      },
      {
        question: 'Bygger ni nya hemsidor eller gör ni redesigns?',
        answer:
          'Både och! Vi kan antingen bygga en helt ny företagshemsida från grunden eller göra en modern redesign av en befintlig webbplats som känns inaktuell eller svårnavigerad.'
      },
      {
        question: 'Är hemsidan anpassad för mobiler?',
        answer:
          'Självklart. Idag kommer mer än 60-70 % av besökarna från mobiler. Alla våra hemsidor byggs med "mobile-first" fokus och ser lika bra ut på telefoner som på surfplattor och stora datorskärmar.'
      },
      {
        question: 'Gör ni även digitala menyboards?',
        answer:
          'Ja! För restauranger, caféer, kiosker och butiker designar vi visuella, säljande digitala menyboards i 16:9-format för TV-skärmar med menyer, priser och kampanjer.'
      }
    ]
  },
  {
    title: 'Google, Lokal SEO & Reviews',
    items: [
      {
        question: 'Hur hjälper ni oss att synas högre på Google?',
        answer:
          'Vi bygger en tekniskt ren grund för SEO: strukturerade tjänstesidor, sökordsanpassat innehåll, snabb laddtid, interna länkar och korrekta metadata som matchar vad potentiella kunder faktiskt söker efter.'
      },
      {
        question: 'Optimerar ni vår Google Företagsprofil (Google Maps)?',
        answer:
          'Ja! Lokal synlighet på Google Maps är avgörande för lokala hantverkare, restauranger och tjänsteföretag. Vi hjälper er optimera er profil så att ni dyker upp vid lokala sökningar.'
      },
      {
        question: 'Hur kan ni hjälpa oss med Google-recensioner?',
        answer:
          'Vi hjälper er skapa en smidig rutin för att be nöjda kunder om recensioner (t.ex. via direktlänk eller QR-kod) och lyfter fram era omdömen som starkt social proof på hemsidan så att nya besökare vågar välja er.'
      }
    ]
  },
  {
    title: 'Priser, Avtal & Betalning',
    items: [
      {
        question: 'Vad kostar det att anlita MediaMagnet?',
        answer:
          'Vi tror på fullständig transparens och fasta priser. En komplett, professionell företagshemsida kostar från 6 900 kr. Vi har även avancerade lösningar och digitala menyboards.'
      },
      {
        question: 'Finns det några dolda kostnader eller bindningstider?',
        answer:
          'Nej, inga dolda kostnader och inga bindningstider på hemsidan. Du äger din webbplats helt och hållet.'
      },
      {
        question: 'Vad ingår i era löpande servicepaket?',
        answer:
          'I våra månadspaket (från 495 kr/mån) ingår snabb molnhosting, SSL-certifikat, säkerhetskopiering och löpande hjälp när du vill byta ut bilder, lägga till texter eller göra mindre justeringar.'
      }
    ]
  }
];

export default function FaqPage() {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    'Allmänt & Samarbete-0': true,
    'Hemsidor, Teknik & Design-0': true
  });

  const toggleItem = (category: string, index: number) => {
    const key = `${category}-${index}`;
    setOpenItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="legal-page page-transition">
      <PageMeta
        title="Vanliga frågor & svar (FAQ)"
        description="Få svar på vanliga frågor om att bygga hemsida med MediaMagnet: priser, tidsplaner, teknik, lokal Google-SEO, reviews och hosting."
      />

      <div className="container">
        <header className="legal-header">
          <div className="legal-meta-bar">
            <span className="legal-pill-tag">VANLIGA FRÅGOR</span>
            <span className="legal-pill-tag">KUNSKAPSBAS</span>
            <span className="legal-pill-tag">ALLT DU BEHÖVER VETA</span>
          </div>

          <h1 className="legal-h1">Det ni undrar innan ni hör av er</h1>
          <p className="legal-lead">
            Här hittar du svar på de vanligaste frågorna om hur vi bygger hemsidor, vad det kostar, tidsplaner, Google-optimering och löpande support.
          </p>
        </header>

        {faqCategories.map(category => (
          <div key={category.title} className="faq-category-wrap">
            <div className="faq-category-header">
              <h3>{category.title}</h3>
            </div>

            <div className="location-faq-accordion" style={{ marginTop: 0 }}>
              {category.items.map((item, index) => {
                const key = `${category.title}-${index}`;
                const isOpen = Boolean(openItems[key]);

                return (
                  <div
                    key={item.question}
                    className={`location-faq-item${isOpen ? ' open' : ''}`}
                  >
                    <button
                      type="button"
                      className="location-faq-button"
                      onClick={() => toggleItem(category.title, index)}
                      aria-expanded={isOpen}
                    >
                      <div className="faq-question-wrap">
                        <span className="faq-item-number">0{index + 1}</span>
                        <span className="faq-item-question">{item.question}</span>
                      </div>
                      <span className="faq-toggle-icon" aria-hidden="true">
                        {isOpen ? '×' : '+'}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="faq-item-answer">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Bottom CTA */}
        <section className="location-bottom-cta" style={{ width: '100%', marginTop: '60px' }}>
          <div className="location-bottom-cta-inner">
            <span className="location-eyebrow" style={{ color: 'var(--lime)' }}>
              HAR DU EN ANNAN FRÅGA?
            </span>
            <h2>Vi hjälper dig gärna vidare</h2>
            <p>
              Hittade du inte svaret du sökte? Kontakta oss via telefon eller formulär så återkommer vi inom 24 timmar.
            </p>
            <div className="location-bottom-cta-actions">
              <Link to="/contact" className="cta-pill-button-white">
                Kontakta oss <span>→</span>
              </Link>
              <Link to="/pricing" className="cta-pill-button-outline">
                Se priser och paket
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
