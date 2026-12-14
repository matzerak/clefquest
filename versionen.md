# Clef Quest – Versionen und Änderungen

Hier steht, was sich von Version zu Version geändert hat, die neueste oben. Jede Version liegt in einem eigenen, durchnummerierten Ordner (`app` ist 0.1.1, `app2` ist 0.1.2 … `app15` ist 0.1.15). Was Clef Quest ist und wie es didaktisch gedacht ist, beschreibt die [README](README.md).

## Versionen

### 0.1.15 (14.12.2026)
- Tablet und Rechner: Die Klaviatur ist wieder wie vor 0.1.14, mit 11 weißen Tasten von a bis d, auch in der Vorschaukarte. Die eine Oktave (c bis h) mit großen Tasten gibt es nur noch auf dem Handy, hochkant und quer.
- Startbildschirm auf dem Handy quer: Alles passt ohne Scrollen auf eine Seite, auch wenn die Safari-Leisten sichtbar sind. Die fünf Knöpfe stehen in einer Reihe, die Zeile mit Name, Version und GitHub-Link ist hier ausgeblendet (auf Tablet, Rechner und Handy hochkant bleibt sie). Der Titel wurde bisher oben abgeschnitten, weil die Ränder neben Kamera und Notch die Knöpfe in zwei Reihen gedrängt hatten.

### 0.1.14 (14.12.2026)
- Klaviatur: überall nur noch eine Oktave (c bis h); die Tasten sind breiter und füllen die Fläche. Auch die Vorschaukarte zeigt diese Oktave.
- Handy quer: Die Notenzeile ist flacher und dafür so lang, wie der Bildschirm Platz hat (Spielfläche bis 2000 × 630 statt 1280 × 720). So nutzt das Spiel die ganze Breite neben der Anzeigespalte, die Noten werden etwas größer. Tablets und Rechner behalten die Spielfläche 1280 × 720.
- Handy hochkant: Noten, Notenschlüssel und Mauer sind kleiner (Burgtor etwa ein Sechstel statt ein Viertel der Breite), die Notenzeile ist dadurch länger. Spielfläche 760 × 840.
- Ergebnis: Die Sterne sind deutlich kleiner und brauchen weniger Platz.

### 0.1.13 (14.12.2026)
- Handy im Hochformat: Das Spiel läuft jetzt auch hochkant, ohne Hinweis zum Drehen. Es hat eine eigene Spielfläche (760 × 980 statt 1280 × 720) mit größeren Noten und einer Klaviatur aus einer Oktave (c bis h) mit großen Tasten; die Vorschaukarte zeigt dieselbe Oktave. Dreht man das Handy mitten im Level, baut das Spiel Notenzeile, Zonen, Noten und Eingabe im neuen Format neu auf und läuft weiter. Tablets bleiben beim Querformat.
- Handy quer: Pause, Leben, Fortschritt, Tempo und Punkte stehen in einer schmalen Spalte links, die Spielfläche bekommt die volle Höhe (bei sichtbaren Safari-Leisten etwa 40 % größer als vorher).
- Vollbild: Auf Handys startet ein Level im Vollbild, wo der Browser das erlaubt (Android, iPad, Rechner); im Pausenmenü gibt es dafür den Knopf „Vollbild“. Auf dem iPhone geht Vollbild nur als Web-App vom Home-Bildschirm; dazu erscheint einmalig ein Tipp. Für den Home-Bildschirm zeigt die App ihren Namen und nutzt die ganze Fläche.
- Level-Ankündigung auf dem Handy: „Los geht’s“ ist ein schwebender Knopf unten rechts statt eines breiten Balkens.
- Kästchen zum Ankreuzen (etwa Beat-Modus) werden auf schmalen Bildschirmen nicht mehr gestaucht.

