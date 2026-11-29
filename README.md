# Happy Eck Kiosk – offizielle Website

Mehrseitige statische Website für Happy Eck Kiosk, Caldenhofer Weg 207, 59063 Hamm.

## Überblick

- `index.html`: Startseite mit Informationen, Services, Sortiment, Fotogalerie, FAQ, Impressum und Datenschutz
- `bestellen.html`: Links zu Wolt, Lieferando und WhatsApp plus Hinweise zum Bestellablauf
- `gls.html`: GLS Paketshop und Paketinformationen
- `guthaben.html`: durchsuchbares Anbieter- und Gutscheinverzeichnis (Verfügbarkeit vor Ort erfragen)
- `oeffnungszeiten.html`: Öffnungszeiten des Kiosks und GLS
- `kontakt.html` und `jobs.html`: externe FormSubmit-Formulare
- `anfahrt/index.html`: Google Maps und Apple Karten
- `kontakt-erfolg.html`, `bewerbung-erfolg.html`: Bestätigungsseiten, nicht zur Indexierung vorgesehen
- `admin/index.html`: geschützter Statistikbereich (Supabase). **Keine Umsatz- oder Bestelldaten.**

## Gestaltung und Verhalten

- `assets/home-shop.css` und `assets/shop-subpages.css`: Grundlayouts
- `assets/site-refresh.css`: gemeinsames aktuelles visuelles Design
- `assets/site-ux.js`: optionale Komfortfunktionen (Rechtliches-Deep-Links, nach oben)
- `assets/home-shop.js`, `assets/shop-navigation.js`: mobile Navigation
- `assets/opening-hours.mjs`: Öffnungsstatus nach Europe/Berlin; Feiertage und Ausnahmen werden nicht automatisch berücksichtigt
- `assets/analytics.js`: eigene Ereigniszählung für Website-Aufrufe und Klicks; keine Verkaufsstatistik
- `admin/admin-refresh.css`: Design des geschützten Adminbereichs

Die Website verwendet keinen Frontend-Build-Schritt. Keine neuen externen Designbibliotheken oder Tracking-Pakete.

## Branch- und Freigabeprozess

Arbeiten auf einem separaten `design/...`-Branch beginnen, überprüfen und über Pull Request nach `main` übernehmen. **Ohne ausdrückliche Freigabe des Inhabers keine Veröffentlichung, keine DNS- oder Hosting-Änderung.** Nicht allein aufgrund statischer Prüfungen eine vollständige Live- oder Browserfreigabe behaupten.

## Tests

Node.js 20 oder neuer:

```bash
npm install
npm test
npx playwright install chromium firefox webkit
npm run test:browser
```

Die Browser-Smoketests unterbinden Drittanbieter-Anfragen und senden keine Kontakt- oder Bewerbungsformulare ab. Das GitHub-Actions-Workflow ist bewusst manuell, solange der Runner nicht zuverlässig durchläuft.

## Vor einer Freigabe kontrollieren

1. Alle öffentlichen Seiten in Chrome, Safari und Firefox auf Smartphone, Tablet und Desktop
2. Menü, Galerie, Dialoge, Bestelllinks, Gutscheinsuche und GLS-Routen
3. Öffnungszeiten, Paketshop-Leistungen, Bestellwege, aktuelle Verfügbarkeit und Produktbilder
4. Kontakt- und Bewerbungsformular mit ausdrücklicher Freigabe des Inhabers, **keine echten personenbezogenen Testdaten**
5. Tastatur- und Screenreader-Bedienbarkeit, Performance und Cookie-/Datenschutzhinweise
6. Rechtliche Prüfung von Impressum und Datenschutztexten

Aktueller Prüfstand: [QA.md](QA.md).
