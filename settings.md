# Clef Quest – Spielparameter

Version 0.1.11. Diese Datei liegt im selben Ordner wie `index.html`. Beim Start liest Clef Quest die Werte aus der Spalte **Wert** und verwendet sie statt der Standardwerte.

So änderst du einen Wert:

1. Nur die Zahl in der Spalte **Wert** ändern. Die Spalte **Standard** zeigt den ursprünglichen Wert; sie wird nicht gelesen. Kommazahlen dürfen mit Komma oder Punkt geschrieben werden (`2,5` oder `2.5`).
2. Datei speichern und die Seite im Browser neu laden.
3. Unter Einstellungen › Daten zeigt Clef Quest, ob die Datei geladen wurde.

Namen in der ersten Spalte nicht ändern. Eine gelöschte Zeile oder ein unlesbarer Wert bedeutet: Es gilt der Standardwert. Die Datei wird nur gelesen, wenn Clef Quest über einen Webserver läuft (zum Beispiel `python3 -m http.server`), nicht beim Doppelklick auf `index.html`.

## Tempo

Alle Tempoangaben sind das Tempo des Rhythmus in Schlägen pro Minute (BPM), auch ohne Beat-Modus. Die Noten laufen um den `rhythmus_faktor` langsamer: Bei 70 BPM und Faktor 2 hat eine Viertelnote der Noten 35 Schläge pro Minute. Der Weg vom rechten Rand bis zum Tor ist `viertel_pro_flug` Viertel lang; bei 70 BPM braucht eine Note also 6,5 × 60 × 2 / 70 ≈ 11,1 Sekunden bis zum Tor. Zwei Viertel liegen immer etwa 5 Notenlinien-Abstände auseinander, egal bei welchem Tempo.

| Parameter | Wert | Standard | Bedeutung |
| --- | --- | --- | --- |
| `tempo1_bpm` | 70 | 70 | Grundtempo: Tempostufe 1 eines Abschnitts (Level mit neuem Ton), Rhythmus-BPM |
| `tempo2_bpm` | 80 | 80 | Tempostufe 2, Rhythmus-BPM |
| `tempo3_bpm` | 90 | 90 | Tempostufe 3, Rhythmus-BPM |
| `schneller_je_abschnitt` | 2,5 | 2,5 | Prozent schneller pro Abschnitt einer Welt (Abschnitt 7 ist dann etwa 16 % schneller) |
| `schneller_je_welt` | 4 | 4 | Prozent schneller pro Welt (Welt 3 ist dann etwa 8 % schneller) |
| `viertel_pro_flug` | 6,5 | 6,5 | Wie viele Viertel auf den Weg vom rechten Rand bis zum Tor passen. Mehr = Noten stehen enger und fliegen länger |
| `viertel_pro_flug_takt` | 7 | 7 | Dasselbe im Beat-Modus |
| `halbe_anteil_tempo1` | 50 | 50 | Anteil halber Noten in Tempostufe 1, in Prozent (der Rest sind Viertel) |
| `halbe_anteil_tempo2` | 35 | 35 | Anteil halber Noten in Tempostufe 2 |
| `halbe_anteil_tempo3` | 22 | 22 | Anteil halber Noten in Tempostufe 3 |

## Training

| Parameter | Wert | Standard | Bedeutung |
| --- | --- | --- | --- |
| `training_langsam_bpm` | 70 | 70 | Freies Training „Langsam“ |
| `training_mittel_bpm` | 90 | 90 | Freies Training „Mittel“ |
| `training_schnell_bpm` | 120 | 120 | Freies Training „Schnell“ |
| `training_extraschnell_bpm` | 143 | 143 | Freies Training „Extra schnell“ |
| `fehlertraining_bpm` | 80 | 80 | Tempo in der Bonus-Quest |
| `fehler_schwelle` | 5 | 5 | Ab so vielen Fehlern erscheint ein Ton in der Fehlerliste. Jedes richtige Benennen in der Bonus-Quest zieht einen Fehler ab. Liegen alle Töne darunter, gibt es keine Bonus-Quest |

„Halbe Geschwindigkeit“ im freien Training halbiert den jeweiligen Wert.

## Beat-Modus

Die Zonen liegen so, dass eine Note ihre Mitte genau auf einem Schlag erreicht. Im Beat-Modus kann jede Note überall benannt werden. Im Beat gibt es mehr Punkte, in einer Zone noch mehr und ein kleines Feuerwerk.