### 0.1.12 (14.12.2026)
- Levelkarte: Die Auswahl der Notenschlüssel (Violinschlüssel, Bassschlüssel · folgt, Klaviersystem · folgt) steht jetzt ganz unten unter den Leveln statt über den Welten.
- Handy im Querformat und andere niedrige Bildschirme (bis 640 px Höhe): Die ganze Seite scrollt, die Kopfzeile mit Zurück-Knopf und Titel scrollt mit, statt fest oben stehen zu bleiben. Betrifft Levelkarte, Level-Ankündigung, Ergebnis, Training, Einstellungen, Bestenliste und News!. Auf dem Tablet bleibt die Kopfzeile wie bisher stehen.
- Drum-Sequenzer: Auf schmalen Bildschirmen (bis 960 px Breite) ist das Raster kompakter, die Namen der Instrumente werden nicht mehr abgeschnitten.
- Dokumentation: Die `README.md` ist die offizielle Projektbeschreibung mit Lernziel und didaktischem Konzept. Die Versionen und ihre Änderungen stehen in dieser Datei `versionen.md`.

### 0.1.11 (14.12.2026)
- Die Welt „Kreuzfeste“ heißt jetzt **Sonnengipfel**. Das ♯ erhöht, der Gipfel liegt oben; das Nebelmoor mit dem ♭ liegt unten. Spielstände bleiben erhalten (die Level-Kennungen sind unverändert), alte Logbuch-Einträge werden umbenannt; die Trophäe heißt „Sonnengipfel“.
- Ton nach Unterbrechungen: Der Klangkontext wird bei jeder Berührung geweckt. War er unterbrochen (Anruf, App-Wechsel, Sperrbildschirm, Kopfhörerwechsel), geschlossen oder hängt seine Uhr, baut das Spiel ihn beim nächsten Tippen neu auf. Neuer Knopf **Ton neu starten** im Pausenmenü und unter Einstellungen › Klänge.
- Vorschau für soziale Netzwerke: Beschreibung „Clef Quest – bestimme die Zaubernoten.“ und das Logobanner `Clef_Quest_Logobanner.jpeg` (liegt neben `index.html`) als Open-Graph- und Twitter-Bild.

### 0.1.10 (14.12.2026)
- News! hat einen dritten Reiter **Dein Fortschritt** (Abenteuer-Logbuch): Gesamtpunkte als großer „Schatz“ mit Schlüssel-Rang (Holz- bis Zauberschlüssel, Fortschrittsbalken zum nächsten Rang), Kennzahlen (Sterne, geschaffte Level, richtig gelesene Noten, Trefferquote, Spiele, Spieltage mit Tagesserie, längste Serie, Spielzeit), Reise durch die Welten mit Abschnitten und nächstem Ziel, Lernkurve (Trefferquote der letzten 20 Spiele, Punkte der letzten 7 Tage, jeweils mit Tabellenansicht), Notenkarte (jeder gespielte Ton nach Sicherheit gefärbt), knifflige Töne mit Start der Bonus-Quest und 15 Trophäen.
- Neu gespeichert: Gesamtpunkte und Zähler (`tot`), ein Logbuch der letzten 300 Spiele (`log`) und die Spieltage (`days`), alles nur im Browser. Für Spielstände aus älteren Versionen starten die Gesamtpunkte mit der Summe der besten Level-Ergebnisse.
- Training: Die Karte heißt „Bonus-Quest“; ohne verfügbare Töne steht auf dem Knopf „Keine Bonus-Quest verfügbar“.

### 0.1.9 (14.12.2026)
- Einzählen nach einem verlorenen Leben: Das Spiel hält wie bisher kurz an (`pause_verpasst_ms`), zählt dann einen Takt mit großen Zahlen 1–4 und einem Holzblock-Klick ein (die Eins betont) und läuft so weiter, dass der nächste Schlag wie die nächste Eins kommt. Gilt mit und ohne Beat-Modus, nicht im Training ohne Leben. Parameter `einzaehlen_nach_fehler` (0 schaltet es aus).
- Tastenbeschriftung: Beim ersten Öffnen von Level 10 (oder eines Sprungtors dorthin) schaltet sie sich aus. Wird sie in den Einstellungen wieder eingeschaltet, bleibt sie 5 Spiele lang an und schaltet sich dann erneut aus. Ein Hinweis oben erklärt das. Parameter `beschriftung_ab_level` und `beschriftung_spiele`.
- Beat-Modus: Zonen halb so breit (`zonen_breite` 0,15).
- Goldnote zählt 2-fach (`gold_faktor`), Früh-Bonus höchstens 8 Punkte (`frueh_bonus_max`).
- Zeitlupe dauert 2 Takte; eine zweite Zeitlupe während der ersten bremst die nächsten 2 Takte auf 50 % (`zeitlupe_tempo2`). Der Hinweis im Spiel zeigt dann „Doppelte Zeitlupe“.
- Neuer Standard-Groove im Drum-Sequenzer (Vorlage „Quest-Beat“). Wer den alten Standard nie verändert hat, bekommt den neuen automatisch.
- News-Seite und Bilder aktualisiert.

