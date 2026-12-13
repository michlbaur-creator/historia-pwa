# Historia – Übergabe für den nächsten Chat

Stand: 19. Oktober 2026. Die App ist laut Michael im Prinzip fertig. Künftige Arbeiten sind gezielte Änderungen, kein neuer Gesamtentwurf. Ältere datierte Abschnitte unten dokumentieren frühere Entwicklungsstände.

## Längere Leseabschnitte – 19. Oktober 2026

- Auf Michas Wunsch zusammenhängende Abschnitte von bis zu 200 statt 115 Zeichen; Satzgrenzen bevorzugt ab 130 Zeichen. Die proportionalen Zeitanteile werden mit der Abschnittslänge größer, sodass die Texte länger stehen bleiben. Alle Wörter bleiben unverändert und vollständig enthalten.
- Etwas kleinere Schrift: 20–32 statt 22–38 px. Textbreite auf 44ch begrenzt, dadurch in großer Ansicht überwiegend drei bis vier Zeilen; auf schmalen Handys entsprechend mehr. Kurze Schlussabschnitte können weniger Zeilen haben.
- Die zuvor verdoppelte Fensterhöhe bleibt in absoluten Größen erhalten; sie schrumpft durch die kleinere Schrift nicht mit. Leise-Modus weiter ausschließlich mit Normaltempo.
- TypeScript, 25 Tests und Produktionsbuild erfolgreich; Darstellung in iPhone-Ansicht, Querformat und großer Ansicht geprüft.
- Cache `historia-v52`. Micha hat am 19. Oktober 2026 die grundsätzliche Browser-Freigabe für diese und künftige Arbeiten erteilt. Browserprüfungen benötigen keine neue Einzelbestätigung; sonstiger Desktopzugriff ist davon getrennt.

## Korrektur des Leise-Modus – 19. Oktober 2026

- Auf Michas Rückmeldung Tempo 0,8 vollständig entfernt. Audio und Video laufen immer mit Normaltempo 1; ein eventuell früher gespeicherter `historia-slow`-Wert wird ignoriert.
- Das Untertitelfenster besitzt die doppelte Mindesthöhe: 11em statt 5,5em. Schriftgröße, vollständiger Sprechertext, Stummschaltung und übrige Bedienung bleiben erhalten.
- Cache `historia-v51`. Browserprüfung für diese Korrektur von Micha ausdrücklich genehmigt. Der nachfolgende Abschnitt dokumentiert die Erstfassung mit der inzwischen entfernten Tempo-Option.

## Leise-Modus und ausgeglichene Szenenquizze – 19. Oktober 2026

