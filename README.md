# Alec Strassen Website Starter

## Struktur

- Startseite: `index.html`
- Design: `style.css`
- Chemie: `chemie/index.html`
- Physik: `physik/index.html`
- Physik/Gymi: `physik/gymi/index.html`
- Physik/FMS: `physik/fms/index.html`
- Suche mit Schulstufenfilter: `suche/index.html`

## Suche pflegen

Die Suche läuft direkt im Browser, ohne Serverdienst oder externe Bibliotheken. Sie durchsucht Titel, Kurzbeschreibungen, Suchbegriffe und Schulstufen der Einträge in `search.js`. PDF-Inhalte selbst werden nicht durchsucht.

Neue veröffentlichte Themen und Materialien im Array `materials` ergänzen: Titel, Typ, Beschreibung, Suchbegriffe und die passenden Links für `gymnasium` und/oder `fms`. Die Links sind relativ zum Website-Verzeichnis, ohne führenden Schrägstrich. Gemeinsame Materialien erhalten einen Eintrag mit beiden Links. Für PDFs zusätzlich den Dateinamen als `download` angeben.

Suchbegriff und Filter stehen in der URL (`suche/?q=feder&stufe=fms`); solche Links lassen sich direkt teilen. Noch leere Themenbereiche werden nicht als Materialien aufgeführt.

## Hochladen

1. Dateien in deinen lokalen Ordner `Website` kopieren.
2. In PowerShell im Ordner `Website`:
   ```powershell
   git add .
   git commit -m "website struktur erstellt"
   git push
   ```
3. Danach öffnen:
   `https://alecstrassen.github.io/astrassen/`

## Wichtig

Da deine Seite unter `/astrassen/` läuft, wurden relative Links verwendet.
Keine Links mit `/` am Anfang verwenden.
