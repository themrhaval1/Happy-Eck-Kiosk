# Happy Eck – Qualitätsprüfung und offene Aufgaben (29. November 2026)

## Stand

Diese Datei dokumentiert die Änderungen der Website-Überarbeitung auf dem Branch `design/happy-eck-complete-20261129`. Frühere Versionen sind bereits in `main` übernommen worden. Eine GitHub-Zusammenführung beweist jedoch **nicht**, dass die Domain schon neu ausgeliefert wurde.

## Im Code verbessert

- Alle zehn öffentlichen HTML-Seiten teilen die aktuelle Designschicht und eine kleine Komfortdatei.
- Konsistente Footer-Navigation mit Direktzugriff auf Bestellungen, Öffnungszeiten, Kontakt, Impressum und Datenschutz.
- Die zu Impressum/Datenschutz gehörenden Details werden bei Direktlink `/#...` geöffnet.
- Mehr Sprunglinks, verständlichere Navigation und mobile Menü-Beschriftungen.
- FAQ auf der Startseite und drei einfache Bestellschritte auf der Bestellseite.
- Verwaister Demoeintrag „Test Karte“ aus dem öffentlichen Gutscheinkatalog entfernt.
- Leere Bestätigungseiten aus der Suchmaschinenindexierung ausgeschlossen.
- Canonical- und Social-Media-Metadaten an den bisher fehlenden Stellen ergänzt.
- Vorhandene Öffnungszeiten bleiben Kiosk 08:30–00:00 (Freitag/Samstag bis 01:00) und GLS 08:30–00:00. Live-Status benutzt Europe/Berlin.
- Der Adminbereich bleibt privat und zeigt ausschließlich Websitestatistiken, keine Verkäufe. Anmeldung und API-Logik wurden nicht umgebaut.
- Datenschutztexte präzisieren die eingesetzte eigene, cookielose Ereigniszählung. **Keine juristische Prüfung erfolgt.**
- Statische Regressionstests im Testpaket ergänzt.

## Nachvollziehbare Prüfungen

- Änderungen von HTML/CSS/JS gegengeprüft, interne Referenzen und Anker abgleichbar mit `tests/site.test.mjs`.
- CSS-Klammerpaare und IDs zusätzlich im Bearbeitungsprozess geprüft.
- Keine externen Formulardienste live ausgelöst.

## Noch NICHT als bestanden melden

- Kein erfolgreich ausgeführter vollständiger Playwright-Durchlauf auf aktuellen Browsern dokumentiert.
- Keine vollständige Live-Domain- oder CDN-Freigabe; Live-Sichtprüfung noch erforderlich.
- Keine Lighthouse-/Core-Web-Vitals-Messung, keine WCAG-/Screenreader-Zertifizierung.
- Externe Wolt-, Lieferando-, GLS-, Google- und Apple-Links nicht Ende-zu-Ende verifiziert.
- Kontakt- und Bewerbungsformular nicht mit realer E-Mail-Zustellung getestet; FormSubmit kann zusätzliche Freischaltung erfordern.
- Rechtliche Prüfung der Datenschutzhinweise, des Impressums und der Einwilligung in Formulare weiterhin erforderlich.

**Eine Designverbesserung ist keine objektiv bestätigte „10/10“-Bewertung.**