- Aktueller Umfang: Episode 1 und 2 je 16 Szenen, Episode 3 20 Szenen. Alle Sprecheraufnahmen und freigegebenen Sprechertexte bleiben unverändert.
- Sichtbarer Schalter „🔇 Leise“ im gemeinsamen Player. `historia-quiet` und `historia-slow` speichern die Auswahl lokal mit abgesichertem Zugriff; bei gesperrtem Speicher funktioniert die Bedienung trotzdem. Keine neuen Konten oder externen Dienste.
- Das dauerhafte Audioelement bleibt ohne React-Key erhalten. Leise setzt ausschließlich `muted`; der Moduswechsel pausiert, ersetzt oder startet die Aufnahme nicht neu. „Weiter“ spielt weiterhin innerhalb der Nutzeraktion die nächste Szene ab. Entdecken, Quizoberfläche und Challenges bleiben unverändert.
- Große, kontrastreiche Leseuntertitel unter der Bildfläche erscheinen im Leise-Modus auch während der Kartenphase, Pause und nach dem Zurückspulen. `app/player-timing.ts` teilt den bestehenden Text verlustfrei in kurze Abschnitte von maximal 115 Zeichen. **Zeitliche Grenze:** Es gibt keine abschnittsgenauen Zeitmarken (die bisherigen E1-VTT enthalten nur einen Volltextblock). Die Abschnitte werden nach Wortmenge und Satzpausen über die echte Audiodauer verteilt; sie folgen der Audiozeit, sind aber keine wortgenau abgeglichenen Transkriptionsuntertitel.
- „Langsamer · 0,8×“ ist im Leise-Modus verfügbar. Audio und Video verwenden dieselbe Wiedergaberate; Bilder/Karten und Leseabschnitte folgen weiterhin der Audiozeit. Normaler Modus läuft mit Tempo 1. Videos werden bei Drift und Rücksprung an die Audiozeit angeglichen, unter Berücksichtigung der sechssekündigen Karte, späterer Videoanfänge und vorhandener Loop-/Standbildregeln. „↶ 10 Sek.“ spult innerhalb der Szene zurück; der Pausezustand bleibt erhalten.
- In den Daten sind ausschließlich Antwortreihenfolge und `correctIndex` geändert: Episode 1 **11/11/10**, Episode 2 **11/11/10**, Episode 3 **14/13/13** richtige Antworten auf A/B/C. Alle 104 Fragen, Antworttexte, Erklärungen und richtigen Antwortinhalte sind wortgleich erhalten. Kein neues Laufzeit-Mischen der Szenenquizze. `scripts/balance-scene-answers.mjs` ist eine reproduzierbare redaktionelle Migration, kein Playerbestandteil.
- Prüfung: TypeScript, Produktionsbuild und 25 Tests bestanden. Hashvergleich gegen den Ausgangsstand schützt alle Quiztexte, Lösungen und Sprechertexte; kompletter Szenendatenvergleich bestätigte ausschließlich die erlaubten Quizänderungen. Browserprüfung in Chrome mit iPhone-13-Profil (390×844, Touch), Querformat 844×390 und großer Ansicht 1920×1080: stummes laufendes Audio, Speicherung/Neuladen/Episodenwechsel, identischer Audio-DOM-Knoten bei Weiter, Video-/Audiosynchronität bei 0,8, Pause, 10 Sekunden zurück, Video-Endstandbild und Wiederaufnahme nach Rücksprung, sichtbare Untertitel, keine horizontale Überbreite, kein JavaScript-Fehler. Gesperrter Speicher geprüft. **Kein Test auf einem echten iPhone oder mit iOS Safari**; Micha hat ausdrücklich die Browserprüfung genehmigt.
- Browserprüfung: `scripts/quiet-mode.browser.cjs`, benötigt Playwright und installierten Chrome; `PLAYWRIGHT_PACKAGE` kann auf die lokale Runtime zeigen, `HISTORIA_PREVIEW` auf die Vorschau. Ein einfacher Python-HTTP-Server ohne Range-Antworten eignet sich nicht für Seek-Tests; dafür den Vinext-Server verwenden. Vor neuen Computer-Use-Prüfungen gemäß Michas Regel erneut ausdrücklich fragen.
- Cache `historia-v50`. Veröffentlichung nach abgeschlossener Sicht- und Funktionsprüfung; Status im gemeinsamen Projektgedächtnis festhalten.

## Zuerst lesen und prüfen

- Gemeinsames Projektgedächtnis: `/Users/michaelbaur/Documents/GitHub/mibaso-wissen/apps/historia.md`. Dessen ältere datierte Abschnitte sind Entwicklungsgeschichte; neuere Aussagen und dieses Protokoll ersetzen widersprüchliche Altstände.
- Eigenständiges Historia-Repository im aktuellen Arbeitsverzeichnis: `/Users/michaelbaur/.codex/worktrees/eed6/Zeitreise-PWA/App/Historia`.
- Origin: `https://github.com/michlbaur-creator/historia-pwa.git`, Branch `main`.
- Nicht mit dem übergeordneten Repository `zeitreise-pwa` verwechseln! Dessen unversionierte Historia- und Austauschdateien nicht pauschal hinzufügen, entfernen oder committen.
- Vor jeder Arbeit tatsächlichen Pfad, Git-Status und Remote prüfen. Der im alten Steckbrief genannte Documents-Pfad ist nicht der hier zuletzt verwendete Checkout.

## Abgeschlossener Stand

- Drei vollständige Episoden mit jeweils 16 Szenen, Karten, Bildern, vorhandenen Videos, Sprecheraufnahmen, Entdecken und Szenenquizzen.
- Eigene Abschluss-Challenge je Episode mit neun anspruchsvolleren Fragen; anschließend Übergang zur nächsten Episode.
- `/hyper-challenge/`: 18 gemischte Fragen, sechs je Episode; Konfetti, optional einschaltbare und probehörbare Fanfare sowie druckbare A4-Urkunde mit optionalem Namen und tatsächlichem Ergebnis.
- Letzter geprüfter Commit: `63655ab` – „Historia Hyper-Challenge mit Fanfare und druckbarer Urkunde“. Michael hat selbst gepusht. Anschließender Push-Trockenlauf meldete „Everything up-to-date“. Das bestätigt den Git-Abgleich, nicht eine erneute Live-Deployment-Prüfung.
- Historia-Checkout bei Übergabe sauber; dieses neue Protokoll ist die einzige neu hinzugefügte Datei.
- Hauptadresse: `https://historia.mibaso.de`, Veröffentlichung über GitHub Pages. Letzte lokale Vorschau: `http://127.0.0.1:3001/hyper-challenge` (Serververfügbarkeit neu prüfen).

