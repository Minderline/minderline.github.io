/**
 * Pure BFSG (Barrierefreiheitsstärkungsgesetz) applicability decision engine.
 * Zero external dependencies — runs identically in browsers and Node tests.
 */

export const OFFICIAL_SOURCES = [
  {
    title: 'Barrierefreiheitsstärkungsgesetz (BFSG) – Gesetzestext',
    org: 'Bundesministerium der Justiz (gesetze-im-internet.de)',
    url: 'https://www.gesetze-im-internet.de/bfsg/',
  },
  {
    title: 'Häufige Fragen zum BFSG',
    org: 'Bundesfachstelle Barrierefreiheit (BFIT-Bund)',
    url: 'https://www.bundesfachstelle-barrierefreiheit.de/DE/Barrierefreiheitsstaerkungsgesetz/FAQ/faq_node.html',
  },
  {
    title: 'Überblick zum BFSG',
    org: 'Bundesministerium für Arbeit und Soziales (BMAS)',
    url: 'https://www.bmas.de/DE/Service/Gesetze-und-Gesetzesvorhaben/barrierefreiheitsstaerkungsgesetz.html',
  },
];

export const LEGAL_DISCLAIMER =
  'Keine Rechtsberatung: Dieser Schnell-Check dient einer ersten unverbindlichen Orientierung anhand Ihrer Angaben zum Barrierefreiheitsstärkungsgesetz (BFSG). Er ersetzt keine individuelle Rechtsberatung durch eine Rechtsanwältin, einen Rechtsanwalt oder eine zuständige Marktüberwachungsbehörde.';

export const STEPS = [
  {
    id: 'audience',
    title: 'An wen richtet sich Ihr Angebot?',
    subtitle: 'Das BFSG schützt in erster Linie Verbraucherinnen und Verbraucher (B2C) in Deutschland und der EU.',
    options: [
      { value: 'b2c', label: 'Auch oder überwiegend an Verbraucher (B2C)', hint: 'Privatkundinnen und Privatkunden in Deutschland oder der EU können Ihr Angebot nutzen oder buchen.' },
      { value: 'b2b', label: 'Ausschließlich an Geschäftskunden (reines B2B)', hint: 'Ihr Angebot richtet sich klar erkennbar nur an Unternehmen, Behörden oder Gewerbetreibende.' },
    ],
  },
  {
    id: 'category',
    title: 'Haben Sie mit physischen Produkten aus dem BFSG zu tun?',
    subtitle: 'Gemeint ist, ob Sie solche Geräte herstellen, einführen oder verkaufen. Für Produkte gelten andere Regeln als für Websites.',
    options: [
      { value: 'service', label: 'Nein, nur Website, Shop, App oder andere digitale Dienste', hint: 'Auch ein Online-Shop für Kleidung, Möbel oder Lebensmittel gehört hierher.' },
      { value: 'product', label: 'Ja, nur Produkte aus dem BFSG', hint: 'z. B. Computer, Smartphones, Router, E-Book-Reader oder Selbstbedienungsterminals, ohne eigenen Online-Verkauf.' },
      { value: 'both', label: 'Ja, beides: BFSG-Produkte und digitale Dienste', hint: 'z. B. ein Online-Shop, der Smartphones oder Computer verkauft.' },
    ],
  },
  {
    id: 'offering',
    title: 'Um welche Art von Angebot geht es?',
    subtitle: 'Entscheidend ist, ob online Verträge geschlossen, Produkte verkauft oder regulierte Dienste angeboten werden.',
    options: [
      { value: 'ecommerce', label: 'Online-Shop / E-Commerce', hint: 'Verkauf von Waren oder digitalen Produkten über Website oder App.' },
      { value: 'booking', label: 'Online-Terminbuchung oder Vertragsschluss', hint: 'z. B. Buchungstools, Abos, Kurse, Handwerks- oder Dienstleistungsbuchung online.' },
      { value: 'finance', label: 'Bank-, Kredit- oder Zahlungsdienste', hint: 'Verbraucher-Finanzdienstleistungen, Online-Banking oder Zahlungsabwicklung.' },
      { value: 'transport', label: 'Personenbeförderung & Tickets', hint: 'Fahrplanauskünfte, elektronische Tickets oder Buchungsportale.' },
      { value: 'telecom_ebook', label: 'E-Books, Telekommunikation oder Mediendienste', hint: 'E-Books/Reader-Plattformen, TK-Dienste oder Zugang zu audiovisuellen Medien.' },
      { value: 'info_only', label: 'Reine Informations- / Visitenkarten-Website', hint: 'Nur Infos, Blog oder Kontaktformular — ohne Online-Shop, Buchung oder Vertragsschluss.' },
    ],
  },
  {
    id: 'microEnterprise',
    title: 'Wie groß ist das Unternehmen?',
    subtitle: 'Kleinstunternehmen (§ 2 Nr. 17 BFSG): weniger als 10 Beschäftigte, dazu höchstens 2 Mio. € Jahresumsatz oder höchstens 2 Mio. € Bilanzsumme. Eine der beiden Geldgrenzen reicht.',
    options: [
      { value: 'yes', label: 'Weniger als 10 Beschäftigte und höchstens 2 Mio. € Umsatz oder Bilanzsumme', hint: 'Beispiel: 6 Beschäftigte, 3 Mio. € Umsatz, 1 Mio. € Bilanzsumme. Auch das zählt noch als Kleinstunternehmen.' },
      { value: 'no', label: 'Größer: ab 10 Beschäftigten, oder Umsatz und Bilanzsumme liegen beide über 2 Mio. €', hint: 'Eines von beidem genügt, dann gilt die Ausnahme nicht.' },
      { value: 'unsure', label: 'Unsicher, oder ich betreue verschiedene Kunden', hint: 'Die genauen Kennzahlen liegen aktuell nicht vor oder variieren je Projekt.' },
    ],
  },
  {
    id: 'role',
    title: 'In welcher Rolle prüfen Sie das Thema?',
    subtitle: 'So können wir die konkreten nächsten Schritte passend für Ihren Alltag formulieren.',
    options: [
      { value: 'owner', label: 'Website-Betreiber / Unternehmen', hint: 'Sie sind verantwortlich für Ihre eigene Website, Ihren Shop oder Ihre App.' },
      { value: 'agency', label: 'Web-Agentur / Entwickler / Berater', hint: 'Sie betreuen Websites oder Shops für Kundinnen und Kunden.' },
    ],
  },
  {
    id: 'status',
    title: 'Wie ist der aktuelle Stand Ihrer Barrierefreiheit?',
    subtitle: 'Das hilft bei der Priorisierung Ihrer ersten Maßnahmen.',
    options: [
      { value: 'never', label: 'Noch nie systematisch geprüft', hint: 'Es gibt bisher keinen technischen Prüfbericht und keine Barrierefreiheitserklärung.' },
      { value: 'partial', label: 'Erste Anpassungen umgesetzt', hint: 'Einzelne Punkte wie Kontraste oder Alt-Texte wurden begonnen, es fehlt aber ein sauberer Stand.' },
      { value: 'regular', label: 'Regelmäßige Prüfung etabliert', hint: 'Barrierefreiheit wird bereits geprüft und dokumentiert.' },
    ],
  },
];

