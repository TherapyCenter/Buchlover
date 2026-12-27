Buchlover 1.3 – neue Designs, Farben und Symbole, dazu viele Fehlerbehebungen.

## Neu in 1.3

- **Neue Oberfläche** mit Navigation links. Wer das bisherige Aussehen mag, wählt das Design „Klassisch“.
- **Darstellung** über die Farbpalette oben rechts oder unter Werkzeug: 6 Designs (Modern, Hell, Klassisch, Kompakt, Weich, Hoher Kontrast), 10 Farben, hell/dunkel/automatisch und 7 Symbolsätze. Das Handbuch folgt der Auswahl.

### Behobene Fehler

- Ungespeicherte Eingaben gingen verloren, wenn im selben Buch ein Eintrag (Rezension, Verleih, Zitat …) hinzugefügt oder gelöscht, ein Mitwirkender entfernt oder Verkauf/Wunschliste gespeichert wurde. Auch offene Rezensionen und Verleihdaten werden jetzt beim Wechseln und Schließen gesichert.
- Nach einem fehlgeschlagenen Schreibvorgang konnte die Datenbank bis zum Neustart blockieren.
- Die Lesehistorie blieb leer, wenn eine Rezension eine Bewertung über 5 hatte.
- Der Export einer leeren Ansicht oder leeren Wunschliste enthielt alle Bücher.
- Die Suche nach Begriffen mit `%` oder `_` fand nichts.
- Bei absteigender Sortierung standen Bücher ohne Wert ganz oben.
- „Ersetzen“ beim Hochladen eines Backup-ZIP löschte den Bestand ohne Rückfrage.
- Die Eingabetaste in Dialogen wirkte teils wie „Abbrechen“.
- Beim Zusammenführen von Mitwirkenden gingen Biographie und Bild verloren, auch wenn das Ziel keine hatte.
- Fehlerhafte ISBN ließen Import und Dublettenprüfung abbrechen; TXT-eBooks in UTF-16 waren unlesbar; nach Fehlern blieb „Import läuft …“ stehen.

## Neu in 1.2

- **Version** wird oben links neben „Buchlover“ angezeigt.
- **Update-Hinweis:** Beim Start fragt Buchlover bei GitHub die neueste Versionsnummer ab (abschaltbar unter Werkzeug → Programmversion & Updates). Gibt es eine neuere Version, erscheint der Knopf **⬆ Update**.
- **Windows:** Ein-Klick-Update – Installer laden, Prüfsumme prüfen, still installieren, Buchlover neu starten. Linux/macOS: passender Download; Docker: Hinweis auf `docker compose pull`.

## Neu in 1.1

- Mehrsprachige Oberfläche (Deutsch, Englisch, Spanisch, Französisch, Russisch, Chinesisch), eBook-Pfad je Buch mit eingebautem Leser (EPUB, PDF, TXT/HTML, CBZ), „eBook finden“ und Abgleich ganzer eBook-Bibliotheken.

## Download

| System | Datei |
|---|---|
| Windows 10/11 (64 Bit) | `Buchlover-Setup-1.3.0.exe` |
| Linux (x86_64) | `buchlover-1.3.0-linux-x86_64.tar.gz` |
| Linux (ARM64, z.B. Raspberry Pi 4/5) | `buchlover-1.3.0-linux-aarch64.tar.gz` |
| macOS Apple Silicon (M1–M4) | `Buchlover-1.3.0-macos-arm64.dmg` |
| macOS Intel | `Buchlover-1.3.0-macos-x86_64.dmg` |
| Docker (amd64/arm64) | `docker pull ghcr.io/therapycenter/buchlover:1.3.0` |

Alle Pakete bringen ihr eigenes Python mit – es muss nichts weiter installiert werden. Installation, Bedienung und Datenübernahme beschreibt das [Handbuch](https://github.com/TherapyCenter/Buchlover/blob/main/HANDBUCH.md) bzw. das [Manual (English)](https://github.com/TherapyCenter/Buchlover/blob/main/MANUAL.md) (in Buchlover auch über **?** bzw. **F1**).

**Hinweis:** Die Pakete sind nicht von Microsoft/Apple signiert. Windows (SmartScreen) und macOS (Gatekeeper) warnen deshalb beim ersten Start – das Handbuch erklärt, wie Sie trotzdem öffnen.

Lizenz: GPL-2.0-or-later.