| Parameter | Wert | Standard | Bedeutung |
| --- | --- | --- | --- |
| `zone1_schlag` | 3 | 3 | Mitte von Zone 1: so viele Viertel der Noten nach dem Erscheinen einer Note |
| `zone2_schlag` | 5 | 5 | Mitte von Zone 2: so viele Viertel der Noten nach dem Erscheinen |
| `zonen_breite` | 0,15 | 0,15 | So viele Viertel der Noten vor und nach der Zonenmitte zählt noch als „in der Zone“ |
| `zonen_faktor` | 2 | 2 | Punkte-Faktor für Treffer in einer Zone |
| `beat_faktor` | 1,5 | 1,5 | Punkte-Faktor für Treffer im Beat außerhalb der Zonen (nur wenn schon die Note davor im Beat war) |
| `beat_toleranz` | 0,125 | 0,125 | So viel eines Rhythmus-Schlags vor oder nach dem Schlag zählt noch als „im Beat“ |
| `rhythmus_faktor` | 2 | 2 | So viele Rhythmus-Schläge dauert eine Viertelnote der Noten (1 = Noten so schnell wie der Rhythmus, 2 = halb so schnell). Ändert bei gleichem BPM-Wert die Geschwindigkeit der Noten |
| `rhythmus_swing` | 56 | 56 | Swing des Rhythmus in Prozent: 50 = gerade, 60–67 = deutlich geswingt. Das Muster selbst stellst du unter Einstellungen › Rhythmus ein |
| `einzaehler_schlaege` | 4 | 4 | Schläge des Rhythmus, bevor die erste Note erscheint |

## Level, Punkte und Sterne

| Parameter | Wert | Standard | Bedeutung |
| --- | --- | --- | --- |
| `noten_pro_level` | 30 | 30 | Noten pro Level |
| `noten_pro_sprungtor` | 20 | 20 | Noten pro Sprungtor |
| `leben` | 3 | 3 | Leben pro Level |
| `grundpunkte` | 10 | 10 | Punkte für eine richtig benannte Note |
| `frueh_bonus_max` | 8 | 8 | Höchster Früh-Bonus (ohne Beat-Modus), für eine Note ganz am rechten Rand |
| `gold_faktor` | 2 | 2 | Punkte-Faktor der Goldnote |
| `sterne3_anteil` | 40 | 40 | Für 3 Sterne nötig, in Prozent: ohne Beat-Modus der Anteil am höchstmöglichen Früh-Bonus, im Beat-Modus der Anteil der Noten, die in einer Zone getroffen wurden |
| `sterne_naechste_welt` | 30 | 30 | Sterne in einer Welt, ab denen sich die nächste Welt öffnet |

## Tastenbeschriftung

| Parameter | Wert | Standard | Bedeutung |
|---|---|---|---|
| `beschriftung_ab_level` | 10 | 10 | Wer dieses Level zum ersten Mal öffnet (in einer beliebigen Welt), spielt ab dann ohne Tastenbeschriftung |
| `beschriftung_spiele` | 5 | 5 | Wird die Beschriftung danach in den Einstellungen wieder eingeschaltet, bleibt sie so viele Spiele an und schaltet sich dann wieder aus |

## Fehler und Bonusnoten

Gold-, Herz- und Zeitlupennote lassen sich in der App unter Einstellungen › Bonusnoten einzeln ausschalten.

| Parameter | Wert | Standard | Bedeutung |
| --- | --- | --- | --- |
| `sperre_ms` | 400 | 400 | Eingabesperre nach einem Fehlgriff, in Millisekunden |
| `pause_verpasst_ms` | 1300 | 1300 | So lange hält das Spiel an, wenn eine Note das Tor erreicht, in Millisekunden. Geht dabei ein Leben verloren, folgt danach das Einzählen. Im Training ohne Leben gibt es die Pause nur ohne Beat-Modus |
| `einzaehlen_nach_fehler` | 4 | 4 | Nach einem verlorenen Leben zählt das Spiel so viele Schläge des Rhythmus ein (1, 2, 3, 4 sichtbar und hörbar), dann geht es im Takt weiter. 0 = kein Einzählen |
| `zeitlupe_takte` | 2 | 2 | Dauer der Zeitlupe in Takten des Rhythmus (1 Takt = 4 Rhythmus-Schläge = ein Durchlauf des Drum-Sequenzers) |
| `zeitlupe_tempo` | 75 | 75 | Tempo während der Zeitlupe, in Prozent (75 = um ein Viertel langsamer) |
| `zeitlupe_tempo2` | 50 | 50 | Tempo, wenn während einer laufenden Zeitlupe eine zweite Zeitlupe getroffen wird, in Prozent. Gilt für die nächsten `zeitlupe_takte` Takte |
| `gold_chance` | 5 | 5 | Wahrscheinlichkeit einer Goldnote, in Prozent |
| `gold_chance_schwer` | 12 | 12 | Wahrscheinlichkeit einer Goldnote bei schwierigen Tönen (neuer Ton, Hilfslinien, Versetzungszeichen) |
| `herz_chance` | 7 | 7 | Wahrscheinlichkeit einer Herznote, wenn ein Leben fehlt (sonst ein Drittel davon) |
| `zeitlupe_chance` | 5 | 5 | Wahrscheinlichkeit einer Zeitlupennote |