## Unbedingt erhalten

- Heller warmer Sand-/Braungrund, filigrane bläuliche Schrift, kein schweres Bold-Redesign. Header ohne eigenen Rahmen; kompakte Knöpfe „Große Zeitreise“ und „Anfang“.
- Farbige Zeitstrahlkreise; orangefarbener Startknopf. Fortschrittsbalken innerhalb der kompakten Navigation unter dem Bild.
- Natürlich wirkende, geografisch korrekte und unverzerrte Karten. Klar getrennte Länder; in Episode 2/3 genau zwei markante nummerierte Punkte passend zu Entdecken 1/2. Keine unlesbar kleinen Zusätze, keine Konturen um Ortsnamen, Jahreszahlen nicht pauschal in Großbuchstaben. Linien/Pfeile sparsam und zurückhaltend wie Episode 1, keine bedeutungslosen gestrichelten Verbindungen.
- Höherer handyfreundlicher Bildausschnitt; vorhandene Bildunterschriften und genehmigte Texte erhalten.
- Beim Öffnen ist „Entdecken“ aktiv. Danach gewählten Reiter beim Szenenwechsel erhalten.
- In allen Episoden startet „Weiter“ bzw. Wischen nach links die nächste Szene samt Sprecher automatisch. Rückwärts und Zeitstrahlwahl bleiben manuell. Kein selbsttätiger Wechsel zur nächsten Szene am Szenenende.
- Dauerhaftes Audioelement im Player erhalten: kein szenenabhängiger React-Key. Wiedergabe innerhalb der Nutzeraktion starten; Pause-Zustand erst bei echtem Start. Ältere Play-Fehler dürfen neueren Start nicht zurücksetzen.
- Kartenflug-/Überblendung erhalten; reduzierte Bewegung respektieren. Videos stumm, mit Sprecher synchron, während Kartenphase pausiert. Bestehende szenenspezifische Loop-/Standbildregeln nicht pauschal ändern.
- E2/E3-Sprechertexte sind freigegeben, umgangssprachlich und mit „du“ formuliert; sensible Geschichte respektvoll. Keine eigenmächtige Umschreibung oder neue Sprecheraufnahme.
- Meldung über abfallenden Sprecherton wurde von Michael zurückgenommen: Aufnahmeproblem einzelner letzter Szenen, kein bestätigter Playerfehler. Keine Lautstärke-„Reparatur“ nötig.

## Technische Orientierung

- Vinext/React, statischer Pages-Export; `app/HistoriaPlayer.tsx` ist der gemeinsame Player.
- Szenendaten: `app/data.ts`, `app/episode2-data.ts`, `app/episode3-data.ts`.
- Gemeinsame Challenge-Logik/Styles und Fragenpool: `app/episode-1/challenge/`; Hyper-Einstieg: `app/hyper-challenge/`.
- Medien unter `public/assets/historia/`; vorhandene Assets zuerst wiederverwenden.
- Export: `scripts/prepare-pages.mjs`; neue Routen müssen als Pages-Unterverzeichnis mit `index.html` funktionieren. Normale HTML-Navigation zwischen Episoden beibehalten (frühere Probleme mit clientseitigen Links).
- Letzter dokumentierter Service-Worker-Cache: `historia-v40`. Bei tatsächlich ausgelieferten Änderungen Cache-/Assetrevisionen prüfen; früher zeigten Vorschau und Handy wiederholt alte Karten.
- Prüfen: `pnpm exec tsc --noEmit`, `node --test scripts/challenge.test.mjs`, gezielter Linter, `pnpm build` und `pnpm pages:prepare`.
- Letzte Feature-Prüfung: TypeScript, gezielter Linter, 14 Tests und Pages-Build bestanden. Kein neuer Testlauf nur für diese Dokumentation.
- Offen bleibt die ausdrückliche Bestätigung einer echten iPad-Hörprobe der neuen Fanfare und eines realen Urkundenausdrucks. Nicht als bereits verifiziert ausgeben.

## Git-Zugang und Veröffentlichungen

