# Manueller Abnahmetest

> [English version](manual-testing.md)

Für Installer- und Löschtests nur entbehrliche Nachrichten verwenden und offene
Entwürfe vorher speichern. Die automatisierte Suite bleibt die erste
Prüfebene; diese Liste deckt Thunderbird-Verhalten ab, das Mocks nicht belegen.

## Posteingangs-Chat

1. In einem Testprofil zwei Posteingänge mit über 200 synthetischen Nachrichten
   anlegen. Eine eindeutige Kennung nur in den Text einer älteren gelesenen
   E-Mail schreiben. Alle E-Mails unanalysiert lassen, nur ungelesene E-Mails
   anzeigen und das kombinierte Limit auf 50 setzen.
2. Den **Posteingangs-Chat** über die Sprechblase rechts unten öffnen und die
   Kennung unter **Alle Posteingänge** suchen. E-Mail, Konto und passender
   Textauszug sollen erscheinen. **In neuem Tab öffnen** muss diese E-Mail
   öffnen. Das Anzeigelimit bleibt bei 50.
3. **Aktuelle Filter** zuerst ohne und dann mit gelesenen E-Mails prüfen.
   Der Treffer soll nur bei der zweiten Suche erscheinen. **Ausgewählte
   E-Mails** ohne Auswahl und mit einer anderen markierten E-Mail prüfen.
   Außerhalb der Auswahl darf keine Suche stattfinden.
4. Eine laufende Suche stoppen. Prüfen, dass keine weiteren Treffer erscheinen.
   Den Chat schließen und erneut öffnen. Der Verlauf soll erhalten bleiben.
   **Neuen Chat starten** löscht ihn. Eine andere Übersicht öffnet einen neuen Chat.
5. Beide Startmodi der Übersicht in einem kleinen Fenster, bei 200 % Zoom und
   mit dunklem Design prüfen. Die Sprechblase und bestehenden schwebenden
   Schaltflächen sowie Eingabetaste, Umschalt+Eingabetaste, Escape und
   Fokusrückgabe prüfen. Deutsche und englische Texte prüfen. Die Suche
   funktioniert ohne AI-Konto. Thunderbird kann fehlende Texte vom Mailserver abrufen.
6. Mit einem kontrollierten Testanbieter nach synthetischen E-Mails suchen
   und **AI-Antwort anfragen** wählen. Anbieter, Suchbereich und Betreffe
   prüfen. **Lokale Treffer behalten** wählen und prüfen, dass der Anbieter
   keine Anfrage erhalten hat. Anschließend wiederholen und **An AI senden**
   wählen. Der Anbieter soll höchstens fünf kurze Auszüge und die relevanten
   Fragen erhalten.
7. Einen Quellenverweis anklicken und eine E-Mail außerhalb des Anzeigelimits
   **In der Übersicht anzeigen**. **Zurück zur Übersicht** soll die Scrollposition
   wiederherstellen und Filter, Limits und Auswahl erhalten. **Rückfrage stellen**
   soll auf die zitierten Quellen zurückgreifen. Ein Wechsel des Suchbereichs
   beginnt einen neuen Chat.
8. Ohne gespeicherte Analyse suchen. Die Suche soll abschließen und die
   optionale Voranalyse anbieten. Eine E-Mail in der Übersicht auswählen und
   die Analyse aus dem Chat anfordern. Anbieter und Anzahl bestätigen und
   die Suche mit dem neuen Hinweis wiederholen. Für eine bereits bewertete
   Nachricht ohne Hinweis die vorhandene Bestätigung unter **Auswahl neu
   bewerten** verwenden.
9. Nach einer Referenz suchen, die nur in einer unanalysierten E-Mail steht,
   und nach einer Formulierung, die in einem gespeicherten Hinweis vorkommt.
   Exakte Treffer müssen weiterhin erscheinen. Ein ähnlicher Treffer soll
   einen geprüften Originalauszug zeigen. **Gespeicherte Suchhinweise löschen**
   wählen und prüfen, dass Bewertungen und Korrekturen erhalten bleiben.

Für einen simulierten Anbieter „Der Transportzuschlag steht auf der
Abrechnung.“ in eine synthetische E-Mail schreiben. Die Sammelanalyse soll
die drei üblichen Bewertungen und das folgende optionale Feld zurückgeben.
Anschließend nach „Frachtaufschlag“ suchen.

```json
{
  "topic": "Frachtaufschlag auf der Abrechnung",
  "keywords": ["Frachtaufschlag", "Versandkosten"],
  "anchor": "Der Transportzuschlag steht auf der Abrechnung."
}
```