const OFFERING_LABELS = {
  ecommerce: 'Online-Shop / E-Commerce',
  booking: 'Online-Terminbuchung / elektronischer Vertragsschluss',
  finance: 'Bank- oder Zahlungsdienstleistungen',
  transport: 'Personenbeförderung / Ticketdienste',
  telecom_ebook: 'E-Books / Telekommunikation / Mediendienste',
  info_only: 'reine Informations-Website ohne Online-Vertragsschluss',
};

/** The big words on the result page. One glance has to be enough. */
const ANSWERS = {
  required: { answer: 'Ja, wahrscheinlich.', look: 'yes', short: 'Ihr Angebot fällt nach Ihren Angaben unter das Gesetz. Es muss barrierefrei sein.' },
  likely_required_unsure: { answer: 'Kommt auf die Größe an.', look: 'maybe', short: 'Ihr Angebot fällt grundsätzlich unter das Gesetz. Nur Kleinstunternehmen sind bei Dienstleistungen ausgenommen.' },
  exempt_micro: { answer: 'Wahrscheinlich nicht.', look: 'no', short: 'Für Dienstleistungen von Kleinstunternehmen gibt es eine Ausnahme.' },
  not_directly_covered_b2b: { answer: 'Wahrscheinlich nicht.', look: 'no', short: 'Das Gesetz schützt Verbraucherinnen und Verbraucher. Reine Geschäftskunden-Angebote sind in der Regel nicht direkt betroffen.' },
  not_directly_covered_info: { answer: 'Wahrscheinlich nicht.', look: 'no', short: 'Eine reine Informationsseite ohne Shop, Buchung oder Vertragsschluss ist in der Regel nicht direkt betroffen.' },
};