### 0.1.8 (14.12.2026)
- Neuer Knopf **News!** auf der Startseite (zwischen Bestenliste und Einstellungen) mit den Seiten „Neuigkeiten“ (`news.md`) und „Kurz erklärt“ (`kurzerklärt.md`), dargestellt mit Layout und Bildern aus `bilder/`.
- Takt-Modus heißt jetzt Beat-Modus (Einstellungen, Vorschaukarten, Bonus-Übersicht, Bestenliste). Neuer Text auf den Vorschaukarten.
- Der Bereich, der als „im Beat“ zählt, ist halb so groß (`beat_toleranz` 0,125 statt 0,25 eines Rhythmus-Schlags).
- Fehler-Training: Der Knopf heißt „Bonus-Quest starten“; hat kein Ton mindestens 5 Fehler, steht dort „Keine Bonus-Quest“ und er ist gesperrt. Die Bonus-Quest läuft mit 80 BPM.
- Freies Training mit vier Tempos: Langsam 70, Mittel 90, Schnell 120, Extra schnell 143 BPM (neuer Parameter `training_extraschnell_bpm`).
- Nach einem geschafften Level (und einem bestandenen Sprungtor) entfällt die Angabe „30 von 30 Noten getroffen“.
- Zeitlupe bleibt bei 4 Takten des Rhythmus.

### 0.1.7 (14.12.2026)
- Tempo wird überall als Tempo des Rhythmus angegeben (Grundtempo 70, 80, 90 BPM, entspricht den bisherigen 35, 40, 45 BPM der Noten). Im Spiel steht oben rechts das aktuelle Tempo statt der Serie; während der Zeitlupe sinkt es sichtbar. Die Zeitlupe dauert 4 Takte des Rhythmus.
- Takt-Modus: Treffer im Beat außerhalb der Zonen zählen 1,5-fach, wenn schon die Note davor im Beat war (grüner Ring). Zonen zählen weiter doppelt.
- Freies Training: zusätzlich D-Dur/h-Moll, B-Dur/g-Moll, A-Dur/fis-Moll und Es-Dur/c-Moll; die Tempo-Auswahl zeigt die BPM.
- Fehler-Training: Ein Ton erscheint ab 5 Fehlern in der Liste; jedes richtige Benennen im Fehler-Training zieht einen Fehler ab, unter 5 verschwindet er wieder.
- Levelkarte: Der Knopf oben rechts ist entfallen; markiert ist immer das höchste offene Level der Welt.
- Level-Ankündigung: Hinweis „grün markiert“ entfallen, kleinere Vorschau-Klaviatur, „Los geht’s“ ist ohne Scrollen erreichbar; die Notenzeile wird so weit verkleinert, dass Vorzeichen nicht über Nachbarnoten ragen; neuer Text zum Takt-Modus.
- Einstellungen: „Rhythmus hören“ steht unter Klänge, die Karte „Takt-Modus“ steht vor „Bonusnoten“; die Bonus-Übersicht erklärt auch „Im Beat“.