Dieses Objekt gehört in das Feld `searchHint` der Antwortzeile. Die Suche
soll den Treffer als ähnlich kennzeichnen und den Originalauszug zeigen. Mit
einem erfundenen Auszug wiederholen und prüfen, dass kein ähnlicher Treffer
entsteht.

## Dashboard-Laden und Ansichten

1. Das globale Dashboard öffnen und prüfen, dass der Ladezustand mit den
   unterstützten Konten, neuesten ungelesenen Nachrichten zuerst und einem
   gruppierten Ansichtsbereich endet, dessen Zustand erhalten bleibt.
2. Auf **Konten kombinieren** wechseln und das Standardlimit von 50 sowie die
   Herkunftskonten prüfen. Bei mindestens 75 passenden Nachrichten **Maximale
   Nachrichten insgesamt** auf 75 setzen und die Anzahl prüfen. Thunderbird neu
   starten und prüfen, dass der Wert erhalten bleibt. Zur Kontoansicht wechseln
   und beim erneuten Öffnen das separate Limit und die gewählte Ansicht prüfen.
3. Alle Datums-, Beteiligten-, Absender-, Mengen-, Score- und Analysestatus-
   Filter sowie Sortierungen einschließlich kontenübergreifender Scores testen.
4. Die Absendersuche muss nicht sichtbare Auswahlen behalten; **Alle** darf nur
   sichtbare Treffer aus- oder abwählen. Datumsgrenzen sind einschließlich.
   **Gelesene Nachrichten einbeziehen** aktivieren und prüfen, dass gelesene und
   ungelesene Posteingangs-Mails neu geladen werden, gelesene Betreffe normale
   Schrift verwenden und die bernsteinfarbene Aktion **Als ungelesen markieren**
   anbieten. Danach deaktivieren und den ungelesenen Standardbestand prüfen.
5. Lokale Vorschauen aktivieren, die globale Zeilenzahl ändern und prüfen, dass
   nur der sichtbare begrenzte Nachrichtenausschnitt Inhalte lädt.

## Auswahl, Bulk-Analyse und Korrekturen

6. Einzelauswahl und **Alle auswählen** prüfen; obere und untere Bulk-Leiste
   müssen synchron bleiben.
7. Eine gemischte Auswahl analysieren. Nur unanalysierte Nachrichten erhalten
   Scores; normale Analyse überspringt vorhandene Werte. Neu-Analyse verlangt
   Bestätigung und darf Korrekturreferenzen nicht löschen.
8. Wichtigkeit, Spam und Risiko mit getrennten Gründen und Notizen korrigieren.
   Eine Änderung ist Pflicht; Filter müssen sofort reagieren und Werte nach dem
   erneuten Öffnen erhalten bleiben.
9. Die korrigierte Quellnachricht löschen und prüfen, dass ihr separates
   Lernarchiv unter Einstellungen erhalten und verwaltbar bleibt.

## Einzelmail-Aktionen

10. Vom Dashboard Zusammenfassung, Antwortvorschlag, AI Chat und Einzelanalyse
    öffnen. Gleiche Workspaces derselben Nachricht und desselben Modus sollen
    nach Möglichkeit den vorhandenen Tab fokussieren.
11. Drei Aktionsspalten und identische Rechtsklick-Aktionen prüfen: AI-Aktionen,
    Leseoptionen und E-Mail-Aktionen. Direkte Titelgruppen und Untermenüs müssen
    per Hover, Klick und Tastatur benutzbar bleiben.
12. Bei global ausgeschalteter Vorschau nur eine Mail laden. `+` ergänzt vier
    sichtbare Zeilen bis 20, `−` entfernt vier bis zur Untergrenze von einer
    Zeile. Eine zweite Vorschau öffnen und prüfen, dass sie mit der zuletzt
    gewählten Höhe startet, ohne die erste Vorschau zu verändern. Thunderbird
    neu starten und prüfen, dass diese Vorgabe gespeichert bleibt. Das
    Vollbildsymbol öffnet die Originalmail im Tab und `×` entfernt nur diese
    Vorschau.
13. Eine und mehrere Nachrichten als gelesen markieren. Erfolge verschwinden
    aus der ungelesenen Standardansicht; Einzelfehler dürfen andere Erfolge nicht
    zurücknehmen. Bei einbezogenen gelesenen Nachrichten eine gelesene Zeile als
    ungelesen markieren und die danach grüne Aktion **Als gelesen markieren** prüfen.

## Antwortablauf

