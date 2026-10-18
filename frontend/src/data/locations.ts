export interface LocationServiceItem {
  number: string;
  title: string;
  description: string;
  priceNote: string;
  href: string;
  highlight?: boolean;
}

export interface LocationUspItem {
  number: string;
  title: string;
  description: string;
}

export interface LocationFaqItem {
  question: string;
  answer: string;
}

export interface LocationData {
  slug: string;
  name: string;
  region: string;
  nearbyAreas: string[];
  heroTitle: string;
  heroSubtitle: string;
  shortAnswer: string;
  metaTitle: string;
  metaDescription: string;
  services: LocationServiceItem[];
  usps: LocationUspItem[];
  faqs: LocationFaqItem[];
}

const rawLocations: LocationData[] = [
  {
    slug: 'stockholm',
    name: 'Stockholm',
    region: 'Stockholms län & Mälardalen',
    nearbyAreas: ['Stockholm', 'Solna', 'Sundbyberg', 'Nacka', 'Sollentuna', 'Täby', 'Danderyd', 'Södertälje'],
    heroTitle: 'Webbyrå i Stockholm',
    heroSubtitle:
      'MediaMagnet hjälper företag i Stockholm och Mälardalen att bygga moderna hemsidor och stärka sin digitala närvaro med webbdesign, lokal SEO och löpande support till fast pris. Tydliga leveranser, inga dolda timarvoden.',
    shortAnswer:
      'MediaMagnet är en webbyrå för företag i Stockholm. Vi bygger snabba, säljande hemsidor i modern teknik (React/TypeScript), optimerar för Google och hjälper er vinna fler lokala kunder till fast pris från 6 900 kr med personlig kontakt och svar inom 24 timmar.',
    metaTitle: 'Webbyrå Stockholm | Skräddarsydd Webbdesign & Hemsidor till Fast Pris',
    metaDescription:
      'Söker du webbyrå i Stockholm? MediaMagnet bygger moderna, blixtsnabba hemsidor med lokal SEO och tydliga kontaktvägar till fast pris. Inga timarvoden.',
    services: [
      {
        number: '01',
        title: 'Webbdesign & Utveckling i Stockholm',
        description: 'Skräddarsydd ny hemsida eller redesign med blixtsnabb kod i React och tydligt mobilfokus som gör att besökare väljer er.',
        priceNote: 'från 6 900 kr',
        href: '/services/webbdesign-utveckling',
        highlight: true
      },
      {
        number: '02',
        title: 'Google & Lokal SEO i Stockholm',
        description: 'Sökordsoptimering, Google Företagsprofil (Google Maps) och ren teknisk struktur så potentiella kunder i Stockholm hittar er.',
        priceNote: 'ingår / från 1 900 kr/mån',
        href: '/services/google-lokal-seo'
      },
      {
        number: '03',
        title: 'Reviews & Social Proof i Stockholm',
        description: 'Google-recensioner, QR-flöden och synliga kundbetyg på hemsidan som skapar omedelbart förtroende.',
        priceNote: 'från 1 900 kr/mån',
        href: '/services/reviews-social-proof'
      },
      {
        number: '04',
        title: 'Hosting & Löpande Hjälp i Stockholm',
        description: 'Trygg molnhosting, säkerhetskopiering och löpande ändringar av texter, bilder och funktioner.',
        priceNote: 'från 495 kr/mån',
        href: '/services/hosting-lopande-hjalp'
      }
    ],
    usps: [
      {
        number: '01',
        title: 'Fast pris, inga överraskningar',
        description: 'Ni vet alltid vad hemsidan kostar från start. Från 6 900 kr utan tickande timtaxor.'
      },
      {
        number: '02',
        title: 'En kontaktperson (Raffi)',
        description: 'Direktkontakt med designern och utvecklaren som faktiskt bygger sidan. Snabba svar inom 24 timmar.'
      },
      {
        number: '03',
        title: 'Byggt för att bli vald',
        description: 'Inte bara snygg design, utan tydliga tjänster, smarta kontaktvägar och blixtsnabb laddtid på alla enheter.'
      },
      {
        number: '04',
        title: 'Hela kedjan från start till drift',
        description: 'Design, modern kod, SEO-grund och teknisk förvaltning samlat under ett och samma tak.'
      }
    ],
    faqs: [
      {
        question: 'Har ni kontor i Stockholm?',
        answer:
          'Vi utgår från Trollhättan och arbetar digitalt med företag i hela Stockholm och Sverige. Vi har smidiga avstämningar via video och telefon, vilket gör att ni slipper betala för dyra innerstadskontor och istället får maximal kvalitet för pengarna.'
      },
      {
        question: 'Hur hjälper ni vårt företag att synas på Google i Stockholm?',
        answer:
          'Vi sätter upp en tekniskt ren grund, optimerar sidstrukturen och era lokala sökord, samt hjälper er med Google Företagsprofil (Google Maps) så att potentiella kunder i Stockholm hittar er direkt.'
      },
      {
        question: 'Vad kostar en ny hemsida hos MediaMagnet?',
        answer:
          'Våra kompletta företagshemsidor har fast pris från 6 900 kr. Vi har även förmånliga servicepaket för hosting, drift och vidareutveckling från 495 kr/mån.'
      },
      {
        question: 'Hur lång tid tar det innan hemsidan är klar?',
        answer:
          'Normalt är en ny hemsida färdigutvecklad och lanserad inom 2 till 3 veckor efter att vi har gått igenom ert material och era mål.'
      }
    ]
  },
  {
    slug: 'goteborg',
    name: 'Göteborg',
    region: 'Västra Götalands län & Västsverige',
    nearbyAreas: ['Göteborg', 'Mölndal', 'Partille', 'Kungälv', 'Lerum', 'Borås', 'Kungsbacka'],
    heroTitle: 'Webbyrå i Göteborg',
    heroSubtitle:
      'MediaMagnet hjälper företag i Göteborg och Västsverige att bygga moderna hemsidor och stärka sin digitala närvaro med webbdesign, lokal SEO och löpande support till fast pris. Tydliga leveranser, inga timarvoden.',
    shortAnswer:
      'MediaMagnet är en webbyrå för företag i Göteborg och Västsverige. Vi bygger snabba, säljande hemsidor i modern teknik (React/TypeScript), optimerar för Google och hjälper er vinna fler lokala kunder till fast pris från 6 900 kr med personlig kontakt och svar inom 24 timmar.',
    metaTitle: 'Webbyrå Göteborg | Moderna Hemsidor & Lokal SEO till Fast Pris',
    metaDescription:
      'Webbyrå för företag i Göteborg och Västsverige. Få fler lokala kunder med skräddarsydd webbdesign, snabb kod i React och lokal SEO på Google till fast pris.',
    services: [
      {
        number: '01',
        title: 'Webbdesign & Utveckling i Göteborg',
        description: 'Skräddarsydd hemsida eller redesign med snabb React-frontend och mobilanpassning som förvandlar besökare till kunder.',
        priceNote: 'från 6 900 kr',
        href: '/services/webbdesign-utveckling',
        highlight: true
      },
      {
        number: '02',
        title: 'Google & Lokal SEO i Göteborg',
        description: 'Sökordsoptimering och Google Företagsprofil (Maps) anpassad för att synas starkt i Göteborg och Västra Götaland.',
        priceNote: 'ingår / från 1 900 kr/mån',
        href: '/services/google-lokal-seo'
      },
      {
        number: '03',
        title: 'Reviews & Social Proof i Göteborg',
        description: 'Strategisk hantering och presentation av Google-recensioner för att bygga genuint förtroende.',
        priceNote: 'från 1 900 kr/mån',
        href: '/services/reviews-social-proof'
      },
      {
        number: '04',
        title: 'Hosting & Drift i Göteborg',
        description: 'Säker molndrift, SSL, snabba laddtider och personlig support när ni behöver ändra något.',
        priceNote: 'från 495 kr/mån',
        href: '/services/hosting-lopande-hjalp'
      }
    ],
    usps: [
      {
        number: '01',
        title: 'Fast pris, inte timmar',
        description: 'Ni vet alltid vad fakturan landar på. Inga byråarvoden per timme och inga dolda avgifter.'
      },
      {
        number: '02',
        title: 'En kontaktperson (Raffi)',
        description: 'Ni blir inte ett konto i en anonym jättebyrå. En engagerad person som kan er affär och svarar inom 24 timmar.'
      },
      {
        number: '03',
        title: 'Byggt för att bli vald',
        description: 'Tydliga tjänstepresentationer och korta kontaktvägar som gör det enkelt för era kunder att ta kontakt.'
      },
      {
        number: '04',
        title: 'Hela kedjan på ett ställe',
        description: 'Webbdesign, modern frontendkod, SEO-grund och hosting samlat under samma tak.'
      }
    ],
    faqs: [
      {
        question: 'Har ni kontor i Göteborg?',
        answer:
          'Vi utgår från Västsverige (Trollhättan) och arbetar digitalt med kunder i Göteborg och omnejd. Vi tar möten smidigt på distans eller på plats efter behov, utan dyra byråpåslag.'
      },
      {
        question: 'Kan ni hjälpa oss synas lokalt på Google i Göteborg?',
        answer:
          'Ja! Vi hjälper er att dominera lokala sökningar på Google och Google Maps i Göteborg och Västsverige.'
      },
      {
        question: 'Vad kostar det att bygga en hemsida hos er?',
        answer:
          'Vi levererar kompletta webbprojekt från 6 900 kr som ett engångs fast pris, samt service och drift från 495 kr/mån.'
      },
      {
        question: 'Hur snabbt kan vi komma igång?',
        answer:
          'Vi har snabba ledtider och kan ofta starta ert projekt inom några arbetsdagar efter vårt första samtal.'
      }
    ]
  },
  {
    slug: 'malmo',
    name: 'Malmö',
    region: 'Skåne & Öresundsregionen',
    nearbyAreas: ['Malmö', 'Lund', 'Helsingborg', 'Vellinge', 'Trelleborg', 'Lomma', 'Landskrona'],
    heroTitle: 'Webbyrå i Malmö',
    heroSubtitle:
      'MediaMagnet hjälper företag i Malmö och Skåne att bygga moderna hemsidor och stärka sin digitala närvaro med webbdesign, lokal SEO och löpande support till fast pris. Tydliga leveranser, inga timarvoden.',
    shortAnswer:
      'MediaMagnet är en webbyrå för företag i Malmö och Skåne. Vi bygger snabba, konverterande hemsidor i React, optimerar för lokal SEO och hjälper er vinna fler lokala kunder till fast pris från 6 900 kr.',
    metaTitle: 'Webbyrå Malmö | Skräddarsydd Webbdesign & Hemsidor till Fast Pris',
    metaDescription:
      'Letar du efter webbyrå i Malmö? MediaMagnet bygger säljande, blixtsnabba hemsidor och lokal Google-synlighet till transparent fast pris för företag i Malmö och Skåne.',
    services: [
      {
        number: '01',
        title: 'Webbdesign & Utveckling i Malmö',
        description: 'Skräddarsydd design och modern kod som förvandlar skånska besökare till lojala kunder.',
        priceNote: 'från 6 900 kr',
        href: '/services/webbdesign-utveckling',
        highlight: true
      },
      {
        number: '02',
        title: 'Google & Lokal SEO i Malmö',
        description: 'Lokal sökordsoptimering och Google Maps-placering för stark närvaro i Malmö och Skåne.',
        priceNote: 'ingår / från 1 900 kr/mån',
        href: '/services/google-lokal-seo'
      },
      {
        number: '03',
        title: 'Reviews & Social Proof i Malmö',
        description: 'Bygg lokal trovärdighet med äkta Google Reviews och automatiserad insamling.',
        priceNote: 'från 1 900 kr/mån',
        href: '/services/reviews-social-proof'
      },
      {
        number: '04',
        title: 'Hosting & Service i Malmö',
        description: 'Snabb drift, SSL, säkerhet och fria uppdateringar av ert innehåll.',
        priceNote: 'från 495 kr/mån',
        href: '/services/hosting-lopande-hjalp'
      }
    ],
    usps: [
      {
        number: '01',
        title: 'Fast pris, inte timmar',
        description: 'Tydliga paket och fasta offerter. Inga överraskningar och inga tickande timtaxor.'
      },
      {
        number: '02',
        title: 'En kontaktperson (Raffi)',
        description: 'Direktkontakt med personen som bygger och förvaltar er hemsida, med svar inom 24 timmar.'
      },
      {
        number: '03',
        title: 'Byggt för att bli vald',
        description: 'Snabb laddtid och tydlig struktur som lyfter fram era styrkor gentemot konkurrenterna.'
      },
      {
        number: '04',
        title: 'Mätbart och affärsdrivande',
        description: 'Vi fokuserar på faktiska affärer, leads och förfrågningar framför vaga mätetal.'
      }
    ],
    faqs: [
      {
        question: 'Har ni kontor i Malmö?',
        answer:
          'Vi samarbetar med företag i hela Malmö och Skåne digitalt och smidigt, vilket ger er snabb service till betydligt bättre priser än traditionella storbyråer.'
      },
      {
        question: 'Kan ni hjälpa oss synas lokalt i Malmö & Lund?',
        answer:
          'Absolut. Vi anpassar sökordsstrategin för såväl Malmö stad som hela Öresundsregionen.'
      },
      {
        question: 'Vad kostar en hemsida hos er?',
        answer:
          'Våra hemsidor startar på 6 900 kr som ett engångs fast pris, helt utan bindningstid.'
      },
      {
        question: 'Hur snabbt kan vi lansera?',
        answer:
          'Vi brukar lansera nya hemsidor inom 2 till 3 veckor från projektstart.'
      }
    ]
  },
  {
    slug: 'uppsala',
    name: 'Uppsala',
    region: 'Uppsala län & Mälardalen',
    nearbyAreas: ['Uppsala', 'Enköping', 'Knivsta', 'Bålsta', 'Sigtuna', 'Märsta'],
    heroTitle: 'Webbyrå i Uppsala',
    heroSubtitle:
      'MediaMagnet hjälper företag i Uppsala att bygga moderna hemsidor och stärka sin digitala närvaro med webbdesign, lokal SEO och löpande support till fast pris. Tydliga leveranser, inga timarvoden.',
    shortAnswer:
      'MediaMagnet är en webbyrå för företag i Uppsala. Vi bygger snabba hemsidor i React, optimerar för Google och hjälper er vinna fler lokala kunder till fast pris från 6 900 kr.',
    metaTitle: 'Webbyrå Uppsala | Modern Webbdesign & Hemsidor till Fast Pris',
    metaDescription:
      'Webbyrå i Uppsala. Få en säljande hemsida och stark lokal SEO på Google till transparent fast pris med MediaMagnet.',
    services: [
      {
        number: '01',
        title: 'Webbdesign & Utveckling i Uppsala',
        description: 'Moderna, blixtsnabba hemsidor byggda i React för att göra det enkelt för besökare att bli kunder.',
        priceNote: 'från 6 900 kr',
        href: '/services/webbdesign-utveckling',
        highlight: true
      },
      {
        number: '02',
        title: 'Google & Lokal SEO i Uppsala',
        description: 'Sökordsoptimering och Google Företagsprofil (Maps) för att fånga lokala sökningar i Uppsalaområdet.',
        priceNote: 'ingår / från 1 900 kr/mån',
        href: '/services/google-lokal-seo'
      },
      {
        number: '03',
        title: 'Reviews & Social Proof i Uppsala',
        description: 'Stärk ert varumärke med reviews, Google-omdömen och tydlig förtroendeskapande struktur.',
        priceNote: 'från 1 900 kr/mån',
        href: '/services/reviews-social-proof'
      },
      {
        number: '04',
        title: 'Hosting & Teknisk Hjälp i Uppsala',
        description: 'Säker drift, domänhantering och snabba uppdateringar när ni behöver det.',
        priceNote: 'från 495 kr/mån',
        href: '/services/hosting-lopande-hjalp'
      }
    ],
    usps: [
      {
        number: '01',
        title: 'Fast pris, inga överraskningar',
        description: 'Full kostnadskontroll från dag ett, inga oklara timrapporter.'
      },
      {
        number: '02',
        title: 'En kontaktperson (Raffi)',
        description: 'Alltid direktkontakt med samma utvecklare och designer.'
      },
      {
        number: '03',
        title: 'Hela kedjan på ett ställe',
        description: 'Design, SEO, innehåll och teknisk drift i samma smidiga leverans.'
      },
      {
        number: '04',
        title: 'Mätbart och affärsdrivande',
        description: 'Tydliga mätvärden och fokus på leads och affärer som driver tillväxt.'
      }
    ],
    faqs: [
      {
        question: 'Har ni kontor i Uppsala?',
        answer:
          'Vi arbetar digitalt med kunder i Uppsala och hela Sverige med videomöten och snabb kommunikation.'
      },
      {
        question: 'Hur hjälper ni oss med lokal SEO i Uppsala?',
        answer:
          'Vi sätter upp och optimerar er Google Företagsprofil, integrerar lokala nyckelord och bygger en ren teknisk grund.'
      },
      {
        question: 'Vad kostar era tjänster i Uppsala?',
        answer:
          'Hemsidor från 6 900 kr fast pris och löpande service och hosting från 495 kr/mån.'
      },
      {
        question: 'Hur snabbt kan vi komma igång?',
        answer:
          'Ofta redan inom några arbetsdagar efter vårt första introduktionssamtal.'
      }
    ]
  },
  {
    slug: 'vasteras',
    name: 'Västerås',
    region: 'Västmanland & Mälardalen',
    nearbyAreas: ['Västerås', 'Sala', 'Köping', 'Enköping', 'Hallstahammar', 'Eskilstuna'],
    heroTitle: 'Webbyrå i Västerås',
    heroSubtitle:
      'MediaMagnet hjälper företag i Västerås och Västmanland att bygga moderna hemsidor och stärka sin digitala närvaro med webbdesign, lokal SEO och löpande support till fast pris. Tydliga leveranser, inga timarvoden.',
    shortAnswer:
      'MediaMagnet är en webbyrå för företag i Västerås. Vi utvecklar säljande hemsidor och lokal SEO till fast pris från 6 900 kr med snabb personlig service.',
    metaTitle: 'Webbyrå Västerås | Webbdesign & Hemsidor till Fast Pris',
    metaDescription:
      'Webbyrå i Västerås. Få en professionell, snabb hemsida och lokal SEO på Google till fast pris med MediaMagnet.',
    services: [
      {
        number: '01',
        title: 'Webbdesign & Utveckling i Västerås',
        description: 'Professionell webbdesign och snabb kod i React som ger förtroende från första sekund.',
        priceNote: 'från 6 900 kr',
        href: '/services/webbdesign-utveckling',
        highlight: true
      },
      {
        number: '02',
        title: 'Google & Lokal SEO i Västerås',
        description: 'Klättra på Google och syns högst upp på lokala sökningar och Google Maps i Västerås.',
        priceNote: 'ingår / från 1 900 kr/mån',
        href: '/services/google-lokal-seo'
      },
      {
        number: '03',
        title: 'Reviews & Social Proof i Västerås',
        description: 'Samla in och visa upp fler 5-stjärniga Google-omdömen för maximal konvertering.',
        priceNote: 'från 1 900 kr/mån',
        href: '/services/reviews-social-proof'
      },
      {
        number: '04',
        title: 'Hosting & Support i Västerås',
        description: 'Snabb molnhosting, säkerhet och personlig hjälp vid ändringar.',
        priceNote: 'från 495 kr/mån',
        href: '/services/hosting-lopande-hjalp'
      }
    ],
    usps: [
      {
        number: '01',
        title: 'Fast pris, inte timmar',
        description: 'Inga dolda kostnader, ni vet exakt vad ni betalar.'
      },
      {
        number: '02',
        title: 'En kontaktperson (Raffi)',
        description: 'Smidig kontakt utan byråkrati och snabb respons inom 24 timmar.'
      },
      {
        number: '03',
        title: 'Byggt för att bli vald',
        description: 'Webbplatser anpassade för att konvertera besökare till kunder.'
      },
      {
        number: '04',
        title: 'Mätbart och affärsfokuserat',
        description: 'Tydliga resultat och uppföljning som ger trygghet.'
      }
    ],
    faqs: [
      {
        question: 'Har ni kontor i Västerås?',
        answer:
          'Vi arbetar digitalt och träffar kunder i Västerås via video eller efter överenskommelse.'
      },
      {
        question: 'Hur kan ni hjälpa oss med SEO i Västerås?',
        answer:
          'Vi sökordsoptimerar sidan, optimerar er Google Maps-profil och bygger ren teknisk struktur.'
      },
      {
        question: 'Vad kostar ett projekt?',
        answer:
          'Hemsidor från 6 900 kr fast pris, löpande hosting och service från 495 kr/mån.'
      },
      {
        question: 'Hur snabbt kommer vi igång?',
        answer:
          'Vi kan oftast påbörja projektet inom en vecka.'
      }
    ]
  },
  {
    slug: 'linkoping',
    name: 'Linköping',
    region: 'Östergötland',
    nearbyAreas: ['Linköping', 'Norrköping', 'Motala', 'Mjölby', 'Åtvidaberg', 'Finspång'],
    heroTitle: 'Webbyrå i Linköping',
    heroSubtitle:
      'MediaMagnet hjälper företag i Linköping och Östergötland att bygga moderna hemsidor och stärka sin digitala närvaro med webbdesign, lokal SEO och löpande support till fast pris. Tydliga leveranser, inga timarvoden.',
    shortAnswer:
      'MediaMagnet är en webbyrå för företag i Linköping. Vi bygger snabba hemsidor i React och sätter upp lokal SEO till fast pris från 6 900 kr med personlig kontakt.',
    metaTitle: 'Webbyrå Linköping | Professionell Webbdesign & Hemsidor till Fast Pris',
    metaDescription:
      'Söker du webbyrå i Linköping? MediaMagnet hjälper lokala företag att nå fler kunder med modern webb, snabb kod och lokal SEO.',
    services: [
      {
        number: '01',
        title: 'Webbdesign & Utveckling i Linköping',
        description: 'Tekniskt vass och snygg webbdesign i React som gör det enkelt för kunder att välja er.',
        priceNote: 'från 6 900 kr',
        href: '/services/webbdesign-utveckling',
        highlight: true
      },
      {
        number: '02',
        title: 'Google & Lokal SEO i Linköping',
        description: 'Dominera lokala sökresultat på Google och Google Maps i Linköping och Östergötland.',
        priceNote: 'ingår / från 1 900 kr/mån',
        href: '/services/google-lokal-seo'
      },
      {
        number: '03',
        title: 'Reviews & Social Proof i Linköping',
        description: 'Få fler Google-recensioner och stärk ert förtroende online.',
        priceNote: 'från 1 900 kr/mån',
        href: '/services/reviews-social-proof'
      },
      {
        number: '04',
        title: 'Hosting & Drift i Linköping',
        description: 'Snabb molnhosting, säkerhet och personlig support när ni behöver det.',
        priceNote: 'från 495 kr/mån',
        href: '/services/hosting-lopande-hjalp'
      }
    ],
    usps: [
      {
        number: '01',
        title: 'Fast pris, inte timmar',
        description: 'Tydliga och förutsägbara priser utan löpande överraskningar.'
      },
      {
        number: '02',
        title: 'En kontaktperson (Raffi)',
        description: 'Tät dialog direkt med den som utvecklar och optimerar er sida.'
      },
      {
        number: '03',
        title: 'Hela kedjan på ett ställe',
        description: 'Hemsida, sökoptimering och löpande support under samma tak.'
      },
      {
        number: '04',
        title: 'Mätbart, inte luddigt',
        description: 'Vi fokuserar på konkreta förfrågningar och fler kunder.'
      }
    ],
    faqs: [
      {
        question: 'Har ni kontor i Linköping?',
        answer:
          'Vi jobbar heldigitalt vilket innebär att ni får förstklassig byråleverans utan dyra lokalkostnader inbakade i fakturan.'
      },
      {
        question: 'Kan ni optimera oss för sök i Linköping & Norrköping?',
        answer:
          'Ja, vi kan skapa strukturerad lokal SEO för hela Östergötland.'
      },
      {
        question: 'Vad kostar en ny hemsida?',
        answer:
          'Från 6 900 kr fast pris inklusive mobilanpassning och grundläggande SEO.'
      },
      {
        question: 'Hur bokar vi ett samtal?',
        answer:
          'Fyll i vårt kontaktformulär så återkommer vi inom 24 timmar med datumförslag för ett digitalt möte.'
      }
    ]
  },
  {
    slug: 'orebro',
    name: 'Örebro',
    region: 'Örebro län & Närke',
    nearbyAreas: ['Örebro', 'Kumla', 'Hallsberg', 'Karlskoga', 'Nora', 'Lindesberg'],
    heroTitle: 'Webbyrå i Örebro',
    heroSubtitle:
      'MediaMagnet hjälper företag i Örebro och Närke att bygga moderna hemsidor och stärka sin digitala närvaro med webbdesign, lokal SEO och löpande support till fast pris. Tydliga leveranser, inga timarvoden.',
    shortAnswer:
      'MediaMagnet är en webbyrå för företag i Örebro. Vi bygger hemsidor i React och driver lokal SEO till fast pris från 6 900 kr med snabba leveranser och tydlig kommunikation.',
    metaTitle: 'Webbyrå Örebro | Hemsidor & Webbdesign till Fast Pris',
    metaDescription:
      'Webbyrå i Örebro. Vi hjälper lokala företag i Örebro att synas på Google, få fler leads och konvertera med en modern hemsida.',
    services: [
      {
        number: '01',
        title: 'Webbdesign & Utveckling i Örebro',
        description: 'Professionell och säljande webbdesign i modern frontendteknik (React) anpassad för mobiler och datorer.',
        priceNote: 'från 6 900 kr',
        href: '/services/webbdesign-utveckling',
        highlight: true
      },
      {
        number: '02',
        title: 'Google & Lokal SEO i Örebro',
        description: 'Stärk er lokala synlighet på Google Maps och sökresultat i Örebro och Närke.',
        priceNote: 'ingår / från 1 900 kr/mån',
        href: '/services/google-lokal-seo'
      },
      {
        number: '03',
        title: 'Reviews & Social Proof i Örebro',
        description: 'Bygg lokal trovärdighet med strategisk insamling och presentation av Google Reviews.',
        priceNote: 'från 1 900 kr/mån',
        href: '/services/reviews-social-proof'
      },
      {
        number: '04',
        title: 'Hosting & Service i Örebro',
        description: 'Snabba laddtider, SSL, backup och support när ni behöver uppdatera sidan.',
        priceNote: 'från 495 kr/mån',
        href: '/services/hosting-lopande-hjalp'
      }
    ],
    usps: [
      {
        number: '01',
        title: 'Fast pris, inte timmar',
        description: 'Inga osäkra timmar. Alltid ett tydligt avtalat fast pris.'
      },
      {
        number: '02',
        title: 'En kontaktperson (Raffi)',
        description: 'Personlig och engagerad kontakt som känner till era mål.'
      },
      {
        number: '03',
        title: 'Hela kedjan på ett ställe',
        description: 'Allt från webbdesign till sökordsranking och drift samlat.'
      },
      {
        number: '04',
        title: 'Mätbart, inte luddigt',
        description: 'Tydliga mätetal på samtal, formulär och besökare.'
      }
    ],
    faqs: [
      {
        question: 'Har ni kontor i Örebro?',
        answer:
          'Vi arbetar digitalt och har snabba kontaktvägar med kunder i Örebro och Närke.'
      },
      {
        question: 'Hur snabbt ser man resultat med lokal SEO?',
        answer:
          'Google Företagsprofil kan ge snabba resultat på några veckor, medan organisk ranking brukar stärkas steg för steg inom 2–3 månader.'
      },
      {
        question: 'Vad ingår i en hemsida hos MediaMagnet?',
        answer:
          'Design, mobilanpassning, snabbhet, SEO-grund, kontaktformulär och teknisk driftsättning.'
      },
      {
        question: 'Hur kommer vi i kontakt?',
        answer:
          'Skicka ett meddelande via hemsidan eller ring oss direkt så bokar vi ett inledande samtal.'
      }
    ]
  },
  {
    slug: 'helsingborg',
    name: 'Helsingborg',
    region: 'Nordvästra Skåne',
    nearbyAreas: ['Helsingborg', 'Ängelholm', 'Höganäs', 'Landskrona', 'Åstorp', 'Klippan'],
    heroTitle: 'Webbyrå i Helsingborg',
    heroSubtitle:
      'MediaMagnet hjälper företag i Helsingborg och Nordvästra Skåne att bygga moderna hemsidor och stärka sin digitala närvaro med webbdesign, lokal SEO och löpande support till fast pris. Tydliga leveranser, inga timarvoden.',
    shortAnswer:
      'MediaMagnet är en webbyrå för företag i Helsingborg. Vi bygger moderna hemsidor och sätter upp lokal SEO till fast pris från 6 900 kr med personlig service och snabb återkoppling.',
    metaTitle: 'Webbyrå Helsingborg | Webbdesign & Hemsidor till Fast Pris',
    metaDescription:
      'Webbyrå i Helsingborg. Få fler lokala kunder och en modern, snabb hemsida i React till fast pris med MediaMagnet i Nordvästra Skåne.',
    services: [
      {
        number: '01',
        title: 'Webbdesign & Utveckling i Helsingborg',
        description: 'Blixtsnabb och representativ webbdesign i React som gör intryck på era kunder.',
        priceNote: 'från 6 900 kr',
        href: '/services/webbdesign-utveckling',
        highlight: true
      },
      {
        number: '02',
        title: 'Google & Lokal SEO i Helsingborg',
        description: 'Sökordsoptimering och Google Maps för att synas lokalt i Helsingborg och Skåne.',
        priceNote: 'ingår / från 1 900 kr/mån',
        href: '/services/google-lokal-seo'
      },
      {
        number: '03',
        title: 'Reviews & Social Proof i Helsingborg',
        description: 'Öka konverteringen genom att lyfta fram äkta kundrecensioner på rätt ställen på sidan.',
        priceNote: 'från 1 900 kr/mån',
        href: '/services/reviews-social-proof'
      },
      {
        number: '04',
        title: 'Hosting & Drift i Helsingborg',
        description: 'Säker molndrift, SSL och personlig hjälp vid ändringar av innehåll.',
        priceNote: 'från 495 kr/mån',
        href: '/services/hosting-lopande-hjalp'
      }
    ],
    usps: [
      {
        number: '01',
        title: 'Fast pris, inte timmar',
        description: 'Trygghet i budgeten med fasta priser och tydliga specifikationer.'
      },
      {
        number: '02',
        title: 'En kontaktperson (Raffi)',
        description: 'Personlig rådgivare och utvecklare som känner ert företag.'
      },
      {
        number: '03',
        title: 'Hela kedjan på ett ställe',
        description: 'En sömlös leverans av design, sökoptimering och hosting.'
      },
      {
        number: '04',
        title: 'Mätbart och affärsdrivande',
        description: 'Vi fokuserar på vad som faktiskt ger fler samtal och affärer.'
      }
    ],
    faqs: [
      {
        question: 'Har ni kontor i Helsingborg?',
        answer:
          'Vi samarbetar med företag i Helsingborg och hela Skåne digitalt, vilket ger er snabb service och lägre byråkostnader.'
      },
      {
        question: 'Kan ni hjälpa oss med både webb och SEO i Helsingborg?',
        answer:
          'Ja! Vi integrerar SEO redan från början när vi bygger eller uppdaterar er hemsida.'
      },
      {
        question: 'Vad kostar ett samarbete?',
        answer:
          'En ny hemsida kostar från 6 900 kr fast pris och löpande drift från 495 kr/mån.'
      },
      {
        question: 'Hur snabbt kan sidan bli klar?',
        answer:
          'Vanligen inom 2 till 3 veckor efter att vi har gått igenom ert material.'
      }
    ]
  },
  {
    slug: 'jonkoping',
    name: 'Jönköping',
    region: 'Jönköpings län & Småland',
    nearbyAreas: ['Jönköping', 'Huskvarna', 'Habo', 'Mullsjö', 'Vaggeryd', 'Nässjö'],
    heroTitle: 'Webbyrå i Jönköping',
    heroSubtitle:
      'MediaMagnet hjälper företag i Jönköping och Småland att bygga moderna hemsidor och stärka sin digitala närvaro med webbdesign, lokal SEO och löpande support till fast pris. Tydliga leveranser, inga timarvoden.',
    shortAnswer:
      'MediaMagnet är en webbyrå för företag i Jönköping och Huskvarna. Vi bygger snabba hemsidor i React, optimerar för Google och hjälper er vinna fler lokala kunder till fast pris från 6 900 kr.',
    metaTitle: 'Webbyrå Jönköping | Hemsidor & Webbdesign till Fast Pris',
    metaDescription:
      'Webbyrå i Jönköping. Få en säljande hemsida och stark lokal SEO på Google för företag i Jönköping och Huskvarna med MediaMagnet.',
    services: [
      {
        number: '01',
        title: 'Webbdesign & Utveckling i Jönköping',
        description: 'Moderna, mobilanpassade webbplatser i React med fokus på snabbhet och hög konvertering.',
        priceNote: 'från 6 900 kr',
        href: '/services/webbdesign-utveckling',
        highlight: true
      },
      {
        number: '02',
        title: 'Google & Lokal SEO i Jönköping',
        description: 'Lokal sökoptimering och Google Maps för att få fler lokala förfrågningar i Jönköping och Huskvarna.',
        priceNote: 'ingår / från 1 900 kr/mån',
        href: '/services/google-lokal-seo'
      },
      {
        number: '03',
        title: 'Reviews & Social Proof i Jönköping',
        description: 'Strategisk hantering av Google Reviews och digitalt varumärkesförtroende.',
        priceNote: 'från 1 900 kr/mån',
        href: '/services/reviews-social-proof'
      },
      {
        number: '04',
        title: 'Hosting & Service i Jönköping',
        description: 'Säker drift, domänhantering och löpande support när ni behöver ändra texter och bilder.',
        priceNote: 'från 495 kr/mån',
        href: '/services/hosting-lopande-hjalp'
      }
    ],
    usps: [
      {
        number: '01',
        title: 'Fast pris, inte timmar',
        description: 'Fast och tydlig prissättning utan oväntade timkostnader.'
      },
      {
        number: '02',
        title: 'En kontaktperson (Raffi)',
        description: 'Alltid direktkontakt med samma specialist och utvecklare.'
      },
      {
        number: '03',
        title: 'Byggt för att bli vald',
        description: 'Tydliga kontaktvägar och snygg design som lyfter fram er trovärdighet.'
      },
      {
        number: '04',
        title: 'Hela kedjan på ett ställe',
        description: 'Webbdesign, teknisk kod, SEO och hosting i samma paket.'
      }
    ],
    faqs: [
      {
        question: 'Har ni kontor i Jönköping?',
        answer:
          'Vi samarbetar med företag i Jönköping digitalt vilket sparar både tid och byråarvoden.'
      },
      {
        question: 'Hur hjälper ni oss synas i Jönköping & Huskvarna?',
        answer:
          'Genom att optimera lokala sökord, Google Maps och strukturera er hemsida för rätt geografiska sökningar.'
      },
      {
        question: 'Vad kostar era paket?',
        answer:
          'Hemsidor startar på 6 900 kr och löpande drift och service från 495 kr/mån.'
      },
      {
        question: 'Hur snabbt kan vi starta?',
        answer:
          'Boka ett samtal så kan vi vanligtvis starta ert projekt inom några dagar.'
      }
    ]
  },
  {
    slug: 'norrkoping',
    name: 'Norrköping',
    region: 'Östergötland & Bråviken',
    nearbyAreas: ['Norrköping', 'Linköping', 'Söderköping', 'Finspång', 'Valdemarsvik'],
    heroTitle: 'Webbyrå i Norrköping',
    heroSubtitle:
      'MediaMagnet hjälper företag i Norrköping och Östergötland att bygga moderna hemsidor och stärka sin digitala närvaro med webbdesign, lokal SEO och löpande support till fast pris. Tydliga leveranser, inga timarvoden.',
    shortAnswer:
      'MediaMagnet är en webbyrå för företag i Norrköping. Vi bygger moderna hemsidor i React och driver lokal SEO till fast pris från 6 900 kr med snabb personlig service och svar inom 24 timmar.',
    metaTitle: 'Webbyrå Norrköping | Webbdesign & Hemsidor till Fast Pris',
    metaDescription:
      'Söker du webbyrå i Norrköping? MediaMagnet bygger säljande hemsidor och lokal Google-synlighet till transparent fast pris.',
    services: [
      {
        number: '01',
        title: 'Webbdesign & Utveckling i Norrköping',
        description: 'Blixtsnabb webbdesign i React som speglar er expertis och konverterar besökare till kunder.',
        priceNote: 'från 6 900 kr',
        href: '/services/webbdesign-utveckling',
        highlight: true
      },
      {
        number: '02',
        title: 'Google & Lokal SEO i Norrköping',
        description: 'Syns när kunder i Norrköping söker efter era tjänster på Google och Google Maps.',
        priceNote: 'ingår / från 1 900 kr/mån',
        href: '/services/google-lokal-seo'
      },
      {
        number: '03',
        title: 'Reviews & Social Proof i Norrköping',
        description: 'Bygg förtroende och lokal auktoritet med äkta Google Reviews och kundbetyg.',
        priceNote: 'från 1 900 kr/mån',
        href: '/services/reviews-social-proof'
      },
      {
        number: '04',
        title: 'Hosting & Drift i Norrköping',
        description: 'Säker drift, backuper och fri hjälp med uppdateringar av sidan.',
        priceNote: 'från 495 kr/mån',
        href: '/services/hosting-lopande-hjalp'
      }
    ],
    usps: [
      {
        number: '01',
        title: 'Fast pris, inte timmar',
        description: 'Alltid fast pris så att ni har fullständig kontroll över budgeten.'
      },
      {
        number: '02',
        title: 'En kontaktperson (Raffi)',
        description: 'Direkt kontakt med personen som bygger och förvaltar er hemsida.'
      },
      {
        number: '03',
        title: 'Byggt för att bli vald',
        description: 'Mobilanpassad och säljande design som underlättar kundens beslut.'
      },
      {
        number: '04',
        title: 'Hela kedjan på ett ställe',
        description: 'Webb, lokal SEO och drift samlat utan krångel.'
      }
    ],
    faqs: [
      {
        question: 'Har ni kontor i Norrköping?',
        answer:
          'Vi arbetar digitalt med kunder i Norrköping och hela Sverige vilket ger er högsta kvalitet till mycket bättre priser.'
      },
      {
        question: 'Kan ni hjälpa oss med både Norrköping och Linköping?',
        answer:
          'Ja, vi kan anpassa er lokala SEO så att ni syns i hela Östergötlandsregionen.'
      },
      {
        question: 'Vad kostar era tjänster?',
        answer:
          'Hemsidor från 6 900 kr fast pris och löpande drift från 495 kr/mån.'
      },
      {
        question: 'Hur startar vi ett samarbete?',
        answer:
          'Kontakta oss via formuläret på sidan så bokar vi ett kort avstämningsmöte inom 24 timmar.'
      }
    ]
  },
  {
    slug: 'gavle',
    name: 'Gävle',
    region: 'Gävleborgs län & Gästrikland',
    nearbyAreas: ['Gävle', 'Sandviken', 'Ockelbo', 'Skutskär', 'Tierp', 'Älvkarleby'],
    heroTitle: 'Webbyrå i Gävle',
    heroSubtitle:
      'MediaMagnet hjälper företag i Gävle och Gästrikland att bygga moderna hemsidor och stärka sin digitala närvaro med webbdesign, lokal SEO och löpande support till fast pris. Tydliga leveranser, inga timarvoden.',
    shortAnswer:
      'MediaMagnet är en webbyrå för företag i Gävle och Sandviken. Vi bygger snabba hemsidor i React och driver lokal SEO till fast pris från 6 900 kr med personlig service och snabba svar.',
    metaTitle: 'Webbyrå Gävle | Webbdesign & Hemsidor till Fast Pris',
    metaDescription:
      'Webbyrå i Gävle. Få en säljande hemsida och stark lokal SEO på Google för företag i Gävle och Gästrikland med MediaMagnet.',
    services: [
      {
        number: '01',
        title: 'Webbdesign & Utveckling i Gävle',
        description: 'Moderna, mobiloptimerade hemsidor i React som bygger förtroende och skapar affärer.',
        priceNote: 'från 6 900 kr',
        href: '/services/webbdesign-utveckling',
        highlight: true
      },
      {
        number: '02',
        title: 'Google & Lokal SEO i Gävle',
        description: 'Lokal sökoptimering och Google Maps för företag i Gävle och Sandviken.',
        priceNote: 'ingår / från 1 900 kr/mån',
        href: '/services/google-lokal-seo'
      },
      {
        number: '03',
        title: 'Reviews & Social Proof i Gävle',
        description: 'Fler 5-stjärniga omdömen på Google för att öka konverteringen på hemsidan.',
        priceNote: 'från 1 900 kr/mån',
        href: '/services/reviews-social-proof'
      },
      {
        number: '04',
        title: 'Hosting & Drift i Gävle',
        description: 'Säker molndrift, snabba laddtider och snabb support.',
        priceNote: 'från 495 kr/mån',
        href: '/services/hosting-lopande-hjalp'
      }
    ],
    usps: [
      {
        number: '01',
        title: 'Fast pris, inte timmar',
        description: 'Inga timarvoden eller oväntade extrakostnader. Alltid fast pris.'
      },
      {
        number: '02',
        title: 'En kontaktperson (Raffi)',
        description: 'Direktkontakt med samma utvecklare och designer under hela projektet.'
      },
      {
        number: '03',
        title: 'Byggt för att bli vald',
        description: 'Tydliga tjänstesidor och kontaktvägar som gör det lätt för kunden att bestämma sig.'
      },
      {
        number: '04',
        title: 'Hela kedjan på ett ställe',
        description: 'Webbdesign, SEO, säker drift och löpande support.'
      }
    ],
    faqs: [
      {
        question: 'Har ni kontor i Gävle?',
        answer:
          'Vi samarbetar med företag i Gävle och Sandviken digitalt och smidigt via videomöten och telefon.'
      },
      {
        question: 'Kan ni hjälpa oss ranka högt i Gävle?',
        answer:
          'Ja! Vi har beprövade metoder för att klättra i lokala Google-sökningar och Google Maps i Gävleområdet.'
      },
      {
        question: 'Vad kostar det att anlita er?',
        answer:
          'Hemsidor startar från 6 900 kr fast pris och löpande drift från 495 kr/mån.'
      },
      {
        question: 'Hur snabbt kan vi komma igång?',
        answer:
          'Hör av er idag så kan vi boka en avstämning och starta ert projekt inom kort.'
      }
    ]
  },
  {
    slug: 'trollhattan',
    name: 'Trollhättan',
    region: 'Västra Götalands län & Trestad',
    nearbyAreas: ['Trollhättan', 'Vänersborg', 'Uddevalla', 'Lilla Edet', 'Grästorp', 'Göteborg'],
    heroTitle: 'Webbyrå i Trollhättan',
    heroSubtitle:
      'MediaMagnet har sin bas i Trollhättan och hjälper lokala företag i Trestad att bygga moderna hemsidor och stärka sin digitala närvaro med webbdesign, lokal SEO och löpande support till fast pris.',
    shortAnswer:
      'MediaMagnet utgår från Trollhättan och hjälper lokala företag att dominera på webben. Vi bygger moderna hemsidor i React och driver lokal SEO till fast pris från 6 900 kr med personlig lokal service.',
    metaTitle: 'Webbyrå Trollhättan | Hemsidor & Webbdesign i Trestad',
    metaDescription:
      'Lokal webbyrå i Trollhättan. Vi bygger moderna hemsidor och hjälper lokala företag i Trestad att synas på Google till fast pris från 6 900 kr.',
    services: [
      {
        number: '01',
        title: 'Webbdesign & Hemsidor i Trollhättan',
        description: 'Skräddarsydd webbdesign och snabb React-kod som ger lokala företag ett modernt digitalt lyft.',
        priceNote: 'från 6 900 kr',
        href: '/services/webbdesign-utveckling',
        highlight: true
      },
      {
        number: '02',
        title: 'Google & Lokal SEO i Trollhättan',
        description: 'Lokal SEO och Google Maps för att synas först när kunder i Trollhättan och Trestad söker.',
        priceNote: 'ingår / från 1 900 kr/mån',
        href: '/services/google-lokal-seo'
      },
      {
        number: '03',
        title: 'Reviews & Social Proof i Trollhättan',
        description: 'Fler 5-stjärniga omdömen på Google för att stärka förtroendet bland lokala köpare.',
        priceNote: 'från 1 900 kr/mån',
        href: '/services/reviews-social-proof'
      },
      {
        number: '04',
        title: 'Hosting & Personlig Service i Trestad',
        description: 'Trygg molndrift, säkerhet och personlig support direkt här i Trollhättan.',
        priceNote: 'från 495 kr/mån',
        href: '/services/hosting-lopande-hjalp'
      }
    ],
    usps: [
      {
        number: '01',
        title: 'Fast pris, inte timmar',
        description: 'Tydliga och förutsägbara priser. Inga oväntade fakturor.'
      },
      {
        number: '02',
        title: 'Lokal kontaktperson (Raffi)',
        description: 'Personlig kontakt direkt här i Trollhättan och Trestad, och vi kan även ses på en kaffe.'
      },
      {
        number: '03',
        title: 'Byggt för att bli vald',
        description: 'Tydliga tjänster, smarta kontaktflöden och blixtsnabb laddtid.'
      },
      {
        number: '04',
        title: 'Hela kedjan på ett ställe',
        description: 'Webbdesign, modern kod, SEO och teknisk förvaltning.'
      }
    ],
    faqs: [
      {
        question: 'Har ni kontor i Trollhättan?',
        answer:
          'Ja! MediaMagnet har sin bas i Trollhättan och vi träffar gärna lokala företag på ett fysiskt kaffemöte eller digitalt.'
      },
      {
        question: 'Jobbar ni även i Vänersborg och Uddevalla?',
        answer:
          'Självklart. Vi jobbar med företag i hela Trestadsområdet och Västra Götaland.'
      },
      {
        question: 'Vad kostar en ny hemsida?',
        answer:
          'Våra fasta priser börjar från 6 900 kr för en komplett, säljande hemsida.'
      },
      {
        question: 'Hur bokar vi ett möte?',
        answer:
          'Ring oss på 076-228 76 01 eller skicka ett meddelande så ses vi!'
      }
    ]
  }
];

// Orter sorterade med Trollhättan först, följt av geografisk närhet (närmast till längst bort)
const proximityOrder = [
  'trollhattan',
  'goteborg',
  'jonkoping',
  'orebro',
  'helsingborg',
  'linkoping',
  'norrkoping',
  'malmo',
  'vasteras',
  'stockholm',
  'uppsala',
  'gavle'
];

export const locations: LocationData[] = [...rawLocations].sort(
  (a, b) => proximityOrder.indexOf(a.slug) - proximityOrder.indexOf(b.slug)
);

export function getLocationBySlug(slug: string): LocationData | undefined {
  return locations.find(item => item.slug.toLowerCase() === slug.toLowerCase());
}

