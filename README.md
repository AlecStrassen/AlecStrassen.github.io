# Alec Strassen Website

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

Im Terminal im Ordner `Webseite`:
```sh
git add .
git commit -m "Beschreibung der Änderung"
git push
```
Nach ein bis zwei Minuten ist die Änderung auf `https://alecstrassen.github.io/` sichtbar.

## Simulationen

Die Simulationen liegen im separaten Repo `Simulationen` und werden über
`https://alecstrassen.github.io/Simulationen/<Datei>.html?from=gymnasium` bzw. `?from=fms` verlinkt.

## Wichtig

Die Seite verwendet relative Links.
Keine Links mit `/` am Anfang verwenden.