- GitHub CLI dauerhaft unter `/Users/michaelbaur/.local/bin/gh` installiert.
- Aktives Konto `michlbaur-creator`, Anmeldung im macOS-Schlüsselbund bestätigt. GitHub-HTTPS nutzt den global eingerichteten gh-Credential-Helper; gilt auch für Zeitreise.
- Niemals Tokens ausgeben, ins Repository schreiben oder aus dem Schlüsselbund extrahieren. Keine Bildschirmsperre deaktivieren.
- Commit/Push nach Nutzerauftrag möglich, wenn Mac und Zugang verfügbar sind. Nach Neustart kann Entsperren nötig sein.
- Änderungen gezielt prüfen und stagen, keine pauschalen Commits fremder Dateien. Veröffentlichung nach Sichtprüfung/Freigabe. Dieses Übergabeprotokoll wurde noch nicht committed oder gepusht.

## Großes Finale in zwei Blöcken (lokale Vorschau, 14. September 2026)

- Die Hyper-Challenge enthält weiterhin dieselben 18 gemischten Fragen, jetzt in zwei Blöcken mit je neun Fragen. Erst 9/9 in Block 1 schaltet über ein Zwischenergebnis Block 2 frei.
- Bei weniger als 9/9 lässt sich der jeweilige Block mit seinen bisherigen Fragen wiederholen. Beim Wiederholen von Block 2 bleiben die neun richtigen Antworten aus Block 1 innerhalb der laufenden Runde erhalten. Ein Neuladen startet wie bisher eine neue Runde.
- Gestaltung, Fragenpool, Episoden-Challenges, Konfetti, optionale Fanfare und Druckurkunde bleiben erhalten. Nach Block 2 zeigt die Urkunde das tatsächliche Ergebnis; für Historia-Champion können nur die zweiten neun Fragen erneut versucht werden. Der Bestwert des Blockmodus verwendet einen getrennten Speicherschlüssel v2; frühere Werte werden nicht gelöscht.
- Cache `historia-v41`. TypeScript, gezielter Linter, alle 16 Tests und Produktions-Build mit Pages-Export bestanden. Lokal vorbereitet, noch nicht veröffentlicht; Sichtprüfung durch Michael steht aus.

## Kompaktes Finale und Episode-3-Zweitbilder – 14. September 2026

- Der Finale-Kopf ist gekürzt, die Fanfare steht am Ergebnis. Während einer Runde zeigt die Treppe nur die neun Fragen des aktiven Blocks; das Gesamtergebnis zeigt wieder alle 18. In der lokalen Ansicht mit 744 × 1100 CSS-Pixeln lag der Weiter-Button nach einer Antwort vollständig sichtbar bei y=788–837. Keine Änderung an Quizlösungen oder Sprechertexten.
- Drei neue, mit Built-in Imagegen erzeugte historische Rekonstruktionen ergänzen Episode 3: Szene 2 Paulskirche 1848, Szene 13 Accra/Ghana 1957 und Szene 15 Berliner Grenzöffnung 1989. JPEGs unter `public/assets/historia/episode3/secondary/`, exakte Prompts in `docs/episode3-zweitbilder-prompts.md`. Vorhandene Hauptbilder und Videos bleiben erhalten; die Zweitbilder nutzen die bestehende Überblendung in der zweiten Szenenhälfte.
- Cache `historia-v42`. Nutzer hat Einbau und Veröffentlichung ausdrücklich beauftragt.

## Kartensteuerung und Hammurabi-Bild – 14. September 2026

- Gemeinsamer Player: automatische Kartenphase fünf statt vier Sekunden. Manueller Karten-/Bildwechsel ist animationsfrei und bleibt unabhängig von Sprecherfortschritt aktiv, bis erneut umgeschaltet oder eine Szene neu gestartet wird. SVG-Karten werden beim manuellen Öffnen ohne `#play` geladen.
- Hammurabi-Hauptbild ist auf dem Server intakt; der gemeldete iPad-Ladefehler konnte nicht eindeutig reproduziert werden. Unverändertes Bild wird unter `scene03-v2.jpg` frisch geladen. Service Worker speichert nur erfolgreiche Antworten und liefert offline keine HTML-Startseite als Ersatz für fehlende Bilder. Cache `historia-v43`.
- Hannibal (Episode 1, Szene 11) spielt sein vorhandenes Video einmal ab und hält auf dem letzten Frame. Im Browser bei 10,005 Sekunden mit `ended=true`, `paused=true`, `loop=false` bestätigt.
- TypeScript, Produktions-Build, Pages-Export, 16 Quiztests und vier Offline-Medientests erfolgreich. Der Player-Linter meldet acht bereits im Ausgangsstand vorhandene Hinweise (Hook-Abhängigkeit, Medienuntertitel, Status-Element und bewusste HTML-Navigation); keine zusätzlichen Lintbefunde durch diese Änderung.

