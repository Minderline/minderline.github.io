/* Minderline Software — Clean EN | DE Language Switcher (Default: EN, localStorage: minderline_lang) */
(function () {
  var STORAGE_KEY = "minderline_lang";

  var DE = {
    /* Shared Navigation & Footer */
    "nav.products": "Produkte",
    "nav.docs": "Doku",
    "nav.jiraDocs": "Jira-Exporter-Doku",
    "nav.support": "Support",
    "nav.supportContact": "Support & Kontakt",
    "nav.privacy": "Datenschutz",
    "nav.privacyFull": "Datenschutzerklärung",
    "nav.terms": "AGB & EULA",
    "nav.termsFull": "AGB & Lizenzbedingungen",
    "nav.impressum": "Impressum",
    "nav.contact": "Kontakt",

    "footer.desc": "Fokussierte Atlassian-Forge-Apps und Local-First-B2B-Tools aus Deutschland. Keine externen Server, keine Tracker, keine Cookies.",
    "footer.colProducts": "Produkte",
    "footer.colLegal": "Rechtliches & Kontakt",
    "footer.jiraProduct": "Clean Excel, PDF & Word Exporter for Jira",
    "footer.deckpress": "DeckPress für Figma",
    "footer.supportPortal": "Support-Portal",
    "footer.privacy": "Datenschutzerklärung",
    "footer.terms": "AGB & EULA",
    "footer.impressum": "Impressum",
    "footer.madeIn": "Entwickelt in Deutschland · Keine Cookies & keine Tracker",

    /* Shared Interactive Jira Exporter Preview */
    "preview.chromeTitle": "Jira Cloud · Clean Excel, PDF & Word Exporter",
    "preview.chromeBadge": "Runs on Atlassian · Native Forge",
    "preview.tabXlsx": 'Excel-Arbeitsmappe <span class="tab-ext">.xlsx</span>',
    "preview.tabPdf": 'Gebrandeter PDF-Bericht <span class="tab-ext">.pdf</span>',
    "preview.tabDocx": 'Kunden-Stundennachweis <span class="tab-ext">.docx</span>',
    "preview.metaBrowser": "100 % im Browser erzeugt",
    "preview.metaScopes": "Nur Lese-Berechtigungen",

    "preview.xlsxBtn": "↓ .xlsx herunterladen · 48 Vorgänge",
    "preview.colKey": "Schlüssel",
    "preview.colSummary": "Zusammenfassung",
    "preview.colStatus": "Status",
    "preview.colAssignee": "Zugewiesen",
    "preview.colTime": "Aufwand",
    "preview.colPts": "Story Pts",
    "preview.row1Summary": "OAuth-2.0-SSO-Callback-Härtung & Audit-Logs",
    "preview.row2Summary": "Quartals-Exportvorlagen für Berichte (DE / EN)",
    "preview.row3Summary": "Gebrandeter PDF-Berichtskopf & A3-Auto-Layout",
    "preview.row4Summary": "Projektübergreifende JQL-Paginierung ab 1.000 Vorgängen",
    "preview.stDone": "Erledigt",
    "preview.stProgress": "In Arbeit",
    "preview.stReview": "Im Review",
    "preview.sheetIssues": "Vorgänge",
    "preview.sheetWorklogs": "Arbeitsprotokolle",
    "preview.sheetSummary": "Übersicht",
    "preview.formula": 'SUMME(E2:E5) = <strong>29,75 h</strong> · Echte Zahlenzellen · A4-druckfertig',

    "preview.pdfTitle": "Q4 Sprint 24 — Management-Vorgangsbericht",
    "preview.pdfSub": "ACME Systems GmbH · Eigene Markenfarbe & PNG/JPEG-Logo",
    "preview.pdfDate": "22.12.2026 · A4 Querformat",
    "preview.pdfKpi1": "Vorgänge gesamt",
    "preview.pdfKpi2": "Erfasste Stunden",
    "preview.pdfKpi3": "Abgeschlossen",
    "preview.pdfColOwner": "Bearbeiter",
    "preview.pdfColLogged": "Erfasst",
    "preview.pdfFooterLeft": "ACME Systems GmbH · Lokal im Browser erzeugt",
    "preview.pdfFooterRight": "Seite 1 von 4",

    "preview.tsClient": "Kunde: <strong>Muster GmbH</strong>",
    "preview.tsRate": "Stundensatz: <strong>120 € / h</strong>",
    "preview.tsLang": "Sprache: <strong>DE / EN</strong>",
    "preview.tsPeriod": "Zeitraum: <strong>01.–22.12.2026</strong>",
    "preview.tsDocTitle": "Stundennachweis — Muster GmbH (Editierbar als .docx / .pdf)",
    "preview.tsDocSub": "Summen pro Person & Vorgang · Bereit zur Kundenfreigabe",
    "preview.tsBtn": "↓ .docx herunterladen",
    "preview.tsColIssue": "Vorgang",
    "preview.tsColPerson": "Mitarbeiter",
    "preview.tsColNote": "Tätigkeitsbeschreibung",
    "preview.tsColHours": "Stunden",
    "preview.tsColAmount": "Betrag",
    "preview.tsNote1": "SSO-Callback-Sicherheitsprüfung & Deployment",
    "preview.tsNote2": "Umsetzung der Excel- & PDF-Exportvorlagen",
    "preview.tsNote3": "PDF-Branding-Kopfzeile & Qualitätssicherung",
    "preview.tsTotalLabel": "Summe abrechenbare Zeiten (3 Einträge · Netto)",
    "preview.tsTotalAmount": "21,75 h · 2.610,00 €",
    "preview.tsSignLeft": "Freigabe / Unterschrift Kunde",
    "preview.tsSignRight": "Ort & Datum",


    /* Sample Export Downloads */
    "samples.copy": "<strong>Echte Beispieldateien herunterladen</strong> · Fiktive Musterdaten",
    "samples.xlsx": "Beispiel-.xlsx laden",
    "samples.pdf": "Beispiel-.pdf laden",

    /* Why Minderline Comparison Block */
    "why.eyebrow": "Warum Minderline",
    "why.h2": "Eine schlanke Forge-App statt drei getrennter Cloud-Add-ons.",
    "why.lead": "Direkter Vergleich zwischen Minderline Clean Exporter und typischen Legacy- oder externen Cloud-Exportern.",
    "why.colFeature": "Kriterium",
    "why.colOurs": "Minderline Clean Exporter",
    "why.colLegacy": "Typische Legacy- / Cloud-Exporter",
    "why.r1Dim": "All-in-One-Formate",
    "why.r1Ours": "Excel (.xlsx), gebrandetes PDF (.pdf), Word (.docx) und Kunden-Stundennachweise in einer einzigen App.",
    "why.r1Legacy": "Oft 2–3 separate kostenpflichtige Apps für Excel, PDF und Zeiterfassung erforderlich.",
    "why.r2Dim": "Sicherheit & Architektur",
    "why.r2Ours": "100 % Runs on Atlassian (natives Forge, keine externen Server, kein Datenabfluss).",
    "why.r2Legacy": "Externe Cloud-Server verarbeiten Ihre Jira-Daten außerhalb der Atlassian-Plattform.",
    "why.r3Dim": "Preisgestaltung",
    "why.r3Ours": "Transparent und fair — kostenlos bis 10 Nutzer, planbare Staffeln darüber.",
    "why.r3Legacy": "Teure Einzel-Add-ons pro Format, deren Lizenzkosten sich schnell summieren.",

    /* Homepage */
    "home.pillRuns": '<span class="pill-dot"></span>Runs on Atlassian',
    "home.pillPartner": "Verifizierter Atlassian-Partner",
    "home.pillMadeIn": "Entwickelt in Deutschland · DSGVO-konform",
    "home.heroH1": "Saubere, kundenfertige Jira-Exporte — ohne dass Daten Atlassian je verlassen.",
    "home.heroLede": "Minderline Software entwickelt fokussierte B2B-Tools, die nativ in Ihrem Workspace laufen. Verwandeln Sie Jira-Cloud-Vorgänge und Arbeitsprotokolle per Klick in strukturierte Excel-Arbeitsmappen, gebrandete PDF-Berichte und Word-Stundennachweise.",
    "home.ctaDocs": "Jira-Exporter-Doku öffnen",
    "home.ctaSupport": "Support kontaktieren",

    "home.productsEyebrow": "Produkte",
    "home.productsH2": "Fokussierte Software für echte Team-Workflows.",
    "home.productsLead": "Kein Ballast, kein externes SaaS-Lock-in und kein Datenabfluss. Jedes Werkzeug ist darauf ausgelegt, sofort sichtbar sauberere Ergebnisse als der Standard zu liefern.",

    "home.jiraStatus": '<span class="pill-dot pill-dot-amber"></span>In Prüfung im Atlassian Marketplace',
    "home.jiraDesc": "Native Atlassian-Forge-App für Jira Cloud. Exportieren Sie Projekte, Sprints, gespeicherte Filter oder eigene JQL-Abfragen als strukturierte Excel-Arbeitsmappen, gebrandete PDF-Berichte, Einzelvorgangs-Audits und Word-Stundennachweise.",
    "home.jiraF1": "Echte Excel-Zahlen & -Daten, Mehrblatt-Mappen (Vorgänge, Arbeitsprotokolle, Übersicht) & A4-Drucklayout",
    "home.jiraF2": "Gebrandete PDF-Berichte mit Ihrem Logo, Ihrer Markenfarbe und automatischem A3-Wechsel bei breiten Tabellen",
    "home.jiraF3": "Kunden-Stundennachweise (.docx & .pdf) mit gespeicherten Stundensätzen, DE/EN-Ausgabe und Unterschriftsfeldern",
    "home.jiraF4": "Nur Lese-Berechtigungen (<code>read:jira-work</code>, <code>read:jira-user</code>, <code>storage:app</code>) — keine externen Server",
    "home.jiraPrice": 'Kostenlos bis 10 Nutzer<span>Transparente Marketplace-Staffeln für größere Teams</span>',
    "home.jiraCta": "Zur Dokumentation →",

    "home.dpPill": "Figma-Plugin",
    "home.dpStatus": '<span class="pill-dot pill-dot-amber"></span>In Prüfung in der Figma Community',
    "home.dpTitle": "DeckPress für Figma",
    "home.dpDesc": "Verkleinert aufgeblähte Figma-PDF-Präsentationen auf versandfertige E-Mail-Größe — 100 % lokal in Figma ohne Server-Upload.",
    "home.dpSavings": "92 % kleiner",
    "home.dpBefore": "Standard-PDF-Export aus Figma",
    "home.dpAfter": "Optimiertes PDF mit DeckPress",
    "home.dpB1": "Scharfe Vektoren",
    "home.dpB2": "Markierbarer Text",
    "home.dpB3": "100 % lokal",
    "home.dpPrice": '100 % kostenlos<span>Kein Wasserzeichen · Kein Konto erforderlich</span>',
    "home.dpCta": "Support & Infos",

    "home.trustEyebrow": "Architektur & Vertrauen",
    "home.trustH2": "Von Anfang an für Enterprise-Sicherheitsprüfungen gebaut.",
    "home.trustLead": "Sicherheitsteams sollten nicht erst Drittanbieter-Auftragsverarbeiter prüfen müssen, nur um Jira-Tickets zu exportieren oder ein Foliendeck zu komprimieren.",
    "home.bento1Title": "Runs on Atlassian",
    "home.bento1Body": "Läuft vollständig nativ auf Atlassian Forge. Keine externen Backend-Server, kein Datenabfluss, volle Data-Residency-Konformität.",
    "home.bento2Title": "Nur Lese-Berechtigungen",
    "home.bento2Body": "Ausschließlich minimale Scopes. Unser Jira Exporter kann weder Vorgänge noch Workflows ändern, anlegen oder löschen.",
    "home.bento3Title": "Im Browser erzeugt",
    "home.bento3Body": "Jede Excel-, PDF- und Word-Datei wird lokal in Ihrem Browser erstellt und niemals an externe Render-Server hochgeladen.",
    "home.bento4Title": "Deutscher B2B-Anbieter",
    "home.bento4Body": "Veröffentlicht von Minderline Software (Denis Minderlein, Einzelunternehmen) mit DSGVO-konformem Support auf Deutsch & Englisch.",

    "home.ctaBandEyebrow": "Direkter Hersteller-Support",
    "home.ctaBandH2": "Fragen, Sicherheitsfragebögen oder Funktionswünsche?",
    "home.ctaBandBody": 'Schreiben Sie uns direkt auf Deutsch oder Englisch an <a href="mailto:support@minderline.com">support@minderline.com</a>. Wir antworten in der Regel innerhalb von 1–2 Werktagen (Mo–Fr, MEZ).',
    "home.ctaBandBtn1": "Support-Portal öffnen",
    "home.ctaBandBtn2": "Jira-Exporter-Dokumentation",

    /* Jira Exporter Docs (/jira-exporter/) */
    "jira.pillReadOnly": "Nur-Lese-Forge-App",
    "jira.pillLang": "Deutsch & Englisch",
    "jira.heroLede": "Exportieren Sie Jira-Cloud-Vorgänge als Excel-Arbeitsmappen, gebrandete PDF-Berichte, Einzelvorgangs-PDFs, Word-Dateien und Kunden-Stundennachweise. Jede Datei entsteht direkt in Ihrem Browser — keine Daten verlassen Ihre Jira-Site.",
    "jira.tocTitle": "Auf dieser Seite",
    "jira.tocQuick": "Schnellstart",
    "jira.toc1": "1. Wo Sie die App finden",
    "jira.toc2": "2. Vorgänge auswählen",
    "jira.toc3": "3. Spalten & Benutzerfelder",
    "jira.toc4": "4. Dateiformate",
    "jira.toc5": "5. Einzelnen Vorgang exportieren",
    "jira.toc6": "6. Kunden-Stundennachweise",
    "jira.toc7": "7. Vorlagen",
    "jira.toc8": "8. Sprache",
    "jira.toc9": "9. Daten, Datenschutz & Rechte",
    "jira.toc10": "10. Bekannte Grenzen",
    "jira.toc11": "11. Fehlerbehebung & FAQ",

    "jira.quickStart": "<strong>Schnellstart:</strong> Öffnen Sie <strong>Apps → Clean Excel + PDF Exporter</strong> (oder die Projekt-Seitenleiste), wählen Sie ein Projekt, einen Sprint, einen gespeicherten Filter oder eine JQL-Abfrage, klicken Sie auf <strong>Vorschau laden</strong>, wählen Sie Spalten und Format (Excel, PDF, Word oder Stundennachweis) und laden Sie die Datei direkt im Browser herunter.",

    "jira.s1h": "1. Wo Sie die App finden",
    "jira.s1th1": "Ort in Jira",
    "jira.s1th2": "Funktion",
    "jira.s1r1c1": "<strong>Apps</strong>-Menü → <em>Clean Excel + PDF Exporter</em>",
    "jira.s1r1c2": "Export aus jedem Projekt, Sprint, gespeicherten Filter oder jeder JQL-Abfrage.",
    "jira.s1r2c1": "Projekt-Seitenleiste → <em>Excel + PDF Exporter</em>",
    "jira.s1r2c2": "Dieselbe Ansicht, bereits auf das aktuelle Projekt vorgefiltert.",
    "jira.s1r3c1": "Vorgangsansicht → <strong>•••</strong> → <em>Export PDF / Excel</em>",
    "jira.s1r3c2": "Ein-Klick-Export des aktuell geöffneten Vorgangs.",

    "jira.s2h": "2. Vorgänge auswählen",
    "jira.s2p1": "Wählen Sie unter <strong>Welche Vorgänge?</strong> ein <strong>Projekt</strong>, einen <strong>Sprint</strong> oder einen <strong>gespeicherten Filter</strong> — oder geben Sie eine eigene <strong>JQL-Abfrage</strong> ein, zum Beispiel:",
    "jira.s2p2": "Klicken Sie auf <strong>Vorschau laden</strong>. Die Vorschau zeigt die ersten passenden Vorgänge sowie die ungefähre Gesamtzahl. Große Exporte mit mehr als 1.000 Vorgängen werden seitenweise mit Fortschrittsbalken geladen und lassen sich jederzeit abbrechen.",

    "jira.s3h": "3. Spalten und benutzerdefinierte Felder",
    "jira.s3p1": "Wählen Sie unter <strong>Spalten</strong> die gewünschten Felder: Schlüssel, Vorgangstyp, Zusammenfassung, Status, Priorität, Zugewiesene Person, Autor, Projekt, Sprint, Story Points, aufgewendete Zeit, Schätzung, Erstellt, Aktualisiert, Fälligkeitsdatum, Lösung, Stichwörter, Komponenten, Lösungsversionen, Übergeordneter Vorgang und Beschreibung.",
    "jira.s3p2": "Ihre eigenen Jira-Felder erscheinen unter <strong>Benutzerdefinierte Felder aus Ihrem Jira</strong>. Über <strong>Feld suchen</strong> finden Sie jedes Feld direkt nach Namen.",

    "jira.s4h": "4. Dateiformate",
    "jira.s4th1": "Format",
    "jira.s4th2": "Ideal für",
    "jira.s4th3": "Optionen",
    "jira.s4r1c1": "<strong>Excel</strong> (.xlsx)",
    "jira.s4r1c2": "Filtern, Auswerten & Rechnen",
    "jira.s4r1c3": "Übersichtsblatt mit Kennzahlen, Kommentarblatt und Arbeitsprotokoll-Blatt. Druckfertig im A4-Querformat; Daten und Zahlen sind echte Excel-Werte.",
    "jira.s4r2c1": "<strong>PDF-Bericht</strong>",
    "jira.s4r2c2": "Weitergabe einer Vorgangsliste",
    "jira.s4r2c3": "Titel, Firmenname in der Fußzeile, eigenes Logo und Markenfarbe. Berichte ab 13 Spalten wechseln automatisch auf A3-Querformat.",
    "jira.s4r3c1": "<strong>PDF-Vorgangsbericht</strong>",
    "jira.s4r3c2": "Abnahme & Audit eines Vorgangs",
    "jira.s4r3c3": "Details, Beschreibung, Kommentare und Arbeitsprotokolle eines einzelnen Vorgangs.",
    "jira.s4r4c1": "<strong>Word</strong> (.docx)",
    "jira.s4r4c2": "Nachbearbeitung vor dem Versand",
    "jira.s4r4c3": "Vorgangsbericht und Stundennachweis als editierbare Word-Dateien.",
    "jira.s4p1": "Wählen Sie das Format unter <strong>Welches Format?</strong> und klicken Sie auf den Download-Button, z. B. <strong>Excel-Datei herunterladen</strong>.",

    "jira.s5h": "5. Einzelnen Vorgang exportieren",
    "jira.s5p1": "Öffnen Sie einen Vorgang, klicken Sie auf <strong>•••</strong> und wählen Sie <strong>Export PDF / Excel</strong>. Entscheiden Sie sich für <strong>PDF-Vorgangsbericht</strong>, Excel oder Word und laden Sie die Datei direkt herunter.",

    "jira.s6h": "6. Kunden-Stundennachweise",
    "jira.s6p1": "Öffnen Sie <strong>Stundennachweis</strong>, um Jira-Arbeitsprotokolle direkt in einen sauberen Leistungsnachweis für Kunden zu verwandeln:",
    "jira.s6li1": "Wählen Sie den <strong>Zeitraum</strong>: diese Woche, letzte Woche, dieser Monat, letzter Monat, alles oder ein benutzerdefinierter Zeitraum.",
    "jira.s6li2": "Klicken Sie auf <strong>Stunden anzeigen</strong>. Projekt, Sprint und Filter aus der linken Spalte gelten auch hier.",
    "jira.s6li3": "Geben Sie <strong>Kunde</strong>, Stundensatz und optional eine Notiz an. Bereits genutzte Kunden lassen sich aus der Liste wählen und bringen ihren Stundensatz mit.",
    "jira.s6li4": "Klicken Sie auf <strong>Stundennachweis herunterladen</strong> für eine PDF- oder Word-Datei mit Summen pro Person und Vorgang, Einzelnachweisen sowie Unterschriftsfeldern.",
    "jira.s6note": "<strong>Sicherheitshinweis:</strong> Kunde, Stundensatz und Notiz sind bei jedem Öffnen des Stundennachweises leer, damit nichts versehentlich an den falschen Kunden geht. Ein Stundennachweis ist keine Rechnung — der Titel bleibt immer „Stundennachweis“.",
    "jira.s6p2": "Arbeitsprotokolle werden nach ihrer Startzeit in der gewählten Zeitzone gewertet. Es werden nur Arbeitsprotokolle berücksichtigt, für die Sie in Jira Leserechte besitzen. Stunden von Personen ohne Stundensatz werden ausgewiesen, aber nicht in die Summe eingerechnet.",

    "jira.s7h": "7. Vorlagen",
    "jira.s7p1": "Vergeben Sie unter <strong>Vorlagen</strong> einen Namen für Ihre aktuelle Auswahl (z. B. „Sprint-Review“) und klicken Sie auf <strong>Auswahl als Vorlage speichern</strong>. Eine Vorlage merkt sich Abfrage, Spalten und Format. Vorlagen werden nativ im Atlassian-Forge-Speicher Ihrer Jira-Site abgelegt.",

    "jira.s8h": "8. Sprache",
    "jira.s8p1": "Die App startet in Ihrer Jira-Sprache: Deutsch bei Deutsch, Englisch bei allen anderen Sprachen. Oben rechts unter <strong>Sprache</strong> können Sie jederzeit umschalten. Ihre Wahl gilt auch für die erzeugten PDF-, Excel- und Word-Dateien sowie deren Dateinamen. Feldwerte wie Statusnamen werden unverändert aus Jira übernommen.",

    "jira.s9h": "9. Daten, Datenschutz und Berechtigungen",
    "jira.s9callout": "<strong>Runs on Atlassian · Data Residency:</strong> Diese App läuft zu 100 % auf Atlassian Forge. Minderline Software betreibt keine externen Backend-Server für diese App und erhält keinerlei Jira-Daten.",
    "jira.s9li1": "<strong>Runs on Atlassian:</strong> Die App läuft vollständig auf Atlassian Forge. Es gibt keine externen Server und keinen Datenversand außerhalb von Atlassian.",
    "jira.s9li2": "<strong>Dateien entstehen im Browser:</strong> Exportierte Dateien werden nirgendwo hochgeladen.",
    "jira.s9li3": "<strong>Nur Lesezugriff:</strong> Die App kann keine Vorgänge ändern, erstellen oder löschen.",
    "jira.s9li4": "<strong>Auf Ihrer Site gespeichert:</strong> Ausschließlich Ihre Exportvorlagen im Forge-App-Speicher.",
    "jira.s9li5": "<strong>Nur lokal in Ihrem Browser gespeichert:</strong> Kundenliste, Stundensätze, Firmenname, Logo und Markenfarbe (Browser-Local-Storage). Durch Löschen der Browserdaten werden diese entfernt.",
    "jira.s9th1": "Berechtigung (Scope)",
    "jira.s9th2": "Wofür die App sie benötigt",
    "jira.s9r1c2": "Liest Vorgänge, Felder, Kommentare, Arbeitsprotokolle, Projekte, Sprints und gespeicherte Filter für den Export.",
    "jira.s9r2c2": "Zeigt Namen von zugewiesenen Personen, Autoren sowie Verfassern von Kommentaren und Arbeitsprotokollen an.",
    "jira.s9r3c2": "Speichert Ihre Exportvorlagen direkt auf Ihrer Jira-Site.",
    "jira.s9p1": 'Vollständige Datenschutzerklärung: <a href="https://minderline.com/privacy/">minderline.com/privacy</a>',

    "jira.s10h": "10. Bekannte Grenzen",
    "jira.s10li1": "PDF-Dateien unterstützen noch keine japanischen, chinesischen oder koreanischen Schriftzeichen. Excel und Word hingegen schon.",
    "jira.s10li2": "Die App sieht ausschließlich Vorgänge und Arbeitsprotokolle, auf die Ihr Jira-Konto Zugriff hat.",
    "jira.s10li3": "Logos müssen im PNG- oder JPEG-Format vorliegen.",

    "jira.s11h": "11. Fehlerbehebung, FAQ & Support",
    "jira.s11th1": "Meldung / Situation",
    "jira.s11th2": "Lösung",
    "jira.s11r1c1": "„Jira versteht diese Abfrage nicht“",
    "jira.s11r1c2": "Prüfen Sie Schreibweise, Feldnamen und Anführungszeichen in Ihrer JQL-Abfrage.",
    "jira.s11r2c1": "„Sie haben nicht die Jira-Berechtigung …“",
    "jira.s11r2c2": "Bitten Sie Ihren Jira-Administrator um Zugriff auf das jeweilige Projekt oder den Filter.",
    "jira.s11r3c1": "„Jira begrenzt Anfragen derzeit“",
    "jira.s11r3c2": "Warten Sie einen kurzen Moment und versuchen Sie es erneut. Sehr große Exporte benötigen ggf. einen zweiten Anlauf.",
    "jira.s11r4c1": "Keine Vorgänge in der Vorschau",
    "jira.s11r4c2": "Passen Sie Projekt, Sprint oder JQL-Abfrage an.",
    "jira.s11p1": 'Kommen Sie nicht weiter oder benötigen Sie Unterstützung bei einer Sicherheitsprüfung? Nutzen Sie unser <a href="https://minderline.com/support/">Support-Portal</a> oder schreiben Sie an <a href="mailto:support@minderline.com">support@minderline.com</a>. Bitte nennen Sie den ausgeführten Schritt, die Meldung und gern einen Screenshot ohne vertrauliche Daten.',

    /* Support Page (/support/) */
    "sup.eyebrow": "Support-Portal · DE / EN",
    "sup.h1": "Support & Kontakt",
    "sup.lede": "Direkter Hersteller-Support für Clean Excel, PDF & Word Exporter for Jira und DeckPress für Figma — in der Regel innerhalb von 1–2 Werktagen (Mo–Fr, MEZ).",
    "sup.sideDirect": "Direktkontakt",
    "sup.sideEmail": '<strong>E-Mail:</strong><br /><a href="mailto:support@minderline.com">support@minderline.com</a>',
    "sup.sideResp": "Antwortzeit: 1–2 Werktage<br />(Mo–Fr, MEZ)",
    "sup.sideRes": "Ressourcen",
    "sup.tocDocs": "Jira-Exporter-Doku & FAQ",
    "sup.tocForm": "Kontaktformular",
    "sup.tocJira": "Jira-Exporter-Support",
    "sup.tocDp": "DeckPress",
    "sup.info1": '<strong>Direkter Support:</strong> Schreiben Sie uns jederzeit an <a href="mailto:support@minderline.com">support@minderline.com</a>. Wir antworten in der Regel innerhalb von <strong>1–2 Werktagen</strong> (Mo–Fr, MEZ).',
    "sup.info2": "<strong>Hilfreiche Angaben:</strong> Bitte nennen Sie Produkt, Version und eine kurze Beschreibung (Screenshots ohne vertrauliche Daten sind willkommen).",
    "sup.formH2": "Kontaktformular",
    "sup.lblName": "Name",
    "sup.phName": "Ihr Name",
    "sup.lblEmail": "E-Mail",
    "sup.phEmail": "name@firma.de",
    "sup.lblMsg": "Nachricht",
    "sup.phMsg": "Produkt, Version, kurze Beschreibung …",
    "sup.formNote": 'Ihre Nachricht wird direkt über den Dienst Web3Forms (<a href="https://web3forms.com/" rel="noopener" target="_blank">web3forms.com</a>) an <a href="mailto:support@minderline.com">support@minderline.com</a> übermittelt. Siehe <a href="/privacy/">Datenschutzerklärung</a>. Antwort in der Regel innerhalb von 1–2 Werktagen.',
    "sup.btnSend": "Nachricht senden",
    "sup.jiraDesc": 'Forge-App für Jira Cloud: saubere Excel-, PDF- und Word-Exporte sowie Kunden-Stundennachweise. Läuft vollständig auf Atlassian („Runs on Atlassian“), keine Daten verlassen Jira. Bei Problemen geben Sie bitte Jira-Site, Projekt, Filter und Exportformat an. Siehe auch die <a href="/jira-exporter/">Dokumentation & FAQ</a>.',
    "sup.dpDesc": "Kostenloses Figma-Plugin für kompakte PDF-Präsentationen — 100 % lokal. Bei Fehlern nennen Sie bitte Ihre Figma-Version sowie die betroffene Datei oder den Frame.",
    "sup.legalH2": "Rechtliches",
    "sup.legalLinks": '<a href="/impressum/">Impressum</a> · <a href="/privacy/">Datenschutzerklärung</a> · <a href="/terms/">AGB & EULA</a>',

    /* Privacy Policy (/privacy/) */
    "priv.eyebrow": "Rechtliches · DSGVO / GDPR",
    "priv.h1": "Datenschutzerklärung",
    "priv.lede": "Local-First-Software, native Atlassian-Forge-Apps, keine Tracker und keine Cookies.",
    "priv.tocTitle": "Abschnitte",
    "priv.toc1": "1. Keine Datenerhebung",
    "priv.toc2": "2. Berechtigungen & Speicher",
    "priv.toc2a": "2a. Jira-Exporter-App",
    "priv.toc3": "3. Zahlungen & Lizenzen",
    "priv.toc4": "4. Support-E-Mails",
    "priv.toc4a": "4a. Kontaktformular",
    "priv.toc5": "5. Ihre DSGVO-Rechte",
    "priv.toc6": "6. Diese Website",
    "priv.metaDate": "<strong>Stand:</strong> 22. Dezember 2026",
    "priv.metaPub": "<strong>Anbieter:</strong> Minderline Software (Denis Minderlein, Einzelunternehmen), Deutschland",
    "priv.metaContact": '<strong>Kontakt / Support:</strong> <a href="mailto:support@minderline.com">support@minderline.com</a>',
    "priv.metaWeb": '<strong>Website:</strong> <a href="https://minderline.com/">https://minderline.com</a>',

    "priv.s1h": "1. Grundprinzip: Keine Datenerhebung",
    "priv.s1p": "Unsere Browser-Erweiterungen, Design-Plugins, Desktop-Tools und Marketplace-Apps sind so konzipiert, dass sie zu <strong>100 % lokal</strong> auf Ihrem Gerät oder direkt innerhalb Ihrer bestehenden Arbeitsplattform laufen.",
    "priv.s1li1": "Wir erheben, übertragen, speichern oder verkaufen <strong>keine</strong> Ihrer Dateien, Dokumente, Seiteninhalte, Tabellen, Designs oder persönlichen Browserverläufe auf externen Servern.",
    "priv.s1li2": "Wir setzen in unseren Werkzeugen <strong>keine</strong> Werbe-Tracker oder Verhaltensanalysen von Drittanbietern ein.",

    "priv.s2h": "2. Berechtigungen & Plattformspeicher",
    "priv.s2li1": "Alle von einem Tool angeforderten Berechtigungen (z. B. Lesen des aktiven Tabs oder der aktuellen Tabelle) werden ausschließlich auf Anforderung genutzt, wenn Sie eine Funktion auslösen.",
    "priv.s2li2": "Nutzereinstellungen und Präferenzen werden lokal in Ihrem Browser- bzw. App-Speicher abgelegt (oder im nativen Speicher Ihrer Arbeitsplattform, wie z. B. Atlassian Forge Storage).",

    "priv.s2ah": "2a. Clean Excel, PDF & Word Exporter for Jira",
    "priv.s2ap": "Die App läuft auf Atlassian Forge („Runs on Atlassian“) und sendet keine Daten außerhalb von Atlassian. Exportierte Dateien werden direkt in Ihrem Browser erstellt und nicht hochgeladen. Die App speichert Exportvorlagen im Forge-App-Speicher auf Ihrer Jira-Site. Kundennamen, Stundensätze, Firmenname, Logo und Markenfarbe werden ausschließlich im Local Storage Ihres Browsers gespeichert. Die App liest Vorgänge, Felder, Kommentare, Arbeitsprotokolle und Benutzernamen mit den reinen Lese-Scopes <code>read:jira-work</code> und <code>read:jira-user</code>. Minderline Software erhält keinerlei dieser Daten.",

    "priv.s3h": "3. Zahlungen & Lizenzierung",
    "priv.s3p": "Beim Erwerb einer kostenpflichtigen Lizenz erfolgen Zahlungsabwicklung und steuerliche Rechnungsstellung über den jeweiligen Marktplatz (Atlassian Marketplace, Chrome Web Store oder Figma Community). Wir erhalten lediglich die minimalen Lizenz-Metadaten zur Validierung Ihres Kaufs (z. B. Lizenzstatus und Bestell-E-Mail). Kreditkartendaten sehen oder speichern wir niemals.",

    "priv.s4h": "4. Support-E-Mails",
    "priv.s4p": "Wenn Sie uns per E-Mail kontaktieren, verwenden wir Ihre Nachricht und E-Mail-Adresse ausschließlich zur Bearbeitung Ihrer Anfrage und löschen sie, sobald sie nicht mehr benötigt wird und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.",

    "priv.s4ah": "4a. Kontaktformular",
    "priv.s4ap": 'Für unser Kontaktformular unter <a href="https://minderline.com/support/#kontaktformular">minderline.com/support/#kontaktformular</a> nutzen wir den Dienst Web3Forms (<a href="https://web3forms.com/" rel="noopener" target="_blank">web3forms.com</a>) als Auftragsverarbeiter. Die von Ihnen eingegebenen Daten (Name, E-Mail-Adresse und Nachricht) werden beim Klick auf „Nachricht senden“ an Web3Forms übermittelt und per E-Mail an <a href="mailto:support@minderline.com">support@minderline.com</a> weitergeleitet (über Cloudflare Email Routing an unseren Postfachanbieter Microsoft Outlook.com, siehe Abschnitt 4). Rechtsgrundlage: Art. 6 Abs. 1 lit. b und f DSGVO (Beantwortung Ihrer Anfrage). Ihre Daten werden nach abschließender Bearbeitung gelöscht, sofern keine gesetzlichen Aufbewahrungspflichten bestehen. Diese Website selbst wird über GitHub Pages (GitHub Inc.) gehostet, wobei beim Abruf technisch notwendige Verbindungsdaten (z. B. IP-Adresse) verarbeitet werden.',

    "priv.s5h": "5. Ihre Rechte (DSGVO)",
    "priv.s5p": 'Nach der EU-DSGVO haben Sie das Recht auf Auskunft, Berichtigung oder Löschung der bei uns gespeicherten personenbezogenen Daten (z. B. Support-E-Mails) sowie das Recht auf Beschwerde bei einer Aufsichtsbehörde. Kontakt: <a href="mailto:support@minderline.com">support@minderline.com</a>.',

    "priv.s6h": "6. Diese Website",
    "priv.s6p": 'Die Website von Minderline Software (<a href="https://minderline.com/">minderline.com</a>) verwendet keine Tracker und keine Cookies. Alle Seiten werden als statische Dokumente mit Systemschriften und ohne Drittanbieter-Analyse- oder Werbeskripte ausgeliefert. Der einzige Drittanbieterdienst ist das optionale Kontaktformular auf der Support-Seite über Web3Forms (siehe Abschnitt 4a). Ihre gewählte Anzeigesprache (EN/DE) wird ausschließlich lokal im Browser (Local Storage) gespeichert.',

    /* Terms & EULA (/terms/) */
    "terms.eyebrow": "Rechtliches · B2B-AGB & EULA",
    "terms.h1": "AGB, EULA & Erstattungsrichtlinie",
    "terms.lede": "Klare geschäftliche Bedingungen für Apps von Minderline Software, Atlassian-Marketplace-Erweiterungen und kostenlose Tools.",
    "terms.tocTitle": "Abschnitte",
    "terms.toc1": "1. Geltungsbereich & EULA",
    "terms.toc2": "2. Lizenz",
    "terms.toc3": "3. Kostenlose Tools",
    "terms.toc4": "4. Gewährleistung & Haftung",
    "terms.toc5": "5. Erstattungen",
    "terms.toc6": "6. Support",
    "terms.metaDate": "<strong>Stand:</strong> 22. Dezember 2026",
    "terms.metaPub": "<strong>Anbieter:</strong> Minderline Software — Denis Minderlein (Einzelunternehmen), Deutschland",
    "terms.metaSupport": '<strong>Support:</strong> <a href="mailto:support@minderline.com">support@minderline.com</a>',
    "terms.metaWeb": '<strong>Website:</strong> <a href="https://minderline.com/">https://minderline.com</a>',

    "terms.s1h": "1. Geltungsbereich & Atlassian Marketplace EULA",
    "terms.s1p": "Diese Bedingungen regeln die Nutzung von Softwareprodukten von Minderline Software (einschließlich Atlassian-Forge-Apps, Figma-Plugins, Browser-Erweiterungen und Web-Werkzeugen). Für Apps, die über den <strong>Atlassian Marketplace</strong> bezogen oder installiert werden (wie <em>Clean Excel, PDF & Word Exporter for Jira</em>), gelten ergänzend die jeweiligen Atlassian Marketplace Terms of Use sowie die Standard End User License Agreement (EULA); im Konfliktfall hinsichtlich Abrechnung oder Lizenzierung haben die Bedingungen des Marktplatzes Vorrang.",

    "terms.s2h": "2. Lizenz",
    "terms.s2p": "Jede kostenpflichtige Lizenz gewährt ein einfaches, nicht übertragbares Nutzungsrecht gemäß der gewählten Lizenzstufe (Einzelplatz-, Nutzer- oder Organisationslizenz laut Produktbeschreibung). Reverse Engineering, Weiterverbreitung oder Weiterverkauf sind unzulässig, soweit nicht zwingendes Recht dies gestattet.",

    "terms.s3h": "3. Kostenlose Tools & Vorab-Prüfungen",
    "terms.s3p": 'Kostenlose Produkte und Web-Werkzeuge (wie <em>DeckPress</em> für Figma sowie der kostenlose <em>BFSG-Check</em> unter <a href="https://minderline.com/bfsg-check/">minderline.com/bfsg-check</a>) dienen als technische Hilfsmittel. Automatisierte Prüfungen ersetzen weder eine manuelle Prüfung noch eine offizielle Zertifizierung oder Rechtsberatung nach BFSG, BITV oder WCAG.',

    "terms.s4h": "4. Gewährleistung & Haftung",
    "terms.s4p1": "Unsere Werkzeuge richten sich an Unternehmen (B2B, Unternehmer im Sinne des § 14 BGB). Sie unterstützen technische Arbeitsabläufe (z. B. Exporte, Zeiterfassung, Prüfungen) und stellen keine Rechts-, Steuer- oder Compliance-Beratung dar. Es gelten die gesetzlichen Gewährleistungsrechte.",
    "terms.s4p2": "Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit, für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit, nach dem Produkthaftungsgesetz sowie im Umfang einer übernommenen Garantie. Bei leichter Fahrlässigkeit haften wir nur bei Verletzung wesentlicher Vertragspflichten (Pflichten, deren Erfüllung die ordnungsgemäße Durchführung des Vertrags erst ermöglicht und auf deren Einhaltung Sie regelmäßig vertrauen dürfen), begrenzt auf den vertragstypischen, vorhersehbaren Schaden. Im Übrigen ist die Haftung für leichte Fahrlässigkeit ausgeschlossen.",
    "terms.s4p3": "Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts (CISG).",

    "terms.s5h": "5. Erstattungen",
    "terms.s5p": 'Soweit nicht die Erstattungsrichtlinie des jeweiligen Marktplatzes gilt (Atlassian Marketplace, Chrome Web Store, Figma Community), bieten wir eine unkomplizierte 14-tägige Erstattung an, falls das Tool nicht wie beschrieben funktioniert. Schreiben Sie dazu einfach mit Ihrer Bestellnummer an <a href="mailto:support@minderline.com">support@minderline.com</a>.',

    "terms.s6h": "6. Support",
    "terms.s6p": 'Für Fehlerberichte, Sicherheitsfragebögen oder Lizenzfragen schreiben Sie an <a href="mailto:support@minderline.com">support@minderline.com</a> oder nutzen Sie unser <a href="/support/">Support-Portal</a> mit Produktname, Version und kurzer Problembeschreibung. Wir antworten in der Regel innerhalb von 1–2 Werktagen (Mo–Fr, MEZ).',

    /* 404 Page */
    "e404.h1": "Seite nicht gefunden",
    "e404.lede": "Diese Adresse gehört zu keiner Seite auf der Website von Minderline Software.",
    "e404.btnHome": "Zur Startseite",
    "e404.btnSupport": "Support kontaktieren"
  };

  var originals = new Map();

  function getSavedLang() {
    try {
      var v = window.localStorage.getItem(STORAGE_KEY);
      return v === "de" ? "de" : "en";
    } catch (e) {
      return "en";
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function cacheOriginals() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (!originals.has(el)) originals.set(el, { mode: "text", val: el.textContent });
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      if (!originals.has(el)) originals.set(el, { mode: "html", val: el.innerHTML });
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      if (!originals.has(el)) originals.set(el, { mode: "ph", val: el.getAttribute("placeholder") || "" });
    });
  }

  function applyLang(lang) {
    var target = lang === "de" ? "de" : "en";
    window.__minderlineLang = target;
    document.documentElement.setAttribute("lang", target);

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      var active = btn.getAttribute("data-lang-btn") === target;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.classList.toggle("is-active", active);
    });

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (target === "de" && Object.prototype.hasOwnProperty.call(DE, key)) {
        el.textContent = DE[key];
      } else if (originals.has(el)) {
        el.textContent = originals.get(el).val;
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (target === "de" && Object.prototype.hasOwnProperty.call(DE, key)) {
        el.innerHTML = DE[key];
      } else if (originals.has(el)) {
        el.innerHTML = originals.get(el).val;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (target === "de" && Object.prototype.hasOwnProperty.call(DE, key)) {
        el.setAttribute("placeholder", DE[key]);
      } else if (originals.has(el)) {
        el.setAttribute("placeholder", originals.get(el).val);
      }
    });

    document.dispatchEvent(new CustomEvent("minderline:langchange", { detail: { lang: target } }));
  }

  function init() {
    cacheOriginals();
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = btn.getAttribute("data-lang-btn") === "de" ? "de" : "en";
        saveLang(next);
        applyLang(next);
      });
    });
    applyLang(getSavedLang());
  }

  window.minderlineI18n = {
    getLang: function () { return window.__minderlineLang || "en"; },
    setLang: function (lang) { saveLang(lang === "de" ? "de" : "en"); applyLang(lang); }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
