# Sportheim-Zettel – 1. FC LoLa 1948 e. V.

Digitale Schuldscheine („Zettel“) für das Sportheim: pro Gast ein Zettel, Getränke per Antippen notieren, später ganz oder teilweise bezahlen oder Guthaben einzahlen – mit Nachweis, wer was wann eingetragen hat.

**Adresse:** https://fc-lola.github.io/sportheim-zettel/

## Wie die App funktioniert
- Läuft im Browser auf dem Tablet im Sportheim (Android, Chrome), als App auf dem Startbildschirm.
- **Alle Daten (Gäste, Zettel, Zahlungen, Team, Notizen) liegen nur auf dem Tablet** (Browser-Speicher). In diesem Repository stehen **keine** Namen, Beträge oder Codes.
- Nach dem ersten Öffnen mit Internet läuft die App **auch ohne Internet** (Offline-Speicher `sw.js`). Updates holt sich das Tablet automatisch, sobald es online ist; sie gelten ab dem nächsten Start.
- Datensicherung: Reiter „Team“ → „Sicherung herunterladen“ (nur Chefs). Mit „Sicherung einspielen“ kommen die Daten auf ein neues Gerät. Wo Downloads gesperrt sind: „Als Text kopieren“ / „Text einfügen …“.
- Abmeldung automatisch jeden Morgen um 6 Uhr (Tageswechsel, auch für die Statistik).

## Funktionen (Kurzüberblick)
- Anmeldung per Mitarbeiter-Kachel und 4-stelligem Code
- Reiter: Favoriten, Alle Gäste (nach Mannschaft), Notizen (Nachbestellen + allgemeine Notizen), Artikel & Preise, Team, Verlauf, Statistik (nur Chefs)
- Bezahlen: kompletter Zettel mit Rückgeld-Rechner, Teilzahlung, Einzahlung als Guthaben, Guthaben auszahlen
- Nichts wird endgültig gelöscht: Gestrichenes bleibt sichtbar, alles steht im Verlauf

## Dateien
| Datei | Zweck |
|---|---|
| `index.html` | die ganze App (HTML, CSS, JavaScript, keine Bibliotheken) |
| `sw.js` | Offline-Speicher |
| `manifest.json`, `icon-192.png`, `icon-512.png` | App-Symbol und Startbildschirm |
| `logo.png` | Vereinslogo |
| `fonts.css`, `fonts/` | Schriften Barlow Condensed und Source Sans 3 (SIL Open Font License 1.1) |
| `.nojekyll` | GitHub Pages liefert die Dateien unverändert aus |

## Änderungen einspielen
1. Änderung in `index.html` (o. ä.) machen.
2. In `sw.js` die `VERSION` hochzählen (z. B. `zettel-v3` → `zettel-v4`), bei neuen Dateien die Liste `FILES` ergänzen.
3. Preise ändern Mitarbeiter in der App (Reiter „Artikel“); die Liste `PRICE_LIST` in `index.html` gilt nur für neue Installationen und die einmalige Umstellung.
4. Committen und auf `main` pushen – GitHub Pages veröffentlicht nach ca. 1–2 Minuten.
5. **Niemals** personenbezogene Daten (Namen, Codes, Beträge) in dieses öffentliche Repository schreiben. Gäste und Team werden in der App gepflegt.

Die Web-Adresse darf sich nicht ändern (Repository nicht umbenennen, nicht verschieben): Die Daten auf dem Tablet hängen an der Adresse.

## Versionen
- **v9.4 (31.12.2026)** – Uhrzeit neben der Akkuanzeige.
- **v9.3 (31.12.2026)** – Akkuanzeige in der Kopfzeile und auf dem Anmeldebildschirm (⚡ beim Laden, rot ab 20 %). Liefert der Browser keinen Akkustand, bleibt sie ausgeblendet.
- **v9.2 (31.12.2026)** – Zurück-Taste des Tablets führt innerhalb der App zurück (Fenster schließen, Gast → Liste, Reiter → Favoriten) und schließt die App nicht mehr. Behebt das Hängenbleiben beim Startlogo, wenn die App angeheftet ist.
- **v9.1 (23.12.2026)** – Sicherungstext in robustem Format (Kopf „SPORTHEIM-ZETTEL-SICHERUNG“, Base64, „ENDE-SICHERUNG“); Einspielen verträgt Zeilenumbrüche, Anrede/Signatur und Zitatzeichen aus E-Mails und nennt den Grund, wenn ein Text unvollständig ist. Ältere Sicherungen bleiben lesbar.
- **v9 (09.12.2026)** – echte Preisliste des Sportheims (51 Artikel in 9 Kategorien) statt Beispiel-Artikeln; vorhandene Geräte übernehmen sie automatisch, alte Artikel werden archiviert, bereits notierte Getränke behalten ihren Preis.
- **v8.1 (28.11.2026)** – Sicherung zusätzlich als Text kopieren/einfügen.
- **v8 (28.11.2026)** – erste Veröffentlichung auf GitHub Pages: Statistik, Notizen, Chef-Rolle, Guthaben, Vereinslogo, Datensicherung, Abmelden um 6 Uhr, Offline-Betrieb, lokale Schriften.