/**
 * Only the questions that can still change the result. Pure B2B needs one answer, products have no size exemption.
 * @param {Record<string, string>} a
 */
export function stepsFor(a) {
  const b2b = a.audience === 'b2b', service = a.category === 'service', info = service && a.offering === 'info_only';
  return STEPS.filter((s) => {
    if (s.id === 'category') return !b2b;
    if (s.id === 'offering') return !b2b && a.category !== 'product';
    if (s.id === 'microEnterprise') return !b2b && service && !info;
    if (s.id === 'status') return !b2b && !info && !(service && a.microEnterprise === 'yes');
    return true;
  });
}

/**
 * Evaluates answers from the BFSG check. Answers of skipped questions are missing or ignored.
 * @param {{ audience: string, offering: string, category: string, microEnterprise: string, role: string, status: string }} answers
 */
export function evaluateBfsg(answers) {
  const { audience, offering, category, microEnterprise, role, status } = answers;
  const offeringLabel = OFFERING_LABELS[offering] || 'ein digitales Angebot';
  const hasProducts = category === 'product' || category === 'both';

  let statusCode;
  let badge;
  let headline;
  let tone; // 'danger' | 'warn' | 'good' | 'neutral'
  let summary;
  const reasons = [];

  if (audience === 'b2b') {
    statusCode = 'not_directly_covered_b2b';
    badge = 'Reines B2B';
    tone = 'neutral';
    headline = 'Reines B2B — aktuell voraussichtlich nicht direkt vom BFSG erfasst';
    summary =
      'Das BFSG gilt grundsätzlich für Produkte und Dienstleistungen, die Verbraucherinnen und Verbrauchern angeboten werden. Bei einem klar abgegrenzten reinen B2B-Angebot greift das BFSG in der Regel nicht direkt.';
    reasons.push('Sie haben angegeben, ausschließlich Geschäftskunden (reines B2B) anzusprechen.');
    reasons.push('Achtung bei Mischformen: Sobald Verbraucher (z. B. über einen offenen Online-Shop oder Buchungslink) ebenfalls bestellen können, kann eine BFSG-Pflicht entstehen.');
    reasons.push('Bei Aufträgen für öffentliche Stellen oder große Konzerne wird WCAG 2.1 AA / EN 301 549 dennoch häufig vertraglich verlangt.');
  } else if (offering === 'info_only' && !hasProducts) {
    statusCode = 'not_directly_covered_info';
    badge = 'Reine Info-Seite';
    tone = 'neutral';
    headline = 'Reine Informations-Website — aktuell voraussichtlich nicht direkt erfasst';
    summary =
      'Eine reine Unternehmens- oder Visitenkarten-Website ohne Online-Shop, Buchungssystem oder Online-Vertragsschluss zählt in der Regel nicht als Dienstleistung im elektronischen Geschäftsverkehr im Sinne des BFSG.';
    reasons.push('Ihr Angebot ist eine reine Informations-Website ohne Online-Vertragsschluss für Verbraucher.');
    reasons.push('Wichtig: Sobald Sie eine Online-Terminbuchung mit verbindlicher Buchung, einen Shop oder digitale Bestellstrecken ergänzen, fällt die Seite in den Anwendungsbereich des BFSG.');
    reasons.push('Auch ohne gesetzliche Pflicht hilft gute Barrierefreiheit allen: besser lesbar, leichter zu bedienen.');
  } else if (hasProducts) {
    statusCode = 'required';
    badge = 'BFSG-pflichtig';
    tone = 'danger';
    headline = 'Voraussichtlich BFSG-pflichtig (seit 28.06.2025)';
    summary =
      'Für physische Produkte aus dem BFSG-Katalog (z. B. Terminals, Router, E-Book-Reader, Smartphones) gilt das Gesetz seit dem 28. Juni 2025 — und zwar unabhängig von der Unternehmensgröße.';
    reasons.push(`Ihr Angebot richtet sich an Verbraucher (B2C) und umfasst physische BFSG-Produkte.`);
    reasons.push('Die Ausnahme für Kleinstunternehmen (§ 3 Abs. 3 BFSG) gilt nur für Dienstleistungen, NICHT für physische Produkte.');
    if (category === 'both') reasons.push(`Ihr digitaler Teil (${offeringLabel}) wird getrennt betrachtet. Für ihn kann die Ausnahme gelten, für die Produkte nicht.`);
    reasons.push('Was genau zu tun ist, hängt von Ihrer Rolle ab: Hersteller haben mehr Pflichten (technische Dokumentation, Konformitätserklärung, CE-Kennzeichnung) als Händler.');
  } else if (microEnterprise === 'yes') {
    statusCode = 'exempt_micro';
    badge = 'Kleinstunternehmen-Ausnahme';
    tone = 'good';
    headline = 'Voraussichtlich ausgenommen (Kleinstunternehmen-Regel für Dienstleistungen)';
    summary =
      'Für rein digitale Dienstleistungen von Kleinstunternehmen (weniger als 10 Beschäftigte, dazu höchstens 2 Mio. € Jahresumsatz oder Bilanzsumme) sieht § 3 Abs. 3 BFSG eine Ausnahme vor.';
    reasons.push(`Sie bieten eine digitale Dienstleistung (${offeringLabel}) für Verbraucher an.`);
    reasons.push('Nach Ihren Angaben sind Sie ein Kleinstunternehmen im Sinne von § 2 Nr. 17 BFSG.');
    reasons.push('Die Ausnahme entfällt ab 10 Beschäftigten, wenn Umsatz und Bilanzsumme beide über 2 Mio. € steigen, oder für BFSG-Produkte.');
  } else if (microEnterprise === 'unsure') {
    statusCode = 'likely_required_unsure';
    badge = 'Größe prüfen';
    tone = 'warn';
    headline = 'Wahrscheinlich BFSG-pflichtig — Unternehmensgröße prüfen';
    summary =
      'Ihr digitales B2C-Angebot fällt grundsätzlich in den sachlichen Anwendungsbereich des BFSG. Ob die Kleinstunternehmen-Ausnahme greift, hängt von den exakten Mitarbeiter- und Umsatzzahlen ab.';
    reasons.push(`Ihr Angebot (${offeringLabel}) richtet sich an Verbraucher im elektronischen Geschäftsverkehr.`);
    reasons.push('Prüfen Sie genau: Die Ausnahme gilt nur bei weniger als 10 Beschäftigten und höchstens 2 Mio. € Jahresumsatz oder höchstens 2 Mio. € Bilanzsumme.');
    reasons.push('Ein schneller technischer Erst-Scan zeigt sofort, wie groß der tatsächliche Handlungsbedarf auf der Website ist.');
  } else {
    statusCode = 'required';
    badge = 'BFSG-pflichtig';
    tone = 'danger';
    headline = 'Voraussichtlich BFSG-pflichtig (seit 28.06.2025)';
    summary =
      'Ihr Angebot fällt nach Ihren Angaben in den Anwendungsbereich des Barrierefreiheitsstärkungsgesetzes (BFSG). Seit dem 28. Juni 2025 müssen betroffene B2C-Angebote die Anforderungen an die Barrierefreiheit (WCAG 2.1 AA / EN 301 549) erfüllen.';
    reasons.push(`Sie bieten ${offeringLabel} für Verbraucher (B2C) an.`);
    reasons.push('Die Ausnahme für Kleinstunternehmen greift nach Ihren Angaben nicht.');
    reasons.push('Zusätzlich müssen Sie öffentlich angeben, wie Ihr Angebot die Anforderungen erfüllt (§ 14 und Anlage 3 BFSG).');
  }

  const { answer, look, short } = ANSWERS[statusCode];
  const nextSteps = buildNextSteps({ statusCode, role, status, onlyProduct: category === 'product' });

  const cta =
    role === 'agency'
      ? {
          eyebrow: 'Für Web-Agenturen & Entwickler',
          title: 'Zeigen Sie Kunden, was Ihre Arbeit gebracht hat',
          body: 'Minderline Barrierebericht prüft Websites direkt in Chrome und macht daraus einen Bericht mit Ihrem Logo, inklusive Vorher und Nachher.',
          pricing: 'Prüfung kostenlos im Browser · Agentur-Berichte als faires Abo oder Einmalkauf.',
        }
      : {
          eyebrow: 'Sofort-Check im Browser',
          title: 'Prüfen Sie Ihre Website direkt im Browser',
          body: 'Minderline Barrierebericht zeigt Barrieren auf jeder Seite und sagt, wie man sie behebt. Nichts wird hochgeladen.',
          pricing: 'Einzelne Seiten kostenlos prüfen · Berichte mit eigenem Logo als faires Abo oder Einmalkauf.',
        };

  return {
    statusCode,
    answer,
    look,
    short: statusCode === 'required' && hasProducts ? 'Für Produkte aus dem BFSG gilt das Gesetz unabhängig von der Unternehmensgröße.' : short,
    badge,
    tone,
    headline,
    summary,
    reasons,
    nextSteps,
    sources: OFFICIAL_SOURCES,
    disclaimer: LEGAL_DISCLAIMER,
    cta,
  };
}