## Erweiterte Bildfolge und 19 Szenen in Episode 3 – lokale Vorschau, 14. September 2026

- Episode 2, Szene 12 beginnt nun mit einer neuen Rekonstruktion des Prager Fenstersturzes. Danach folgen das vorhandene Kriegsfolgenbild und das vorhandene Bild der Friedensverhandlungen als zeitlich geordnete Drei-Bild-Folge.
- Episode 3 umfasst lokal 19 Szenen. Die frühere gemeinsame Italien-/Deutschland-Szene wurde in „Italien wird geeint“ und „Bismarck und die Gründung des Deutschen Reichs“ geteilt. Die frühere Kalter-Krieg-Szene wurde in „Kalter Krieg und Berliner Luftbrücke“ und „Die Kubakrise bringt die Welt an den Abgrund“ geteilt. Die frühere EWG-/Wiedervereinigungs-Szene wurde in „Westeuropa wächst wirtschaftlich zusammen“ und „Friedliche Revolution und Wiedervereinigung“ geteilt.
- Vierzehn neu erzeugte 16:9-Bilder ergänzen die Bildfolge: Prager Fenstersturz sowie in Episode 3 Italien, Bismarck, Sarajevo, Weimarer Wahl, Abbau der Demokratie, Kriegsflucht, Holocaust-Deportation, Kubakrise, Römische Verträge, New York 2001, Finanzkrise 2008, Pandemie 2020 und Flucht aus der Ukraine 2022. Die Gegenwartsszene verwendet ihr vorhandenes Video für Vernetzung und anschließend vier einzeln montierte Themenbilder.
- Der gemeinsame Player unterstützt nun beliebig viele zeitgesteuerte Bilder und den Wechsel von einem Startbild in ein vorhandenes Video. Dadurch beginnt die Erste-Weltkrieg-Szene mit Sarajevo und wechselt anschließend in den vorhandenen Clip; die späteren zusätzlichen Bilder blenden ohne neue Bedienlogik ein. Bestehende Zwei-Bild-Szenen verwenden weiterhin denselben ruhigen Übergang.
- Sechs neue Karten trennen Italien/Bismarck, Luftbrücke/Kubakrise und EWG/Wiedervereinigung. Jede Karte besitzt weiterhin genau zwei nummerierte Orte. Der Challenge-Pool folgt der neuen 19er-Nummerierung; Episode 3 zieht je drei Fragen aus den Szenen 1–6, 7–12 und 13–19. Die Hyper-Challenge bleibt bei 18 Fragen mit sechs je Episode.
- Für Italien, Bismarck, Luftbrücke, Kubakrise, EWG und Wiedervereinigung sind neue Sprechertexte eingebaut. Die vorhandenen Aufnahmen bleiben unverändert an den inhaltlich unveränderten Quellszenen. Für die sechs neu geschriebenen/geteilten Szenen wird bis zu neuen Aufnahmen der vorhandene technische Timer verwendet; keine alte, abweichende Tonspur wird wiederverwendet.
- Cache `historia-v44`. TypeScript, 16 Challenge-Tests, vier Offline-Medientests, Produktions-Build und Pages-Export bestehen. Noch nicht veröffentlicht; die lokale Vorschau wartet auf Michaels Sichtprüfung.

## Bild-, Karten- und Szenenkorrekturen – lokale Vorschau, 15. September 2026

