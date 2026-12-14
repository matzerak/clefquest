# Clef Quest – Notenlesen mit Zaubernoten

Clef Quest ist ein Browserspiel, mit dem Schüler*innen Noten im Violinschlüssel sicher und schnell lesen lernen. Zaubernoten fliegen über eine Notenzeile auf ein Burgtor zu. Wer sie rechtzeitig benennt, hält das Tor geschlossen.

![Clef Quest](Clef_Quest_Screenshot.jpeg)

Stand: Version 0.1.15, Ausbaustufe 1 (Gastmodus ohne Anmeldung), 14.12.2026 · alle Versionen und Änderungen: [versionen.md](versionen.md)

Clef Quest ist kostenlos und ein Open-Source-Projekt von Matthias Krebs. Der Quelltext findet sich auf [GitHub](https://github.com/matzerak/clefquest).

---

## Lernziel

**Leitziel:** Noten im Violinschlüssel ohne Abzählen lesen – Notenbild sehen, Ton sofort benennen.

Die Teilziele bauen aufeinander auf:

1. Die Ankertöne **c′, g′ und c″** räumlich verankern.
2. Nachbartöne von den Ankern aus erschließen und dabei in Sekunden und Terzen denken.
3. Den Tonraum bis zu den Hilfslinien erweitern, von **a bis a″**.
4. Die **Vorzeichnung** verstehen: Sie gilt für alle Töne gleichen Namens in jeder Oktave.
5. **Versetzungs- und Auflösungszeichen** lesen, die nur für eine Note gelten (Leitton in Moll).
6. Das deutsche **Tonnamensystem** sicher anwenden, auch h/b, es, as und eis.
7. Jede Note der passenden **Klaviertaste** zuordnen.
8. Im **Puls** lesen: Noten auf dem Schlag benennen (Beat-Modus).
9. Das **Lesetempo** steigern, bis das Lesen automatisch läuft.
10. Eigene **Fehler erkennen** und gezielt üben.

---

## Didaktisches Konzept

Clef Quest setzt auf häufiges, kurzes Abrufen mit sofortiger Rückmeldung. Jedes Level (30 Noten, etwa 1–2 Minuten) ist ein kleiner Lernkreis:

1. **Eine Geschichte statt einer Übung** – Noten sind Zauber, der Schlüssel ist das Burgtor, Tonarten sind Welten wie das Stille Tal oder das Nebelmoor. Schüler:innen können selbst entscheiden, Können wird sichtbar gemacht, Fehlgriffe können leicht korrigiert werden.
2. **Rhythmisierung** – Tonnamen können auch synchron zu einem selbstkomponierten Beat eingegeben werden. 
3. **Vorschaukarte** – alle Töne des Levels als ganze Noten, neue Töne grün und benannt, die nötigen Tasten markiert.
4. **Benennen** – jede Note auf der Klaviatur oder mit Tonnamen, unter mildem Zeitdruck.
5. **Sofort-Rückmeldung** – Klavierton bei jedem Treffer; eine verpasste Note wird benannt und ihre Taste leuchtet.
6. **Auswertung** – Sterne, Punkte und die Liste der Verwechslungen („h′ hast du 2× als d″ getippt“).
7. **Gezielt üben** – die Bonus-Quest baut ein Level aus den eigenen Fehlern; dann geht es mit dem nächsten Level weiter.

### Prinzipien

| Prinzip | Umsetzung in der App |
|---|---|
| Kleine Schritte | erst Ankertöne, dann Nachbarn; höchstens ein neuer Ton pro Level; Tempo steigt erst, wenn die Töne bekannt sind |
| Vorstrukturieren | Vorschaukarte vor jedem Level |
| Abrufen statt Wiedererkennen | jede Note selbst benennen, unter Zeitdruck, der mit den Leveln steigt |
| Mehrere Sinne zugleich | Notenbild, Klang und Taste oder Tonname bei jedem Treffer |
| Fehlerfreundlich | ein Fehlgriff kostet kein Leben; nach einem verlorenen Leben zählt das Spiel ruhig wieder ein (1, 2, 3, 4) |
| Hilfen zurücknehmen | ab Level 10 keine Tastenbeschriftung; wer sie einschaltet, hat sie 5 Spiele lang |
| Verteilt wiederholen | Wiederholungslevel, Sprungtore, tägliches Spielen |
| Eigene Schwächen üben | Bonus-Quest aus Tönen mit mindestens 5 Fehlern; richtige Antworten bauen Fehler ab |
| Fortschritt sichtbar machen | „Dein Fortschritt“: Gesamtpunkte, Rang, Lernkurve, Notenkarte, Trophäen |

### Motivation

Die App spricht die drei Grundbedürfnisse der Selbstbestimmungstheorie an (Deci und Ryan):

- **Kompetenz:** Sterne, Schlüssel-Ränge vom Holz- bis zum Zauberschlüssel, Trophäen und eine Lernkurve zeigen, dass Üben wirkt.
- **Autonomie:** Eingabeart, Beat-Modus, Bonusnoten, eigener Drumloop, im Training Tonart und Tempo selbst wählen.
- **Eingebundenheit:** Plenumsspiel, Paararbeit, gemeinsame Klassenziele; Klassen-Ranglisten folgen in Ausbaustufe 2.

Die Geschichte trägt das Üben: Noten sind Zauber, der Notenschlüssel ist das Burgtor, Tonarten sind Welten.

---

## Progression

Jede Welt hat sieben Abschnitte mit zusammen 30 Leveln, jeweils in drei Tempostufen.

| Abschnitt | Neue Töne |
|---|---|
| Ankertöne | c′, g′, c″ |
| Erste Nachbarn | a′, d′ |
| Mehr Nachbarn | h′, f′ |
| Lücken schließen | d″, e′ |
| Hoch hinaus | e″, f″, g″ |
| Hilfslinien | h, a″, a |
| Moll | Leitton der parallelen Molltonart |

| Welt | Tonarten | Neu in dieser Welt |
|---|---|---|
| Stilles Tal | C-Dur / a-Moll | Leitton gis |
| Sonnengipfel | G-Dur / e-Moll | Vorzeichnung fis, Leitton dis, Auflösungszeichen |
| Nebelmoor | F-Dur / d-Moll | Vorzeichnung b, Leitton cis, Auflösungszeichen |

Die nächste Welt öffnet sich bei 30 Sternen. Ein **Sprungtor** (20 Noten, höchstens ein Leben verlieren) lässt Fortgeschrittene Abschnitte überspringen.

---

## Aufgabentypen

- **Level mit neuem Ton** und **Wiederholungslevel** in drei Tempostufen
- **Sprungtor** als kurze Einstufung
- **Moll-Level** mit Leitton und **Level mit Auflösungszeichen**
- **Beat-Modus** (zuschaltbar): Rhythmus läuft mit; exakt im Beat 1,5-fache, in einer der zwei Zonen doppelte Punkte
- **Freies Training:** Tonumfang a–a″, sieben Tonarten bis drei Vorzeichen, vier Tempos, halbe Geschwindigkeit, ohne Leben
- **Bonus-Quest:** Level aus den eigenen häufigsten Fehlern
- **Bonusnoten:** Goldnote (× 2), Herznote (Leben zurück), Zeitlupe (2 Takte langsamer)

---

## Einsatz im Unterricht

Die Erprobung der Webapp läuft gerade. Die ersten Beobachtungen interpretiere ich so, dass Clef Quest in kurzen, regelmäßigen Übungsphasen von 5 bis 15 Minuten sinnvoll zu sein scheint.

- **Stundeneinstieg:** zwei Level, Ziel „ein Stern mehr als letztes Mal“
- **Neue Töne einführen:** Vorschaukarte am Smartboard/Beamer besprechen, Ton am Instrument zeigen, dann spielen
- **Stück vorbereiten:** freies Training in Tonart und Tonumfang des Stücks
- **Üben zu Hause:** 10 Minuten an vier Tagen; Abenteuertage und Lernkurve zeigen den Fleiß
- **Plenumsspiel:** ein:e Schüler:in tippt am Smartboard, die Klasse ruft die Tonnamen
- **Rhythmus-Werkstatt:** eigenen Beat im Drum-Sequenzer bauen und damit im Beat-Modus spielen

Differenzieren: Sprungtore für Schnelle; Tonnamen-Modus, große Notenansicht und halbe Geschwindigkeit für Schüler:innen, die mehr Zeit brauchen.

---

## Für Lehrkräfte: anpassen

Im Hauptverzeichnis befinden sich md-Dateien, die leicht angepasst werden können:

- `settings.md` – Tempo, Punkte, Leben, Zonen, Zeitlupe, Tastenbeschriftung und weitere Werte, ohne Programmieren änderbar
- `news.md` – Neuigkeiten für die Spielenden (Seite „News!“)
- `kurzerklärt.md` – Spielerklärung für die Spielenden; Bilder liegen in `bilder/`

**Starten auf dem iPad:** Auf dem Mac im Ordner `Notenlesespiel` einen Webserver starten

```
python3 -m http.server 8000
```

und in Safari `http://<IP des Macs>:8000/app15/` öffnen.

---

## Datenschutz

In Ausbaustufe 1 gibt es keine Anmeldung und keinen Server. Fortschritt, Fehlerstatistik und Logbuch bleiben im Browser des Geräts und lassen sich unter Einstellungen löschen. Auf geteilten Schul-iPads gehört der Fortschritt deshalb zum Gerät, nicht zum Kind.

---

## Grenzen und Ausblick

- Umgesetzt ist nur der Violinschlüssel. Gelesen wird die Tonhöhe; Notenwerte bestimmen nur den Abstand der Noten.
- Im Klaviatur-Modus zählt die Oktave nicht. Es gibt nur deutsche Tonnamen.
- **Ausbaustufe 2:** Klassen mit Spitznamen und Bild-Passwort, Klassen-Ranglisten, Wochen-Challenge, Auswertung je Kind für die Lehrkraft, Bassschlüssel.
- **Ausbaustufe 3 und danach:** Klaviersystem, weitere Welten, Eingabe über ein MIDI-Keyboard.

---

## Wenn der Ton aussetzt

1. **Pause und Weiterspielen** antippen. Das hilft, wenn Safari den Ton nur kurz angehalten hat.
2. **Seite neu laden.** Sterne und Fortschritt bleiben erhalten, nur das laufende Level beginnt neu.
3. **Hilft das nicht:** den Safari-Tab schließen, andere Apps mit Ton beenden und die App neu öffnen.

## Lizenzen

Die Lizenz für den Code ist noch nicht festgelegt; geplant ist eine freie Open-Source-Lizenz. Die Notensatz-Glyphen stammen aus der Schrift Bravura (Steinberg Media Technologies, SIL Open Font License 1.1).