function buildNextSteps({ statusCode, role, status, onlyProduct }) {
  const steps = [];

  if (onlyProduct && statusCode === 'required') {
    steps.push({ title: 'Eigene Rolle klären', detail: 'Hersteller, Einführer oder Händler? Davon hängen Ihre Pflichten ab (§§ 6 bis 12 BFSG).' });
    steps.push({ title: 'Nachweise prüfen', detail: 'Gibt es für jedes Produkt eine EU-Konformitätserklärung und die CE-Kennzeichnung, und deckt sie die Barrierefreiheit ab? Händler fragen beim Hersteller oder Einführer nach.' });
    steps.push({ title: 'Beratung holen', detail: 'Bei Produkten sind die Details entscheidend. Die Bundesfachstelle Barrierefreiheit nennt Beratungsangebote.' });
  } else if (statusCode === 'required' || statusCode === 'likely_required_unsure') {
    steps.push({
      title: 'Website technisch prüfen',
      detail: 'Beginnen Sie mit Startseite, Produktseite, Warenkorb und Kontakt. Maßstab ist WCAG 2.1 AA (EN 301 549). Automatische Prüfungen finden schnell typische Fehler bei Kontrasten, Bildtexten und Formularen.',
    });
    steps.push({
      title: 'Ohne Maus ausprobieren',
      detail: 'Kommen Sie nur mit der Tastatur durch Menü, Cookie-Hinweis und Bestellung? Das findet keine Automatik zuverlässig.',
    });
    steps.push({
      title: 'Informationen zur Barrierefreiheit veröffentlichen',
      detail: 'In den AGB oder an anderer gut sichtbarer Stelle, oft als „Erklärung zur Barrierefreiheit“ in der Fußzeile. Laut Anlage 3 BFSG gehören hinein: Beschreibung der Dienstleistung, wie sie die Anforderungen erfüllt, und die zuständige Marktüberwachungsbehörde.',
    });
    steps.push({
      title: 'Zu großer Aufwand? Beurteilung dokumentieren',
      detail: 'Führt eine Anforderung zu einer unverhältnismäßigen Belastung, kann sie im Einzelfall entfallen (§ 17 BFSG). Das müssen Sie nach festen Kriterien beurteilen und schriftlich festhalten. Holen Sie sich dafür rechtlichen Rat.',
    });
  } else if (statusCode === 'exempt_micro') {
    steps.push({
      title: 'Einmal im Jahr nachrechnen',
      detail: 'Dokumentieren Sie kurz für sich, dass Sie unter 10 Beschäftigte haben und höchstens 2 Mio. € Umsatz oder Bilanzsumme, und prüfen Sie bei Wachstum erneut.',
    });
    steps.push({
      title: 'Einfache Verbesserungen mitnehmen',
      detail: 'Hohe Kontraste, saubere Formular-Labels und gute Tastatur-Bedienbarkeit kosten wenig Zeit und machen die Seite für alle leichter bedienbar.',
    });
  } else {
    steps.push({
      title: 'Grenzfälle im Blick behalten',
      detail: 'Prüfen Sie kurz, ob wirklich keine Verbraucher-Buchungen, offenen Shops oder öffentlichen Ausschreibungen (BITV 2.0) betroffen sind.',
    });
    steps.push({
      title: 'Freiwillig kurz prüfen',
      detail: 'Eine kurze Prüfung im Browser zeigt grobe Fehler, die alle Besucherinnen und Besucher stören.',
    });
  }

  if (role === 'agency') {
    steps.push({
      title: 'Für Agenturen: Verbesserung nachweisen',
      detail: 'Halten Sie den Stand vor Ihrer Arbeit fest und geben Sie Ihrem Kunden danach einen Bericht mit Vorher und Nachher.',
    });
  }

  if (status === 'never' && (statusCode === 'required' || statusCode === 'likely_required_unsure')) {
    steps.push({
      title: 'Schwere Fehler zuerst beheben',
      detail: 'Kontraste, Beschriftungen von Knöpfen und Formularen, Bildtexte: Das hilft am meisten, bevor Sie Größeres umbauen.',
    });
  }

  return steps;
}