### 0.1.6 (13.12.2026)
- Level-Ankündigung: Die Namen neuer Töne stehen unter den Noten; die Angaben zu Leben und Schlüssel sind entfallen.
- Freies Training: In den Auswahlmenüs für den tiefsten und höchsten Ton steht a″ oben und a unten.
- Einstellungen: Eigene Karte „Takt-Modus“ mit Ein/Aus, „Rhythmus hören“ und dem Drum-Sequenzer. Im Sequenzer liegt die Bassdrum unten, darüber Snare, Clap, Hi-Hat und offene Hi-Hat.
- Neue Karte „Bonusnoten“: Übersicht über Goldnote, Herznote, Zeitlupe, Früh-Bonus und Zonen-Treffer mit ihrer Wirkung; die drei Bonusnoten lassen sich einzeln ausschalten.
- Zeitlupe: Die Noten werden um ein Viertel langsamer (75 % Tempo) für 4 Takte zu je 4 Vierteln; im Spiel zeigt ein Hinweis „Zeitlupe“, solange sie wirkt. Einstellbar über `zeitlupe_takte` und `zeitlupe_tempo`.

### 0.1.5 (13.12.2026)
- Der Notenschlüssel zeigt jetzt die Sterne der ganzen Welt: Er füllt sich von unten nach oben im Verhältnis der gesammelten zu den möglichen Sternen (90 pro Welt). Die Level-Ankündigung zeigt den Stand auch als Zahl.
- Klaviatur mit Zusatztasten: a und h links, c und d rechts (11 weiße Tasten). Die Oktave zählt weiterhin nicht; bei einer verpassten Note leuchten alle passenden Tasten.
- Takt-Modus: Treffer in einer Zone klingen jetzt mit einem hellen „Bling“ statt Funkenknistern.
- Neues Grundtempo: 35, 40 und 45 BPM für die Tempostufen 1 bis 3.
- `settings.md` hat eine Spalte „Standard“ mit dem ursprünglichen Wert; neuer Parameter `rhythmus_swing`.
- Drumsequenzer unter Einstellungen › Rhythmus: 5 Stimmen (Bassdrum, Snare, Hi-Hat, offene Hi-Hat, Clap) und 16 Schritte pro Takt, zum Vorhören, mit Standard-Groove und „Alles löschen“. Der Loop wird im Browser gespeichert und läuft im Takt-Modus im Hintergrund.

### 0.1.4 (13.12.2026)
- Spielparameter in `settings.md`: Grundtempo und alle weiteren Werte lassen sich ohne Programmieren ändern. Unter Einstellungen › Daten steht, ob die Datei geladen wurde.
- Tempo wird jetzt in BPM (Viertel pro Minute) festgelegt; die Ankündigung zeigt das Tempo des Levels in BPM. Im Takt-Modus gilt dasselbe BPM-Tempo wie ohne Takt, die Flugstrecke ist dort 7 statt 6,5 Viertel lang.
- Takt-Modus: Der Hintergrund-Rhythmus läuft doppelt so schnell wie die Noten (einstellbar). Jede Note kann jetzt überall benannt werden; Treffer in Zone 1 oder 2 geben doppelte Punkte und ein kleines Feuerwerk. Für 3 Sterne zählt der Anteil der Zonen-Treffer.
- Nach dem freien Training und dem Fehler-Training heißt der Knopf „Zurück zum Menü“ und führt zur Startseite.

### 0.1.3 (13.12.2026)
- Takt-Modus als Option (Einstellungen oder direkt in der Level-Ankündigung): Ein lockerer Rhythmus läuft mit, die Noten kommen auf dem Schlag. Auf der Notenzeile gibt es zwei Zonen. In Zone 1 gibt es volle Punkte, Zone 2 ist die zweite Chance mit halben Punkten. Wer genau auf dem Schlag tippt, bekommt den Takt-Bonus. Wer außerhalb einer Zone tippt, bekommt einen Hinweis, aber keinen Fehler. Eine Note, die auch Zone 2 verpasst, wird blass und trifft das Tor. Der Rhythmus folgt auch der Zeitlupe. Punkte und Bestenliste werden getrennt geführt (vier Listen).
- Das Burgtor nimmt Schaden: Jedes verlorene Leben hinterlässt Risse und fehlende Steine, beim letzten Leben bricht das Tor auf. Die Herznote repariert eine Stufe. Jeder Einschlag lässt das Tor beben.
- Der Notenschlüssel füllt sich während des Levels von unten nach oben mit Farbe und zeigt so den Fortschritt.
- Der rechte Torpfeiler ist etwas breiter, damit der Schaden gut zu sehen ist.

