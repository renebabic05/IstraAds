export default {
  header: { home: 'IstraAds – početna', services: 'Naše usluge', language: 'Odabir jezika' },
  hero: {
    eyebrow: 'Digitalna rješenja za Istru',
    title: 'Marketing Istra', line1: 'Vaš sljedeći klijent', line2: 'počinje ovdje.',
    subStrong: 'Web stranice', sub: ', SEO i GEO optimizacija, Facebook i Instagram oglasi te digitalna rješenja za tvrtke u Istri.',
    subEnd: 'Recite nam svoj cilj.', down: 'Istražite što radimo'
  },
  form: {
    badge: 'Besplatno i bez obveze', title: 'Zatražite besplatnu analizu',
    intro: 'Odaberite sve što vas zanima i javit ćemo vam se s prijedlogom sljedećeg koraka.',
    successTitle: 'Hvala! Upit je uspješno poslan.', successText: 'Javit ćemo vam se na navedene kontakt podatke.', again: 'Pošalji novi upit',
    step1: 'Što vas zanima?', hint: 'Možete odabrati više usluga', selected: 'Odabrano',
    // Redoslijed mora odgovarati popisu SERVICES u LeadForm.vue.
    services: ['Izrada web stranice', 'SEO optimizacija', 'GEO optimizacija', 'Google oglasi', 'Facebook i Instagram oglasi', 'Vođenje društvenih mreža', 'Video i foto sadržaj', 'AI chatbot', 'Aplikacija / online rezervacije', 'Google Business profil', 'Nisam siguran – predložite mi'],
    serviceError: 'Odaberite barem jednu uslugu.',
    step2: 'Vaši podaci', name: 'Ime i prezime', namePh: 'Vaše ime', email: 'E-mail adresa', emailPh: 'ime@tvrtka.hr', phone: 'Broj telefona', optional: 'opcionalno',
    step3: 'Vaš cilj', message: 'Kratko opišite što vam treba', messagePh: 'Primjer: trebam web stranicu i više upita od klijenata...',
    trap: 'Ostavite prazno', sending: 'Slanje...', submit: 'Pošalji upit',
    fine: 'Podatke koristimo samo za odgovor na vaš upit. Više u', fineLink: 'obavijesti o privatnosti',
    errors: {
      400: 'Provjerite unesene podatke i pokušajte ponovno.',
      503: 'Kontakt obrazac još nije konfiguriran. Pokušajte kasnije.',
      502: 'Trenutno ne možemo poslati upit. Pokušajte ponovno kasnije.',
      other: 'Slanje nije uspjelo. Pokušajte ponovno.'
    }
  },
  services: {
    kicker: 'Što radimo', title: 'Sve što vašem poslovanju treba za digitalni rast.',
    intro: 'Pomažemo tvrtkama u Istri da dođu do klijenata uz izradu web stranica, SEO, GEO i digitalno oglašavanje. Od prve web stranice do oglasa, automatizacija i novih upita. Odaberite jednu uslugu ili kombinaciju koja odgovara vašim ciljevima.',
    cards: [
      ['Izrada web stranica', 'Moderne, brze i pregledne web stranice te landing stranice koje jasno predstavljaju vašu ponudu i olakšavaju kontakt.'],
      ['SEO optimizacija', 'Tehnički SEO, optimizacija sadržaja i lokalno pretraživanje kako bi vas potencijalni klijenti lakše pronašli na Googleu.'],
      ['GEO optimizacija', 'Optimizacija za AI pretraživanje (Generative Engine Optimization): jasan sadržaj, tehnička dostupnost i usklađeni podaci o tvrtki kako bi AI alati lakše razumjeli vašu ponudu.'],
      ['Facebook i Instagram oglasi', 'Planiranje, izrada i optimizacija Meta kampanja usmjerenih na poruke, upite i nove potencijalne kupce.'],
      ['Google oglašavanje', 'Google Ads kampanje koje vašu ponudu prikazuju ljudima dok aktivno pretražuju proizvode i usluge.'],
      ['Vođenje društvenih mreža', 'Plan sadržaja, vizuali, objave i upravljanje Facebook i Instagram profilima za profesionalan online nastup.'],
      ['Video i foto sadržaj', 'Ideje, snimanje i uređivanje sadržaja za oglase i društvene mreže koji jasno prikazuje vaš posao.'],
      ['AI chatbotovi', 'Pametni asistenti za postojeće web stranice koji mogu odgovarati na česta pitanja i usmjeravati korisnike prema upitu.'],
      ['Izrada aplikacija', 'Poslovne aplikacije, sustavi za online naručivanje i rezervacije termina prilagođeni vašem načinu rada.'],
      ['Google Business profil', 'Postavljanje i optimizacija Google profila radi kvalitetnijeg lokalnog nastupa i lakšeg kontakta s kupcima.']
    ],
    ctaText: 'Niste sigurni koja usluga vam treba?', ctaLink: 'Opišite nam svoj cilj →'
  },
  process: {
    kicker: 'Kako radimo', title: 'Od upita do provedbe u četiri koraka.',
    steps: [
      ['Upit', 'Ispunite kratki obrazac i opišite što želite postići.'],
      ['Analiza', 'Pregledavamo vašu ponudu i nastup na internetu. Analiza je besplatna i bez obveze.'],
      ['Prijedlog', 'Predlažemo usluge i sljedeće korake koji odgovaraju vašim ciljevima.'],
      ['Provedba', 'Nakon vašeg odobrenja krećemo s izradom, objavom i prilagodbama.']
    ]
  },
  local: {
    title: 'Marketing u Istri za lokalne tvrtke',
    text: 'IstraAds nudi digitalni marketing usmjeren na tvrtke u Istri: web stranice, SEO, GEO, Google i Meta oglase, društvene mreže i vizualni sadržaj za obrte, ugostitelje, iznajmljivače, OPG-ove i uslužne djelatnosti. Plan ovisi o tome gdje poslujete, tko su vaši kupci i je li posao sezonski.',
    citiesTitle: 'Marketing po gradovima i mjestima Istre',
    outside: 'Poslujete izvan Istre? Pogledajte', outsideLink: 'marketing u Hrvatskoj uz suradnju na daljinu'
  },
  faq: {
    title: 'Česta pitanja',
    q1: 'Koje marketinške usluge nudi IstraAds?',
    a1: 'Izradu web stranica, SEO i GEO optimizaciju, Google, Facebook i Instagram oglase, vođenje društvenih mreža, foto i video sadržaj, AI chatbotove, aplikacije za rezervacije i uređenje Google Business profila.',
    q2: 'Što je GEO optimizacija?',
    a2: 'GEO (Generative Engine Optimization) je prilagodba web stranice i sadržaja pretraživanju uz pomoć umjetne inteligencije, primjerice ChatGPT-u, Perplexityju i Googleovim AI pregledima. Nadovezuje se na SEO: važni su koristan i točan sadržaj, tehnički dostupna stranica i dosljedni podaci o tvrtki. Pojavljivanje u AI odgovorima ne može se jamčiti.',
    q3: 'Kako zatražiti analizu?', a3Before: 'Ispunite', a3Link: 'kratki obrazac', a3After: '. Analiza je besplatna i bez obveze.',
    q4: 'Koja je razlika između SEO-a i oglasa?',
    a4: 'SEO dugoročno poboljšava vidljivost u neplaćenim rezultatima pretraživanja. Plaćeni oglasi prikazuju se dok kampanja traje i dok za nju postoji budžet.'
  },
  footer: { explore: 'Istražite', region: 'Istra, Hrvatska', cta: 'Pošaljite upit', tagline: 'Digitalna rješenja za tvrtke u Istri.', contact: 'Kontakt', privacy: 'Privatnost', cookies: 'Kolačići', services: 'Usluge', cities: 'Gradovi' },
  page: {
    locale: 'hr_HR', enquire: 'Pošaljite upit', crumbs: 'Putanja', home: 'Marketing Istra',
    heading: (name) => `Marketing ${name}`,
    subheading: (l) => `Digitalni marketing za tvrtke ${l}`,
    serviceName: (name) => `Digitalni marketing ${name}`, serviceType: 'Digitalni marketing',
    cta: 'Zatražite besplatnu analizu →', ourServices: 'Naše usluge',
    servicesText: 'IstraAds nudi izradu web stranica, SEO i GEO optimizaciju, Google, Facebook i Instagram oglase, vođenje društvenih mreža, foto i video sadržaj, AI chatbotove, aplikacije za rezervacije i uređenje Google Business profila.',
    allServices: 'Pogledajte opis svih usluga', otherAreas: 'Ostala područja'
  }
}