14. Zusammenfassungen für Text- und HTML-Mails testen.
15. Einen Antwortentwurf erzeugen; nur der mittlere Editor darf scrollen. Einmal
    überarbeiten, zusätzlich manuell ändern sowie Kopieren und native Übergabe
    testen.
16. **Allen antworten**, Originalzitat und Anhänge samt gespeicherten Vorgaben,
    sicherem HTML-Escaping und Identitätswahl über exakte Empfänger vor dem
    Standardkonto prüfen.
17. Einen Compose-Fehler provozieren; der aktuelle Entwurf muss sichtbar bleiben
    und in die Zwischenablage kopiert werden.

## Löschen, Archivieren und PDF-Export

18. Einzel- und Mehrfachlöschen zunächst abbrechen und danach mit entbehrlichen
    Mails bestätigen. Erfolg erst nach nachgewiesener Entfernung anzeigen;
    Diagnosen enthalten keine Mail-Inhalte oder internen IDs. Nach einem
    erfolgreichen Vorgang ohne Fehler ist die technische Löschdiagnose
    eingeklappt. Sie öffnet sich bei Fehlern oder unvollständiger Löschung.
19. Jährliche Thunderbird-Archive konfigurieren und Mails verschiedener Jahre
    und Konten prüfen. Konto- und Identitätseinstellungen bestimmen jedes Ziel.
20. **Archivordner prüfen** darf nur von Thunderbird gekennzeichnete Archive
    anzeigen. Die Hilfe öffnet die offizielle Anleitung ohne Änderungen.
21. Mit aktivem PDF Archiver eine Dashboard-Mail exportieren und genau diese im
    Prüfdialog erwarten. Fehlende oder inkompatible Installationen müssen den
    sicheren GitHub-Installations-/Aktualisierungspfad zeigen.

## Anbieter, Scoring und Robustheit

