# WN-Webting – Regeln für Claude

Zwei Leute (Elias und Christian) arbeiten an diesem Repo, jeder mit seinem
eigenen Claude. Diese Datei gilt für beide.

## Sprache
- Mit uns auf Deutsch sprechen. Commit-Nachrichten auf Deutsch.
- Texte auf der Website: Deutsch, echte Umlaute (ä, ö, ü, ß) im sichtbaren Text.

## Arbeitsweise mit Git
- **`main` ist live.** GitHub Pages veröffentlicht direkt aus `main`
  (https://wn-webting.github.io/WN-Webting/).
- Vor jeder Aufgabe: `git checkout main && git pull`.
- Committen und pushen nur, wenn Elias oder Christian „push“ sagt.
- Bei „push“ direkt auf `main`, ohne Branch und Pull Request:
  1. Änderungen committen.
  2. `git pull --rebase`, um die Änderungen des anderen zu holen.
  3. Bei Konflikten nichts überschreiben, sondern nachfragen.
  4. Wurde etwas geholt, kurz sagen, was, und prüfen, ob die Seite noch
     passt.
  5. `git push`. Niemals mit `--force`.
- Vorher absprechen, wer welche Seite anfasst. `styles.css` teilen sich alle
  Seiten.

## Aufbau
- Reine statische Website: HTML, CSS, Vanilla-JS. Kein Build, kein npm,
  keine Frameworks – und ohne Absprache auch keine einführen.
- Seiten: `index.html`, `ueber-uns.html`, `website-management.html`,
  `web-app-entwicklung.html`, `impressum.html`, `datenschutz.html`.
- `styles.css` ist das gemeinsame Design-System für alle Seiten. Farben,
  Abstände und Radien als Variablen in `:root` verwenden, keine neuen
  Einzelwerte erfinden.
- Skripte: `app.js` (alle Seiten: Einblenden, Buttons, Kontaktformular),
  `hero-typing.js` und `ribbon.js` (nur Startseite), `lightbox.js` (Großansicht
  der Bilder, Startseite und Über uns).
- Bilder liegen in `assets/images/`.
- Browser (vor allem am Handy) speichern CSS und JS zwischen. Wer `styles.css` oder ein Skript ändert, zählt die Version `?v=…` in allen HTML-Dateien hoch (z. B. `sed -i '' 's/v=20261216/v=NEUESDATUM/g' *.html`), sonst sieht man Änderungen verspätet.
- Das Kontaktformular sendet über Web3Forms.

## Qualität
- Animationen respektieren `prefers-reduced-motion` – bei neuen auch.
- Mobil mitdenken: jede Änderung auch in schmaler Breite prüfen.
- Ansehen lokal: `python3 -m http.server 8000` im Projektordner, dann
  http://localhost:8000 öffnen.

## Vor dem offiziellen Launch
- Alle Seiten haben `<meta name="robots" content="noindex, nofollow">`.
  Erst beim Launch entfernen, nicht vorher.

## Geheimnisse
- Keine Passwörter, privaten Schlüssel oder `.env`-Dateien committen
  (`.gitignore` deckt das ab).