- Episode 2, Szene 12 führt den Prager Fenstersturz nur noch einmal in einer ausdrücklich bereinigten Drei-Bild-Folge. Die alten separaten Zweitbildfelder dieser Szene sind entfernt, damit kein zusätzlicher Fallback dieselbe Sequenz erweitert.
- Episode 3, Szene 6 verwendet eine neue Berliner-Konferenz-Rekonstruktion ohne afrikanische Delegierte am Verhandlungstisch und entspricht damit dem Sprechertext. Szene 7 zeigt nach Sarajevo zusätzlich Stellungskrieg und Bunker. Szene 8 ergänzt nach der Revolution ein eigenes Stalinismusbild.
- Die Karten von Szene 8 und 9 sind innerhalb ihres unveränderten 16:9-Rahmens gleichmäßig vergrößert; Datum und Markierungen bleiben sichtbar. Alle folgenden SVG-Karten wurden technisch auf 1672 × 941 bzw. ein gleich proportioniertes ViewBox-Format geprüft. Eine neue Köln-Berlin-Karte begleitet die Machtübergabe 1933.
- Die bisherige Weimar-Szene endet nun 1932 und beginnt wie gewünscht mit dem Wahlbild; das Inflations-/Krisenbild folgt. Die Ernennung Hitlers zum Reichskanzler ist eine neue Szene 10 mit eigenem zurückhaltendem Bild, Sprechertext, Karte, Entdecken-Inhalten und Quiz. Episode 3 umfasst dadurch 20 Szenen; Challenge-Nummerierung und Zeitgruppen wurden angepasst.
- Die letzte Szene 20 beginnt mit einem neuen Motiv zu Hafen-, Kabel- und Datennetzen. Das bisherige wiederkehrende Eingangsmotiv samt zugehörigem Startvideo ist aus der sichtbaren Abfolge entfernt; die vier vorhandenen Gegenwartsbilder folgen weiter zeitlich geordnet.
- Cache `historia-v45`. TypeScript, gezielter Linter, 16 automatisierte Challenge-/Medientests, Produktions-Build und Pages-Export bestehen. Noch nicht veröffentlicht. Die Browser-Sichtprüfung konnte wegen des gesperrten Macs nicht abgeschlossen werden.

## Sprecheraufnahmen für die erweiterten Episode-3-Szenen – 15. September 2026

- Die vorhandenen Aufnahmen aus `Austausch/Episode3/SprechertexteE3/neue Sprechertexte` sind den neun bisher stummen Szenen 4, 5, 9, 10, 14, 15, 18, 19 und 20 zugeordnet. Damit besitzen alle 20 Szenen von Episode 3 eine Sprecheraufnahme.
- Die ursprünglichen Aufnahmen der unveränderten Quellszenen bleiben unverändert. Die neuen Dateien liegen getrennt unter `public/assets/historia/episode3/SprechertexteE3/neue/`, damit keine ältere, inhaltlich abweichende Tonspur überschrieben wird.
- Cache `historia-v46`.

## Ruhigere Karten- und Medienübergänge – 15. September 2026

- Die automatische Karte bleibt in allen drei Episoden sechs statt fünf Sekunden sichtbar. Der bisherige räumliche Kartenflug ist durch eine kurze, zurückhaltende Überblendung mit minimaler Vergrößerung ersetzt; manuell geöffnete Karten bleiben weiterhin animationsfrei stehen.
- Der Kartenabruf bleibt während Start und Übergang stabil und wird für die Animation nicht mehr mit einer Fragment-URL neu geladen. Dadurch entfällt das sichtbare Aufflackern vor dem Effekt.
- Bildfolgen laden alle Motive der aktuellen Szene bereits während der Kartenphase. Neue Bilder und Videos blenden innerhalb von 0,65 Sekunden über das vollständig sichtbare Vorgängermedium, sodass der Bühnenhintergrund während des Wechsels nicht durchscheint.
- Cache `historia-v47`. TypeScript, 20 Challenge-/Medientests und Produktions-Build mit Pages-Export bestanden. Die Vorschau wurde mit der gebauten Episode 3 geprüft: Karte nach fünf Sekunden noch sichtbar, stabiler unveränderter Kartenpfad, alle fünf Gegenwartsbilder vor dem ersten Wechsel vollständig geladen und geschlossene Bildüberblendung ohne leeren Zwischenzustand.

## Einheitlicher kurzer Überblendeffekt – 15. September 2026

- Sämtliche Wechsel zwischen Bildern sowie von Bild zu Video und Video zu Bild verwenden nun denselben einfachen 0,48-Sekunden-Überblendeffekt wie der Kartenwechsel. Zusätzliche Bewegungs- oder Mehrphasen-Effekte entfallen.
- Bereits erschienene Bilder bleiben als deckende Ebene unter dem neu eingeblendeten Motiv liegen. Dadurch bleibt die Bühne während des gesamten Übergangs geschlossen und flackert nicht auf.
- Cache `historia-v48`. TypeScript, 20 Challenge-/Medientests und Produktions-Build mit Pages-Export bestanden. In der gebauten Browser-Vorschau waren Ausgangs- und Folgebild vollständig vorgeladen; für beide bestätigte der Browser exakt `0.48s ease-out`, das Ausgangsbild blieb während des Wechsels deckend.