### 0.1.2 (13.12.2026)
- Festes Spielfeld: Notenzeile und Eingabe bilden eine Bühne mit festem Seitenverhältnis (1280 × 720, davon 450 Notenzeile und 270 Eingabe), die gleichmäßig auf den Bildschirm skaliert und mittig gesetzt wird. Auf Tablet, Handy und Laptop sind dadurch Flugweg, Notengröße im Verhältnis zur Zeile, Abstände und Tastenaufteilung gleich; nur die Gesamtgröße ändert sich. Die Tastatur kann die Notenzeile nicht mehr überdecken.
- Hochformat: Das Spiel hält an und bittet, das Gerät quer zu halten. „Trotzdem im Hochformat spielen“ ist möglich.
- Bildschirmhöhe folgt der sichtbaren Fläche in Safari (auch wenn sich Adress- und Tableiste ein- oder ausblenden).
- Startseite unten links: Autor, Version, Build-Datum und GitHub-Link.
- Wischgeste rechnet mit der tatsächlichen Buttongröße auf dem Bildschirm.

### 0.1.1 (13.12.2026)
- Erste spielbare Fassung der Ausbaustufe 1 (Ordner `app`).

## Technische Hinweise

Diese Hinweise standen bis Version 0.1.11 in der README.

### Starten

Zum Ausprobieren auf dem Mac reicht ein Doppelklick auf `index.html`. Für iPad oder Handy im selben WLAN startest du auf dem Mac im Ordner `Notenlesespiel` einen kleinen Webserver:

```
cd "/Users/matthiaskrebs/Library/Mobile Documents/com~apple~CloudDocs/#claude-workspace/Notenlesespiel" && python3 -m http.server 8000
```

Auf dem iPad dann in Safari `http://<IP des Macs>:8000/app15/` öffnen. Ältere Versionen liegen daneben, durchnummeriert nach Build (`/app/` ist 0.1.1, `/app2/` ist 0.1.2 usw.), so lassen sich Versionen vergleichen. Die Offline-Funktion (Service Worker) greift nur über `https://` oder `http://localhost`. Ihr Zwischenspeicher trägt neben der Version eine Kennung des Inhalts. Ändern sich Dateien innerhalb derselben Version, lädt die App sie beim nächsten Öffnen neu.

### Spielparameter

Tempo, Punkte, Zonen, Leben und weitere Werte stehen in `settings.md` in diesem Ordner. Dort ändern, speichern, Seite neu laden. Die Datei wird nur gelesen, wenn die App über einen Webserver läuft. Ohne Datei gelten die Standardwerte, die auch im Skript stehen (Konstante `PDEF`).

### News-Seite

Der Knopf **News!** auf der Startseite zeigt zwei Markdown-Dateien aus diesem Ordner: `news.md` (Neuigkeiten) und `kurzerklärt.md` (Spielerklärung). Beide lassen sich mit jedem Texteditor ändern; Bilder liegen im Unterordner `bilder/` und werden mit `![Bildunterschrift](bilder/datei.jpg)` eingebunden. Ein Bild allein in einem Absatz erscheint mit Bildunterschrift. Unterstützt werden Überschriften, Absätze, Listen (auch nummeriert und verschachtelt), **fett**, *kursiv*, Links, Zitate, Tabellen, Trennlinien und Code. Über einen Webserver liest die App die Dateien bei jedem Öffnen frisch; direkt per Doppelklick geöffnet zeigt sie den Stand des Builds. Ändert sich `news.md`, bekommt der Knopf einen leuchtenden Punkt, bis die Neuigkeiten gelesen sind.

### Schriften und Lizenzen

Die Lizenz für den Code von Clef Quest ist noch nicht festgelegt (offener Punkt im Design-Dokument). Die Notensatz-Glyphen (Schlüssel, Notenköpfe, Vorzeichen) stammen aus der Schrift Bravura von Steinberg Media Technologies und stehen unter der SIL Open Font License 1.1, siehe `BRAVURA-OFL.txt`. Titel und Bedienschrift (Grenze, Nunito) werden von Google Fonts geladen; ohne Internet greifen Systemschriften.