22. Den [Anbieter-Abnahmetest](api-keys/README.de.md#einheitlicher-anbietertest)
    für jeden verfügbaren Anbieter ausführen. Integrierte URLs bleiben
    schreibgeschützt; Anbieterprofile getrennt; ein individueller Host fordert
    nur seine exakte Berechtigung an. HTTP-URLs einschließlich Loopback- und
    privater Adressen müssen vor der Berechtigungsanfrage abgewiesen werden.
    Ein direkter HTTPS-Endpunkt muss funktionieren und eine Umleitung muss
    einen Konfigurationsfehler anzeigen. Beim ersten Öffnen der Einstellungen
    müssen Anbieter- und Thunderbird-Archivkonfiguration eingeklappt sein. Die
    Anbieterzusammenfassung zeigt den konfigurierten Anbieter oder bei
    unvollständiger Pflichtkonfiguration einen roten Warnhinweis. Für jeden
    Anbieter die API-Schlüssel-Hilfe öffnen und drei lokalisierte Schritte,
    offiziellen Zugangslink, anbieterspezifische Vollanleitung,
    Anbieterübersicht, Tastaturfokus, Schließen per Escape und modalen
    Hintergrund prüfen.
    Ein Anbieterfeld ändern und prüfen, dass beide Speichern-Schaltflächen
    gemeinsam aktiv werden und die schwebende Speichern-Aktion erscheint. Ein
    erfolgreicher API-Test muss die getesteten Werte automatisch speichern und
    beide Erfolge melden. Nach Verbindungs- oder Speicherfehlern müssen die
    Änderungen sichtbar ungespeichert bleiben.
23. Newsletter-/Bulk-Signale und Absenderhäufigkeit testen; eine ausdrückliche
    Korrektur als erwünschter Absender muss die lokale Spam-Untergrenze schlagen.
24. Einen temporären Anbieterfehler auslösen. Die UI bleibt während begrenzter
    Wiederholungen im Ladezustand und meldet danach Netzwerk, Zeitlimit, Rate,
    Server, Schlüssel oder Guthaben konkret.
25. Einen kurzzeitigen lokalen Fehler beim Speichern einer Korrektur auslösen;
    die stabile Nachrichtenidentität darf höchstens einen Archiveintrag erzeugen.

## Sprache, Persistenz und Wiederherstellung

26. Zwischen Englisch und Deutsch wechseln. Dashboard, Popup, Antworteditor,
    Einstellungen, Hilfe, Fehler und Accessibility-Texte müssen der Auswahl
    auch nach Neustart folgen.
27. Nutzungsstatistiken müssen Anbieter-/Modell-Tokens und die datierte,
    begrenzte OpenAI-USD-Schätzung ohne Schlüssel anzeigen.
28. Overlay-/Tab-Vorgaben unabhängig testen, einschließlich Fünfter-Öffnung-
    Hinweis, Vollbildübernahme, Später-Zyklus, dauerhafter Ablehnung und Fokus
    eines vorhandenen Dashboard-Tabs. Beide Auswahlen zur Öffnungsart ohne den
    globalen Speichern-Knopf ändern, ein Installer-Update ausführen und danach
    prüfen, dass beide Werte ausgewählt bleiben.
29. Bei geöffnetem Dashboard-Tab aktualisieren. Der erste Start ersetzt alte
    AI-Tabs durch genau einen frischen Tab, ohne normale Thunderbird-Tabs zu
    schließen. Eine hängende Tab-Aktion muss zeitlich begrenzt sein.
30. Support-Diagnosen müssen Add-on-/Thunderbird-Versionen und begrenzte,
    inhaltsfreie Aktionsgrenzen einschließlich kontrolliertem Fehler zeigen.
    Der Supportbereich muss der letzte Einstellungsabschnitt sein und sein
    technischer Bericht anfangs eingeklappt bleiben.
31. Dashboard und Einzelmail-Ansicht scrollen. Der überarbeitete
    Nach-oben-Button erscheint nur unterhalb des Anfangs; beide Bulk-Leisten
    bleiben synchron. In den Einstellungen übereinstimmende Aktionsleisten oben
    und unten prüfen; bei gescrolltem geändertem Formular muss die schwebende
    Speichern-Aktion erreichbar bleiben.
32. Eine synthetische AI-Antwort mit Überschrift, Hervorhebung, verschachtelter
    Liste, Aufgabenliste, Tabelle, Zitat, Code, Weblink, rohem HTML,
    `javascript:`-Link und Markdown-Bild verwenden. Aktionsergebnisse, AI Chat,
    AI-Antwortverlauf und das gespeicherte Ergebnis müssen dieselbe gut lesbare
    Formatierung zeigen. Rohes HTML bleibt sichtbarer Text, der ausführbare Link
    ist nicht anklickbar und das Bild erscheint als Link ohne externen Abruf.
    Nutzernachrichten und der bearbeitbare Antwortentwurf behalten exakt ihren
    unveränderten Text.
33. Prüfen, dass die globale Dashboard-Aktion in der Toolbar **AI Mail
    Assistant** heißt. Die nachrichtenbezogene Aktion bleibt **AI Assistant**;
    Thunderbird zeigt in der Add-on-Verwaltung weiterhin **AI Mail Assistant
    for Thunderbird** an.
34. Hugging Face Inference Providers wie dokumentiert mit
    `openai/gpt-oss-120b:cheapest` einrichten und den API-Verbindungstest nur
    mit synthetischen Eingaben ausführen. Er muss erfolgreich sein und darf
    keinen Fehler wegen leerer Ausgabe melden.
35. AI Chat im Einzelmail-Popup öffnen. Der Chat muss einen erweiterten
    Thunderbird-Tab öffnen oder fokussieren. Nutzer- und Assistentennachrichten
    müssen entgegengesetzt ausgerichtete Sprechblasen und unterschiedliche
    Avatare haben. Enter muss senden, Umschalt+Enter einen Zeilenumbruch
    einfügen. Bis zur Markdown-formatierten Antwort muss eine Assistentenblase
    wiederholt ein bis vier Punkte anzeigen und anschließend an Ort und Stelle
    durch die Antwort ersetzt werden. Den Chat schließen und erneut öffnen; die
    Unterhaltung muss erhalten bleiben. **Neuen Chat starten** muss eine Bestätigung
    verlangen, beim Abbrechen alles bewahren und nach Bestätigung sichtbare
    Sprechblasen sowie folgenden API-Kontext gemeinsam leeren. Ohne Unterhaltung
    und während einer ausstehenden Antwort muss die Aktion deaktiviert sein.
36. Bei einem offiziellen GitHub-Windows-Release für versionierten Installer
    und stabilen Alias `Get-AuthenticodeSignature` ausführen. Beide müssen
    `Valid`, den konfigurierten Herausgeber und ein Zeitstempelzertifikat melden;
    ihre SHA-256-Prüfsummen müssen gleich sein. Lokale Test-Builds bleiben
    absichtlich unsigniert.
37. Im Dashboard einen Absenderfilter, einen Datumszeitraum, einen AI-Statusfilter
    und Mindestwerte aktivieren. Unterhalb der Ergebnisstatuszeile muss eine
    Anzeige erscheinen, den Datumszeitraum als eine Filtergruppe zählen und nur
    die aktive Absenderanzahl, Datumswerte, AI-Auswertung und Mindestwerte ungleich
    null zusammenfassen. **Filter zurücksetzen** muss alle Eingrenzungen löschen,
    ohne Darstellung, Sortierung, Nachrichtenlimit, Vorschau oder
    ein-/ausgeklappte Bereiche zu verändern. Innerhalb derselben
    Thunderbird-Sitzung müssen die Filter Aktualisierungen sowie den Wechsel
    zwischen Overlay und Tab überstehen. Nach einem vollständigen
    Thunderbird-Neustart muss die Anzeige verschwinden, während diese dauerhaften
    Ansichtseinstellungen erhalten bleiben. Ohne aktive Filter muss sie ebenfalls
    ausgeblendet bleiben. Ein Update von einer älteren Version muss deren zuvor
    dauerhaft gespeicherte
    Filterwerte ignorieren und entfernen.
38. **Ansicht** einklappen und zwischen getrennter sowie kombinierter Kontenansicht
    und mehreren Sortierungen wechseln. Die Ergebnisstatuszeile muss nach den
    Anzahlen die aktuelle Ansicht nennen und die genaue lokalisierte Sortierung
    hervorgehoben anzeigen. Einen Absenderfilter anwenden, durch den weniger
    Nachrichten sichtbar sind als im ausgewählten Ausgangsbestand. Ergebnisstatus
    und Kontenüberschrift müssen dieselben sichtbaren und vollständigen Anzahlen
    vergleichen, zum Beispiel **Angezeigt: 4 von 15**.
39. Eine ungelesene Nachricht im Einzelmail-Arbeitsbereich öffnen. Die grüne
    Aktion muss **Als gelesen markieren** heißen. Ausführen und prüfen, dass
    Thunderbird die Nachricht als gelesen markiert, die Detailzeile **Gelesen**
    zeigt und dieselbe Aktion bernsteinfarben **Als ungelesen markieren** heißt.
    Erneut ausführen und prüfen, dass Thunderbird und Arbeitsbereich ohne erneutes
    Öffnen zum ungelesenen Status zurückkehren.
40. In den Einstellungen prüfen, dass der Einzelmail-Assistent **kompaktes
    Overlay**, **dauerhaft geöffnetes kompaktes Fenster** und **eigener
    Thunderbird-Tab** anbietet, während das Dashboard weiterhin nur Overlay und
    Tab anbietet. Jede Einzelmail-Option nacheinander speichern und den Assistant
    für dieselbe Nachricht starten. Das schlanke Overlay darf sich schließen,
    sobald Thunderbird wieder den Fokus erhält. Das dauerhafte Fenster muss beim
    Klicken und Scrollen in Thunderbird geöffnet bleiben und darf sich nur über
    seine **×**-Schaltfläche oder die nativen Fenster-Steuerelemente schließen.
41. In jeder Einzelmail-Ansicht prüfen, dass oben rechts kompakte Schaltflächen
    für genau die beiden anderen Modi erscheinen. Zwischen Overlay, dauerhaftem
    Fenster und Thunderbird-Tab wechseln; jeder Übergang muss dieselbe
    Ausgangsnachricht beibehalten und darf die gespeicherte Vorgabe in den
    Einstellungen nicht ändern. Eine Zusammenfassung erzeugen und mindestens
    einen Chat-Beitrag abschließen, dann den Assistant für dieselbe Nachricht
    schließen und erneut öffnen. Beides muss wiederhergestellt werden. Eine
    andere Nachricht öffnen und prüfen, dass Ergebnis und Chat der vorherigen
    Nachricht dort nicht erscheinen.
42. Mindestens eine Dashboard-Nachricht auswählen und so scrollen, dass weder
    die obere noch die untere Sammelaktionsleiste den sichtbaren Bereich berührt.
    Ein schwebender Stapel muss die Auswahlanzahl und dieselben fünf Symbole,
    Farben und Aktionen zum Analysieren unbewerteter Nachrichten, Neubewerten,
    Gelesen-Markieren, Archivieren und Löschen zeigen. Hover und Tastaturfokus
    müssen den jeweiligen lokalisierten Aktionsnamen einblenden. Der Stapel muss
    verschwinden, sobald eine vollständige Leiste sichtbar oder die Auswahl leer
    ist; während einer laufenden Aktion bleibt er sichtbar, aber deaktiviert.

Das Einzelmail-Popup muss Version 3.13.2 anzeigen. Das Dashboard verwendet den
Ungelesen-Status als Standard-Kandidatenfilter; **Gelesene Nachrichten
einbeziehen** erweitert den Bestand nur für die aktuelle Thunderbird-Sitzung.
Analysen außerhalb des Dashboards erzeugen nicht automatisch einen
Dashboard-Score.