## Vier Unterrichts-Lernpfade – lokale Vorschau, 20. Oktober 2026

Auftrag: vier chronologisch geordnete, eigenständige Einheiten nach Zeitreise v155; vollständige Vorschau, **noch keine Veröffentlichung**. Vorschlag: (1) Macht und Mitbestimmung in der Antike, (2) Glaube und Herrschaft im Mittelalter, (3) Herrschaft hinterfragen – Rechte erkämpfen, (4) Demokratie unter Druck (Weimar bis Holocaust). 24 unveränderte Originalszenen aus den 52 vorhandenen, je fünf Stationen und zehn Originalfragen. Konkrete Szenen-/Fragenzuordnung, Begründung, Prüfungen und offene Punkte in `docs/unterrichtslernpfade.md` im Historia-Repository.

Neue gleichwertige Einstiege und `/lernpfade/`; freie Episode 1 unter `/entdecken/`, alte Startparameter kompatibel. Getrennte neue Lernpässe `historia-lernpfad-{antike|mittelalter|rechte|demokratie}-v1`, Stationsbestwerte, Fortsetzen, freie Wahl, Wiederholen und bestätigtes Rücksetzen. Bestehende Challenge-Speicherkennungen und Inhalte unverändert. Gemeinsamer Historia-Player mit dauerhaftem Audioelement, direktem Szenen-/Stationsstart, ruhigem Check/Ergebnis und einheitlichem „Ton: an/aus“ (`historia-quiet`). Bestehende Medien, Kartenphase, Bildfolgen und vollständige Originaltexte wiederverwendet.

Ablauf 4/22/9/5 Minuten, weiterhin Richtwert; Papieraufgabe und Besprechung ohne automatische Benotung. Vierter Pfad lehrkraftbegleitet, keine Jubelanimationen. Urkunden mit tatsächlichem Stand, optionalem Namen, Browserdruck und lokaler A4-PDF/native Dateifreigabe nach Zeitreise v155.

28 Tests, TypeScript, Linter der neuen Unterrichtskomponenten und statischer Produktionsbuild/Pages-Export erfolgreich. Alle vier Pfade im Browser komplett durchlaufen; 390-px-Layout, Ton/Autostart, Persistenz, Fehler, Wiederholen, Rücksetzen, gesperrter Speicher und Urkunden geprüft. Bestands-Browserprüfung bestätigt die freien Episoden einschließlich Audio-/Videosynchronität, Pause, Rücksprung und Video-Hold. Vier PDFs tatsächlich erzeugt und visuell gerendert, Sonderzeichen korrekt. Kein echter iOS-/AirPrint-Test und keine Unterrichtserprobung.

Vorschau `http://127.0.0.1:3015/lernpfade/`. Änderungen ausschließlich im eigenständigen Historia-Checkout `/Users/michaelbaur/.codex/worktrees/eed6/Zeitreise-PWA/App/Historia`; kein Push/Deploy. Cache v52 unverändert; vor späterer Veröffentlichung erhöhen. Themenwahl und Sichtfreigabe durch Micha stehen aus. Zeitreise unverändert.


## GitHub-Sicherung der Lernpfade – 20. Oktober 2026

Micha hat die Vorschau mit „sieht gut aus“ bestätigt und die Ablage in GitHub beauftragt, damit er selbst veröffentlichen kann. Die geprüften Änderungen werden auf `codex/historia-lernpfade` gesichert. Ein Push auf `main` würde laut `.github/workflows/pages.yml` automatisch veröffentlichen; deshalb bleibt `main` unverändert. Cache v53 ist für die spätere Übernahme vorbereitet. Veröffentlichung erst durch Übernahme nach `main`; echte iOS-/AirPrint-Prüfung und Unterrichtserprobung weiterhin offen. Dieser Eintrag ersetzt den älteren Status „Sichtfreigabe steht aus / Cache v52 / kein Push“ für die Lernpfad-Vorschau.


## Veröffentlichung der Lernpfade beauftragt – 20. Oktober 2026

Micha hat ausdrücklich auch die Veröffentlichung an Codex übertragen. Pull Request #1 wurde nach `main` zusammengeführt (`6e64b2a`). Der erste Pages-Lauf `39436567093` stoppte vor dem Build mit `ERR_PNPM_IGNORED_BUILDS` für das transitive `core-js` der PDF-Bibliothek. Wie in Zeitreise v155 wird dessen nicht benötigtes Installationsskript in `pnpm-workspace.yaml` ausdrücklich mit `core-js: false` deaktiviert; die bestehenden erlaubten Buildskripte bleiben erhalten. Cache v53.


