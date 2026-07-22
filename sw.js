# Rapha's Way – GitHub Pages / PWA

Dieses Paket ist direkt für GitHub Pages vorbereitet.

## Enthaltene Dateien

- `index.html` – vollständige App
- `manifest.webmanifest` – Installationsdaten der PWA
- `sw.js` – Offline-Cache und Service Worker
- `icons/` – App-Icons für Android, iPhone und Browser
- `.nojekyll` – verhindert eine unnötige Jekyll-Verarbeitung

## Auf GitHub Pages veröffentlichen

1. Öffne dein Repository `raphas-way`.
2. Lösche oder ersetze dort die bisherigen App-Dateien.
3. Lade **den Inhalt dieses Ordners** ins Hauptverzeichnis des Repositorys hoch.
4. Öffne `Settings → Pages`.
5. Wähle unter `Build and deployment`:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/ (root)`
6. Speichern und die angezeigte Pages-URL öffnen.

Bei einem Repository namens `raphas-way` lautet die Adresse typischerweise:

`https://DEIN-BENUTZERNAME.github.io/raphas-way/`

## Installation

### Android / Pixel
Die Pages-URL in Chrome öffnen → Browsermenü → `App installieren` oder `Zum Startbildschirm hinzufügen`.

### iPhone
Die Pages-URL in Safari öffnen → Teilen → `Zum Home-Bildschirm`.

## KI-Worker

Die Google-Gemini-Worker-URL wird weiterhin innerhalb der App unter `Mehr → KI-Coach` eingetragen. Sie gehört nicht in diese ZIP-Datei.

## Update-Hinweis

Nach einem Upload kann der Service Worker noch kurz die alte Fassung anzeigen. App vollständig schliessen und erneut öffnen. Bei Bedarf Browserdaten der Seite löschen oder den Cache-Namen in `sw.js` erhöhen.
