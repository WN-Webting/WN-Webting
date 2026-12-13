# WN-Webting – Regeln für Claude

Zwei Leute (Elias und Christian) arbeiten an diesem Repo, jeder mit seinem
eigenen Claude. Diese Datei gilt für beide.

## Sprache
- Mit uns auf Deutsch sprechen. Commit-Nachrichten auf Deutsch.
- Texte auf der Website: Deutsch, echte Umlaute (ä, ö, ü, ß) im sichtbaren Text.

## Arbeitsweise mit Git
- **`main` ist live.** GitHub Pages veröffentlicht direkt aus `main`
  (https://wn-webting.github.io/WN-Webting/). Nie direkt auf `main` pushen.
- Vor jeder Aufgabe: `git checkout main && git pull`, dann einen Branch
  anlegen: `<name>/<kurzbeschreibung>`, z. B. `christian/kontaktformular`.
- Am Ende committen, pushen und einen Pull Request öffnen. Der andere
  schaut drüber und mergt.
- Kleine PRs, eine Sache pro PR. Lange offene Branches vermeiden, sonst
  gibt es Konflikte.
- Vorher absprechen, wer welche Seite anfasst. `styles.css` teilen sich alle
  Seiten – Änderungen dort im PR kurz erwähnen.

## Aufbau
- Reine statische Website: HTML, CSS, Vanilla-JS. Kein Build, kein npm,
  keine Frameworks – und ohne Absprache auch keine einführen.
- Seiten: `index.html`, `ueber-uns.html`, `website-management.html`,
  `web-app-entwicklung.html`, `impressum.html`, `datenschutz.html`.
- `styles.css` ist das gemeinsame Design-System für alle Seiten. Farben,
  Abstände und Radien als Variablen in `:root` verwenden, keine neuen
  Einzelwerte erfinden.
- Skripte: `app.js` (alle Seiten: Einblenden, Buttons, Kontaktformular),
  `hero-typing.js` und `ribbon.js` (nur Startseite).
- Bilder liegen in `assets/images/`.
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