## Vier Lernpfade veröffentlicht – 20. Oktober 2026

Nach Michas ausdrücklichem Auftrag zur Veröffentlichung wurde PR #1 zusammengeführt. Ausgelieferter Commit `61c32db2e398919e298b7dcc0599dfbb3d99971c`, Cache `historia-v53`; GitHub-Pages-Lauf `39436807778` mit Build und Deployment erfolgreich. Der vorherige Installationsfehler für `core-js` wurde durch die explizite Deaktivierung seines nicht benötigten Installationsskripts behoben.

Live-Browserprüfung auf https://historia.mibaso.de bestätigt zwei Einstiege, vier chronologisch geordnete Einheiten unter https://historia.mibaso.de/lernpfade/, HTTP 200 für alle vier Einzelrouten, tatsächlich laufende Originalaufnahme, gespeicherte Stummschaltung, 390-px-Layout ohne Überbreite, freie Episode 1 und keine JavaScript-Fehler. Öffentlicher Service Worker liefert v53. Unterrichtserprobung und echte iOS-/AirPrint-Prüfung weiterhin offen. Historische Aussagen „nur Vorschau“, „main unverändert“ und „Veröffentlichung ausstehend“ sind für diese Lernpfade damit überholt. Zeitreise und die zusätzliche Historia-Sites-Kopie wurden nicht verändert.


## 2026-12-13 – Michas Fish-Stimme lokal in allen 52 Szenen

Micha hat nach erfolgreichen Zeitreise-Hörproben denselben Ablauf für Historia beauftragt. Eigenständiges Repository: `/Users/michaelbaur/.codex/worktrees/eed6/Zeitreise-PWA/App/Historia`, Ausgangscommit `4727063` (Besucherzählung), Cache zuvor v54.

- Alle 52 freigegebenen Sprechertexte unverändert mit derselben privaten Fish-Stimme und Modell `s3-pro-free` erzeugt; insgesamt 29,17 Minuten. API-Schlüssel ausschließlich aus lokaler Konfiguration, nicht im Projekt.
- Neue MP3s und 16 Episode-1-VTTs: `public/assets/fish-micha-v1/`. `app/fish-audio.ts` bindet gemessene Laufzeiten und Quellen an die drei bestehenden Szenenlisten. Alle vier Lernpfade übernehmen die Aufnahmen. Manifest mit Text-Hashes: `app/data/fishAudio.generated.json`.
- Originale Audiodateien bleiben erhalten. Sicherung der geänderten Ausgangsdateien sowie Sprechertexte und Erzeugungsnachweis: `/Users/michaelbaur/Documents/Zeitreise-PWA/Austausch/Historia_FishAudio_2026-12-13/`.
- Cache auf `historia-v55`, Impressum um Hinweis auf KI-Nachbildung der eigenen Stimme ergänzt. Videos bleiben wie bisher stumm; Bild-/Videosteuerung unverändert. VTT-Volltextdauer an neue Aufnahme angepasst, bestehende Leise-Leseabschnitte weiterhin relativ gewichtet (keine Wortausrichtung).
- Prüfung: 29 Tests bestanden, unveränderte Sprechertexte und 104 Quizfragen durch Hashvergleich abgesichert, alle 52 MP3s vollständig fehlerfrei decodiert, TypeScript und gezielter Linter erfolgreich, Produktionsbuild und Pages-Export erfolgreich. Im Impressum besteht bereits zuvor eine Linter-Meldung zum internen HTML-Link (Zeile 14), nicht durch Audioänderung verursacht.
- Lokale Produktionsvorschau: `http://127.0.0.1:3006/entdecken`. HTTP-Prüfung aller drei Episoden und vier Lernpfade bestätigt neue Quellen, Audio-Teilabrufe HTTP206 mit audio/mpeg. Vinext meldet beim Start Legacy-Manifest-Warnungen, geprüfte Routen funktionieren.
- Kein Desktop-/Bildschirmzugriff: Micha verlangt vorher ausdrückliche Zustimmung für jede neue Computer-Use-Prüfung. Keine neue visuelle oder akustische Nutzerabnahme für Historia erfolgt. Keine Veröffentlichung, kein Commit/Push.
