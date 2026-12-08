# AI Mail Assistant for Thunderbird

> **[The complete README is also available in English.](README.md)**

Ein Thunderbird-MailExtension-Add-on für Zusammenfassungen, Antwortentwürfe und weitere E-Mail-Analysen mit wählbaren AI-Anbietern.

## Download und Veröffentlichungen

- **[Über Thunderbird Add-ons installieren](https://addons.thunderbird.net/de/thunderbird/addon/ai-mail-assistant/)** (empfohlen für automatische Add-on-Updates)
- [Aktuelle Veröffentlichung](https://github.com/Sokrates1989/thunderbird-ai/releases/latest)
- [Release- und Versionshistorie](https://github.com/Sokrates1989/thunderbird-ai/releases)
- [Aktuelles XPI](https://github.com/Sokrates1989/thunderbird-ai/releases/latest/download/thunderbird-ai.xpi)
- [SHA-256-Prüfsummen](https://github.com/Sokrates1989/thunderbird-ai/releases/latest/download/SHA256SUMS.txt)

Die stabilen XPI- und Prüfsummennamen zeigen immer auf die aktuelle
GitHub-Veröffentlichung. Jede Veröffentlichung behält zusätzlich ein
versioniertes XPI, das Reviewer-Quellarchiv und Prüfsummen für eine
nachvollziehbare Historie.

**Neu bei der Einrichtung?** Unter
[So erhältst du deinen API-Schlüssel](docs/api-keys/README.de.md) gibt es eine eigene,
anklickbare Anleitung für OpenAI, Claude (Anthropic), Mistral, DeepSeek und
individuelle Endpunkte. Die
[AI-Anbieter-Testmatrix](docs/ai-provider-testing.de.md) zeigt zusätzlich, welche
Protokolle automatisiert und welche Anbieter bereits mit einer echten API
geprüft wurden.

## Screenshots

Jede Vorschau öffnet beim Anklicken das Bild in seiner Originalauflösung.

<table>
  <tr>
    <td width="50%">
      <a href="docs/images/ai-mail-assistant-dashboard-de.png"><img src="docs/images/ai-mail-assistant-dashboard-de.png" alt="Posteingangsübersicht mit Absender- und AI-Filtern, Wichtigkeitssortierung, AI-Werten und gruppierten Nachrichtenaktionen"></a><br>
      <sub>Posteingangsübersicht mit Filtern, Wichtigkeitssortierung, AI-Werten und gruppierten Aktionen.</sub>
    </td>
    <td width="50%">
      <a href="docs/images/ai-mail-assistant-summary-de.png"><img src="docs/images/ai-mail-assistant-summary-de.png" alt="Einzelmail-Assistent mit Markdown-formatierter E-Mail-Zusammenfassung"></a><br>
      <sub>Einzelmail-Assistent mit einer gut lesbaren Markdown-Zusammenfassung.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <a href="docs/images/ai-mail-assistant-chat-de.png"><img src="docs/images/ai-mail-assistant-chat-de.png" alt="E-Mail-bezogener AI Chat mit Nachrichten des Nutzers und des Assistenten"></a><br>
      <sub>E-Mail-bezogener AI Chat mit erhaltenem Gesprächsverlauf.</sub>
    </td>
    <td width="50%">
      <a href="docs/images/ai-mail-assistant-reply-refinement-de.png"><img src="docs/images/ai-mail-assistant-reply-refinement-de.png" alt="AI-generierter Antwortentwurf mit bearbeitbarem Änderungswunsch"></a><br>
      <sub>AI-generierter Antwortentwurf mit bearbeitbarem Änderungswunsch.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <a href="docs/images/ai-mail-assistant-reply-result-de.png"><img src="docs/images/ai-mail-assistant-reply-result-de.png" alt="Aktualisierter AI-Antwortentwurf zum Öffnen in Thunderbird"></a><br>
      <sub>Aktualisierter Antwortentwurf zum Öffnen in Thunderbird.</sub>
    </td>
    <td width="50%">
      <a href="docs/images/ai-mail-assistant-provider-help-de.png"><img src="docs/images/ai-mail-assistant-provider-help-de.png" alt="Integrierte Checkliste zum Einrichten eines Claude-API-Schlüssels"></a><br>
      <sub>Integrierte Anbieterhilfe mit Links zur vollständigen Dokumentation.</sub>
    </td>
  </tr>
</table>

## Umfang von Release 3.13.2

Der Posteingangs-Chat verwendet bei der Suche, bei E-Mail-Aktionen und bei
AI-Antworten dieselbe Prüfung der Nachrichtenidentität. Dadurch entfallen
zwei doppelte Thunderbird-Kompatibilitätswarnungen bei der lokalen Paketprüfung.

## Umfang von Release 3.13.1

Die Übersicht öffnet die technische Löschdiagnose automatisch, wenn beim
Löschen ein Fehler auftritt oder ausgewählte Nachrichten übrig bleiben. Nach
einem erfolgreichen Löschvorgang ohne technischen Fehler bleibt die Diagnose
eingeklappt und kann manuell geöffnet werden.

## Umfang von Release 3.13.0

Öffne den **Posteingangs-Chat** in der Posteingangsübersicht, um über alle
Konten hinweg zu suchen. Die Suche findet auch gelesene E-Mails und Treffer
jenseits des Anzeigelimits. Nach Prüfung und **An AI senden** kann der Chat bis
zu fünf geprüfte Auszüge an den eingerichteten Anbieter senden. Antworten
verweisen auf die Originalnachrichten.

Die Analyse in der Übersicht kann jetzt optionale Themenhinweise lokal
speichern. Passende Hinweise helfen, Treffer früher und ähnliche
Formulierungen zu finden. Die lokale Suche funktioniert direkt nach der
Installation. **Gespeicherte Suchhinweise löschen** entfernt die Hinweise.
Bewertungen und Korrekturen bleiben dabei erhalten.

## Umfang von Release 3.12.1

Die Einstellungen laden den gespeicherten Anbieter, bevor **API-Verbindung
testen** verfügbar ist. Ein erfolgreicher Test speichert die Anbieterkonfiguration
der getesteten Anfrage. Änderungen am Anbieter während des Tests bleiben als
ungespeicherte Änderungen im Formular erhalten.

## Umfang von Release 3.12.0

Der separat verteilte `-local-ai`-Build kann einen individuellen AI-Server über
HTTP erreichen, wenn die URL eine private IP- oder Loopback-Adresse enthält.
Wählen Sie in den Einstellungen **Individueller Endpunkt**, geben Sie URL und
Modell ein und testen Sie die Verbindung. HTTP überträgt ausgewählte E-Mail-Inhalte
und einen eingetragenen API-Schlüssel unverschlüsselt. Der Build für Thunderbird
Add-ons benötigt eine direkte HTTPS-URL.

## Umfang von Release 3.11.1

Individuelle AI-Endpunkte benötigen jetzt eine direkte HTTPS-URL, auch auf
dem eigenen Rechner oder im privaten Netzwerk. Bisherige HTTP-Einstellungen
bleiben zur Bearbeitung sichtbar. Wenn Ihr Server nur HTTP anbietet, richten
Sie TLS am Server oder an einem Reverse Proxy ein. Tragen Sie anschließend
die HTTPS-URL in den Einstellungen ein und wählen Sie **API-Verbindung testen**.

## Umfang von Release 3.11.0

Unter **Maximale Nachrichten insgesamt** lässt sich einstellen, wie viele
Nachrichten die Posteingangsübersicht kontenübergreifend anzeigt. Das Dashboard
speichert das Limit automatisch im Thunderbird-Profil. Der Standardwert ist 50.
Das Limit gilt auch für kontenübergreifende AI-Sortierungen.

## Umfang von Release 3.10.0

Release 3.10.0 hält die Aktionen für ausgewählte Dashboard-Nachrichten
erreichbar, wenn beide vollständigen Sammelaktionsleisten außerhalb des
sichtbaren Bereichs liegen. Ein kompakter schwebender Stapel zeigt die aktuelle
Auswahlanzahl und dieselben fünf Aktionen zum Analysieren, Neubewerten,
Gelesen-Markieren, Archivieren und Löschen mit übereinstimmenden Symbolen,
Farben, Deaktivierungszuständen und lokalisierten Tooltips bei Hover oder
Tastaturfokus. Die schwebenden Aktionen bleiben ohne Auswahl oder bei sichtbarer
vollständiger Aktionsleiste ausgeblendet.

## Umfang von Release 3.9.0

Release 3.9.0 ergänzt eine dritte Startoption für einzelne Nachrichten: ein
dauerhaft geöffnetes kompaktes Fenster, das beim Arbeiten in Thunderbird offen
bleibt und nur über seine Schließen-Schaltfläche oder die nativen Fenster-
Steuerelemente geschlossen wird. Das ursprüngliche schlanke Overlay bleibt die
Vorgabe; der eigene Thunderbird-Tab bleibt ebenfalls verfügbar. Kompakte
Schaltflächen in jeder Ansicht öffnen die jeweils anderen beiden Modi, ohne die
gespeicherte Vorgabe zu ändern. Das letzte AI-Ergebnis und abgeschlossene Chat-
Beiträge bleiben pro Nachricht für die aktuelle Thunderbird-Sitzung erhalten,
sodass Schließen, erneutes Öffnen und Ansichtswechsel sie nicht verwerfen.

## Umfang von Release 3.8.1

Release 3.8.1 behält das kompakte Overlay als Standard für den Einzelmail-
Assistenten bei und macht die Rückkehr zu diesem Standard einfacher. Ist der
Assistent in einem eigenen Thunderbird-Tab geöffnet, speichert die gut sichtbare
Aktion **Kompaktes Overlay als Standard verwenden** die Overlay-Einstellung
sofort und bestätigt die Änderung direkt. Der nächste Start über die
Nachrichten-Symbolleiste öffnet dann das kompakte Overlay, ohne Umweg über die
Einstellungen.

## Umfang von Release 3.8.0

Release 3.8.0 hält die Einstellungsaktionen auch auf der gewachsenen
Konfigurationsseite griffbereit. Übereinstimmende Aktionsleisten stehen jetzt
über und unter dem Formular; bei ungespeicherten Änderungen erscheint zusätzlich
die überarbeitete schwebende Aktion **Einstellungen speichern**. Ein erfolgreicher
API-Verbindungstest speichert die exakt getestete Anbieterkonfiguration
automatisch. Die schwebende Aktion bestätigt den Erfolg kurz, während das
Formular nach einem fehlgeschlagenen Test oder Speichervorgang sichtbar
ungespeichert bleibt. Die Nach-oben-Aktionen in Dashboard und Einzelmail-Ansicht
verwenden dieselbe verfeinerte Darstellung.

## Umfang von Release 3.7.0

Release 3.7.0 merkt sich die zuletzt über `+` oder `−` gewählte Höhe einer
Dashboard-Vorschau. Beide Steuerelemente ändern die ausgewählte Vorschau in
Vier-Zeilen-Schritten innerhalb des Bereichs von 1–20 Zeilen und speichern die
Höhe als Vorgabe für die nächste Vorschau – auch über einen Thunderbird-Neustart
hinweg. Bereits geöffnete Vorschauen behalten ihre unabhängige Höhe.

## Umfang von Release 3.6.1

Release 3.6.1 führte Unterstützung für individuelle HTTP-Endpunkte in privaten
Netzen ein. Seit Release 3.11.1 benötigen diese Endpunkte HTTPS.

## Umfang von Release 3.6.0

Release 3.6.0 ergänzt im Dashboard unter **Zeitraum und Absender** die optionale
Auswahl **Gelesene Nachrichten einbeziehen**. Standard bleibt ausschließlich
ungelesen. Nach dem Aktivieren fragt das Add-on gelesene und ungelesene
Posteingangs-Kopfzeilen neu ab, behält die Auswahl für die aktuelle
Thunderbird-Sitzung und nennt den erweiterten Bestand in der Filterübersicht.
Gelesene Zeilen verwenden normale Betreffschrift und bieten **Als ungelesen
markieren** an.

## Umfang von Release 3.5.7

Release 3.5.7 stellt die Auswahlfläche über die volle Höhe jeder
Dashboard-Nachricht wieder her. Ein Klick auf freie Bereiche der Nachrichtenkachel
wählt die Nachricht wieder aus oder ab, während Aktionsschaltflächen und die
optionalen Steuerelemente der Nachrichtenvorschau unabhängig bleiben. Dieses
Patch-Release wird über Thunderbird Add-ons verteilt und erzeugt keinen neuen
nativen Installer.

## Umfang von Release 3.5.6

Release 3.5.6 macht die Lesestatus-Aktion im Einzelmail-Arbeitsbereich umkehrbar.
Eine ungelesene Nachricht zeigt die grüne Aktion **Als gelesen markieren**; eine
gelesene Nachricht zeigt stattdessen die bernsteinfarbene Aktion **Als ungelesen
markieren**. Nach beiden Aktionen werden Thunderbirds tatsächlicher
Nachrichtenstatus, Detailanzeige, Beschriftung, Symbol, zugängliche Beschreibung
und Farbe gemeinsam aktualisiert, ohne den Arbeitsbereich neu zu öffnen.

Die eingeklappte Dashboard-Ansicht bleibt ebenfalls auf einen Blick
verständlich. Die Ergebniszeile nennt nun die getrennte oder kombinierte
Kontenansicht und hebt die aktive Sortierung hervor. Die kontextbezogene
Filteranzeige nennt nur aktive Absender-, Datums-, AI-Status- und Mindestwertfilter
zusammen mit der Zurücksetzen-Aktion. Diese Eingrenzungen gelten weiterhin nur
für die aktuelle Thunderbird-Sitzung. Die globale Anzeige und die Kontenüberschrift
vergleichen nun einheitlich die sichtbaren Zeilen mit dem vollständigen ungelesenen
Ausgangsbestand, zum Beispiel `Angezeigt: 4 von 15`.

## Funktionen

- Zusammenfassung des tatsächlichen Nachrichtentexts aus dem dekodierten MIME-Baum mit sicherer Markdown-Formatierung
- iterativer Antworteditor mit AI-Überarbeitung, direkter Textbearbeitung und Übergabe an einen neuen Thunderbird-Antwortentwurf
- persistente Antwortoptionen für Originalzitat, „Allen antworten“ und erneutes Anhängen der ursprünglichen Dateien
- kombinierte Wichtigkeits-, Spam- und Risiko-Bewertung einzelner E-Mails mit korrigierbaren Prozentwerten
- Übersetzung nach Deutsch, Englisch, Französisch oder Spanisch
- Extraktion von Kontakten, Terminen, Beträgen, Referenzen und Aufgaben
- unabhängiger Risikowert für Phishing, Betrug, gefährliche Inhalte, potenziell Rechtswidriges und sonst unerwünschte Kontakte
- lokale Suche nach ähnlichen Nachrichten im aktuellen Ordner
- nachrichtenbezogener AI Chat
- frei wählbarer AI-Anbieter mit OpenAI, Claude (Anthropic), Mistral, DeepSeek oder einem individuellen HTTPS-Endpunkt mit OpenAI-Chat-, OpenAI-Responses- oder Anthropic-Messages-kompatiblem Protokoll
- lokale Ergebnisablage mit Verwaltung unter **Einstellungen** und Zwischenablage-Aktion
- lokale, tokenbasierte Schätzung der bisherigen OpenAI-API-Kosten mit transparentem Preisstand
- eigenes globales Posteingangs-Dashboard mit vollständiger Header-Paginierung, ungelesenem Standardbestand und sitzungsgebundener Option für gelesene Nachrichten, einer übersichtlich gruppierten und dauerhaft ein-/ausklappbaren Ansichtskonfiguration, stabiler Tab-Ansicht, umschaltbarer Konto- oder kombinierter Ansicht, kontenübergreifender Score-Sortierung, sitzungsgebundenem durchsuchbarem Absender- und Datumsfilter, nur bei aktiven Filtern eingeblendeter Filteranzahl mit Zurücksetzen-Aktion, getrennt gespeicherten Limits pro Konto (1–50 Nachrichten) und insgesamt (standardmäßig 50), Einzelauswahl, Mehrfachlöschen, identischen Bulk-Aktionen ober- und unterhalb der Nachrichten sowie globaler oder nur für eine angeklickte E-Mail geladener lokaler Inhaltsvorschau
- standardmäßig Luna-basierte Bulk-Auswertung noch nicht bewerteter ausgewählter Dashboard-Nachrichten mit Wichtigkeit, Spam-Wahrscheinlichkeit und Risikowert von 0–100 %, sitzungsgebundenen Score-Filtern, Score-Sortierungen und ausdrücklicher Neu-Bewertung
- lokale, begrenzte Spam-Vorprüfung mit Absenderhäufigkeit der letzten 30/90 Tage und insgesamt sowie strukturellen Newsletter-/Massenversand-Signalen
- leicht korrigierbare Scores mit separatem, löschunabhängigem Lernarchiv, getrennten Gründen für Wichtigkeit, Spam und Risiko sowie manueller Referenzverwaltung unter **Einstellungen**
- direkte Dashboard-Aktionen für die bestehende Zusammenfassung, den interaktiven Antworteditor und den nachrichtenbezogenen AI Chat
- dieselben farbcodierten AI- und E-Mail-Aktionsgruppen in der Einzelmail-Ansicht: Zusammenfassen, Antwort, Chat, Werte korrigieren, als gelesen markieren, PDF-Export, Archivieren und Löschen
- sichere Antwortübergabe mit bevorzugter Thunderbird-Identität: eine exakt unter An/CC/BCC gefundene eigene Adresse hat Vorrang, andernfalls wird die Standardidentität des ursprünglichen Kontos verwendet
- optionale Übergabe einer einzelnen Dashboard-Mail an PDF Archiver for Thunderbird; fehlt eine kompatible Installation, führt ein lokalisierter Dialog zur offiziellen GitHub-Seite
- klar getrennte AI-Aktionen, Leseoptionen und E-Mail-Aktionen mit Icons; Leseoptionen öffnen die Originalmail in einem neuen Thunderbird-Tab, blenden bei ausgeschalteter globaler Vorschau nur den angeklickten Inhalt ein oder markieren die Mail als gelesen
- noch nicht bewertete Einzelmails lassen sich direkt in ihrer AI-Aktionsspalte über denselben geschützten Scoring-Ablauf wie die Bulk-Auswertung analysieren; danach ersetzt **Werte korrigieren** diese Schaltfläche, während das Kontextmenü zusätzlich eine bestätigte Neu-Analyse anbietet
- jede sichtbare Einzelvorschau lässt sich unabhängig über `+` und `−` in Vier-Zeilen-Schritten innerhalb von 1–20 Zeilen anpassen; die zuletzt gewählte Höhe wird dauerhaft als Vorgabe für die nächste Vorschau gespeichert, während Schließen und Öffnen der Originalmail weiter verfügbar bleiben
- dieselben Einzelmail-Aktionen über ein Rechtsklick-Kontextmenü auf der gesamten Dashboard-Zeile; direkt sichtbare Gruppenüberschriften sind Standard, gruppierte Untermenüs lassen sich im Kontextmenü dauerhaft auswählen
- vollständig deutsch- oder englischsprachige Oberfläche mit expliziter Sprachauswahl
- getrennt wählbarer Start des globalen Dashboards und der Einzelmail-Ansicht als kompaktes Overlay oder dauerhafter Thunderbird-Tab; die Einzelmail-Ansicht besitzt zusätzlich eine Vollbild-Schaltfläche
- gemeinsamer schwebender „Nach oben“-Button in Dashboard und Einzelmail-Ansicht, sobald die jeweilige Ansicht nach unten gescrollt wurde
- wecksichere Toolbar-Steuerung ohne statische Popup-Rückfallebene: jeder Klick aktiviert zuerst den Hintergrundprozess und liest danach die dauerhaft gespeicherte Öffnungseinstellung
- automatische Bereinigung alter Dashboard-Tabs beim ersten Öffnen nach Installation oder Update, damit kein von Thunderbird wiederhergestelltes Fallback-Dokument fokussiert wird
- kopierbare, inhaltsfreie Support-Diagnose mit Dashboard-Start und den letzten Hintergrund-/UI-Aktionsgrenzen; ein Vorgang ohne Abschluss zeigt die wahrscheinliche Blockadestelle
- geprüfte Verteilung über Thunderbird Add-ons sowie ein eigenständiges XPI

## AI-Anbieter und Modelle

OpenAI bleibt der Standardanbieter und nutzt wie bisher die Responses API mit
`store: false`. Claude verwendet die Anthropic Messages API, Mistral und
DeepSeek verwenden ihre OpenAI-kompatiblen Chat-Completions-APIs. Für Claude
ist ein separater Anthropic API-Schlüssel erforderlich; eine Anmeldung oder ein
Abonnement in der Claude-App beziehungsweise in Claude Code kann nicht als
API-Zugang des Add-ons wiederverwendet werden.

DeepSeek V4 aktiviert seinen Denkmodus standardmäßig. Das Add-on setzt ihn
explizit auf `disabled`, weil die vorhandenen E-Mail-Funktionen nur den finalen
Text verarbeiten und begrenzte Ausgabelimits verwenden.

Individuelle Endpunkte müssen OpenAI Chat, OpenAI Responses oder Anthropic
Messages unterstützen. Wählen Sie je nach Dienst Bearer, `x-api-key` oder keine
Authentifizierung. Der Build für Thunderbird Add-ons benötigt eine direkte
HTTPS-URL. Der separat verteilte `-local-ai`-Build erlaubt auch direkte
HTTP-Verbindungen zu privaten IP- und Loopback-Adressen.

Das bevorzugte Modell wird pro AI-Funktion und Anbieter eingestellt.
**Automatisch** wählt die schnelle, ausgewogene oder qualitätsorientierte
Vorgabe des aktuellen Anbieters. Bei OpenAI entsprechen diese Rollen:

- `gpt-5.6-luna` für die kostensensitive Bulk-Auswertung
- `gpt-5.6-terra` für das Scoring einer einzelnen E-Mail
- `gpt-5.6-sol` für Zusammenfassungen, Antwortvorschläge und AI Chat

Kategorisierung, bisherige Wichtigkeits- und Spam-Analyse, Übersetzung, Extraktion und Textverbesserung besitzen ebenfalls eine eigene Modellauswahl. Jede vom gewählten Anbieter unterstützte Modell-ID kann manuell eingetragen werden. Bulk-Aufrufe verarbeiten höchstens acht Nachrichten pro API-Aufruf bei maximal zwei parallelen Aufrufen.

Der **Spam-Wert** bewertet typische unerwünschte Massen-, Werbe- oder Streunachrichten. Der davon unabhängige **Risikowert** bewertet Signale für Phishing oder Social Engineering, Betrugsversuche, verdächtige Links oder Anhänge, Drohungen, möglicherweise rechtswidrige Angebote und unerwünschte Kontaktaufnahme. Er ist eine AI-Einschätzung und weder technischer Malwaretest noch rechtliches Urteil.

Vor Einzel- und Bulk-Scorings zählt das Add-on lokal E-Mails mit derselben vollständigen Absenderadresse. Die Abfrage endet spätestens nach 1.000 Treffern, wird zehn Minuten im Arbeitsspeicher zwischengespeichert und erfasst zusätzlich List-Unsubscribe/List-ID, Bulk-Header, automatisierte Absender, Abmeldesprache und Kampagnenlinks als Signalnamen. Häufigkeit erhöht die Spam-Vermutung, gilt für sich allein aber nicht als Beweis, weil legitime Transaktions- und Systemmails ebenfalls häufig eintreffen können. Klare Newsletter werden auf einer ausdrücklich kalibrierten Spam-Skala höher eingestuft; gespeicherte Korrekturen für denselben Absender haben Vorrang vor der lokalen Untergrenze.

Temporäre Netzwerkfehler, Zeitüberschreitungen, Anfragelimits und vorübergehende Anbieterfehler werden mit begrenzten Wartezeiten automatisch bis zu zweimal wiederholt. Ein `Retry-After`-Hinweis wird bis zu zehn Sekunden berücksichtigt. Fehlerhafte oder unberechtigte API-Schlüssel, ausgeschöpftes Guthaben und dauerhafte Clientfehler werden ohne nutzlose Wiederholung eindeutig gemeldet. Thunderbird-Verbindungsfehler werden nur dann wiederholt, wenn Thunderbird bestätigt, dass die Nachricht den Hintergrundprozess nicht erreicht hat.

## Dashboard-Archivierung

**Archivieren** und **Ausgewählte archivieren** verwenden Thunderbirds native Archivfunktion. Dadurch gelten für jede Nachricht die Archiveinstellungen ihres Kontos und ihrer Identität; das Add-on errät keine lokalisierten Ordnernamen und verschiebt Nachrichten unterschiedlicher Konten nicht versehentlich in dasselbe Archiv. Damit das Ziel `Archiv/<Sendejahr>` entsteht, muss unter **Konten-Einstellungen → Kopien & Ordner → Nachrichtenarchiv → Archivoptionen** für die jeweilige Identität **Jährliche archivierte Ordner** ausgewählt sein. Konten wie Gmail können serverseitig ein anderes Archivmodell vorgeben.

Unter **Einstellungen → Thunderbird-Archivierung** zeigt **Archivordner prüfen** für jedes unterstützte Konto ausschließlich die Ordner an, die Thunderbird selbst als Archiv kennzeichnet, außerdem vorhandene direkte Jahresordner und die gemeldete Fähigkeit, Unterordner anzulegen. Die Prüfung verändert keine E-Mails, Ordner oder Kontoeinstellungen. Thunderbird stellt MailExtensions keinen Deep-Link zu den geschützten Konten-Einstellungen und keinen Lesezugriff auf die Auswahl **Jährliche archivierte Ordner** bereit. Der Abschnitt nennt deshalb den exakten manuellen Menüpfad und öffnet über **Thunderbird-Hilfe öffnen** die offizielle Anleitung im Standardbrowser.

## Datenschutz

Bei AI-Aktionen werden Betreff, Absender, Nachrichtentext und Namen erkannter Anhänge direkt von Thunderbird an den ausgewählten Anbieter oder individuellen Endpunkt gesendet. Beim Verbessern eines Antwortentwurfs werden außerdem der aktuelle Entwurf und die letzten Änderungswünsche übertragen. Die normale Dashboard-Bulk-Auswertung überträgt ausschließlich explizit ausgewählte Nachrichten ohne vorhandenen Dashboard-Score; bereits bewertete Nachrichten werden ohne API-Aufruf übersprungen. Nur **Auswahl neu bewerten** sendet sie nach einer Bestätigung erneut. Nicht korrigierte AI-Scores speichern lokal ausschließlich eine stabile Nachrichtenidentität aus Konto und RFC Message-ID, Prozentwerte, Anbieter, Modell und Analysezeitpunkt. Bei einer Dashboard-Korrektur kommen die getrennten Kategorien und Freitexte für Wichtigkeit, Spam und Risiko hinzu, damit sie beim erneuten Öffnen vorausgewählt werden können. Fehlt die RFC Message-ID, werden Konto, Datum, Absender, Betreff und Größe als Ersatzidentität verwendet. Höchstens 1.000 dieser Score-Datensätze bleiben erhalten. Vor Version 2.6.0 gespeicherte Zwei-Werte-Datensätze bleiben erhalten und zeigen den Risikowert als **noch nicht bewertet**. Sie werden nicht automatisch erneut an einen AI-Anbieter gesendet; eine ausdrückliche Neu-Bewertung oder manuelle Korrektur ergänzt den dritten Wert.

Beim Scoring werden außerdem ausschließlich die aggregierten Ergebnisse der lokalen Spam-Vorprüfung an den ausgewählten Anbieter gesendet: Trefferzahlen für denselben Absender insgesamt und in den letzten 30/90 Tagen, die Anzahl vorhandener Junk-Markierungen, erkannte Signalnamen und die daraus berechnete konservative Spam-Untergrenze. Inhalte anderer Nachrichten, rohe MIME-Header und URLs werden dafür nicht übertragen. Die Absenderstatistik wird nicht dauerhaft gespeichert; ihr Arbeitsspeicher-Cache verfällt nach zehn Minuten.

Bei einem als temporär erkannten Fehler kann derselbe AI-Inhalt innerhalb einer Benutzeraktion bis zu drei Mal an den Anbieter gesendet werden. Ein bereits vom Server angenommener, aber lokal nicht mehr bestätigter Versuch kann dadurch zusätzliche API-Kosten verursachen; die lokale Statistik zählt deshalb die tatsächlich gestarteten API-Versuche. Input-, Cache- und Output-Text-Tokens werden nach Anbieter und Modell lokal summiert. Die USD-Schätzung bepreist derzeit nur OpenAI-Modelle mit fest ausgewiesenem Preisstand; Aufrufe von Claude, Mistral, DeepSeek und individuellen Endpunkten werden gezählt, aber nicht bepreist. Scoring-Korrekturen werden unter ihrer stabilen Nachrichtenidentität aktualisiert statt dupliziert.

Eine ausdrücklich gespeicherte Bewertung wird zusätzlich in einem separaten lokalen Lernarchiv gespeichert: höchstens 250 Datensätze mit einem auf 6.000 Zeichen begrenzten E-Mail-Auszug, Anhangnamen, ursprünglichen und korrigierten Werten sowie getrennten Kategorien und Freitextbegründungen für Wichtigkeit, Spam und Risiko. Normale Thunderbird-Löschvorgänge verändern dieses Archiv nicht. Bei einer späteren Einzel- oder Bulk-Auswertung werden höchstens fünf nach Absender und Betreff priorisierte Korrekturen als nicht vertrauenswürdige Kalibrierungsbeispiele an den ausgewählten Anbieter gesendet. Das ist kontextbezogenes Lernen durch Beispiele und kein dauerhaftes Modell-Fine-Tuning. Ältere Referenzen ohne Risikowert bleiben lesbar; ihr Risikofeld ist bis zur manuellen Bearbeitung leer. Unter **Einstellungen** lassen sich alle Referenzen einsehen, manuell neu bewerten und entfernen. Die Suche nach ähnlichen Nachrichten und die optionale Dashboard-Inhaltsvorschau laufen ausschließlich lokal. Eine automatische E-Mail-Analyse beim Öffnen findet nicht statt.

Der API-Schlüssel und gespeicherte Ergebnisse liegen im lokalen Extension-Speicher des Thunderbird-Profils. Benutzer sollten ihr Thunderbird-Profil und Betriebssystemkonto deshalb wie andere lokale Zugangsdaten schützen.

## Über Thunderbird Add-ons installieren (empfohlen)

1. In Thunderbird **Menü → Add-ons und Themes** öffnen.
2. **Erweiterungen** auswählen, nach `AI Mail Assistant` suchen und
   **Installieren** wählen.
3. Die angeforderten Thunderbird-Berechtigungen prüfen und akzeptieren.
4. Die Add-on-Einstellungen öffnen, einen AI-Anbieter auswählen, dessen
   API-Schlüssel eintragen, die Verbindung testen und speichern.

Damit wird die geprüfte XPI direkt installiert; ein Windows- oder macOS-Installer
ist nicht erforderlich. Thunderbird verwaltet freigegebene Store-Updates, sofern
automatische Add-on-Updates nicht deaktiviert wurden. Dieselbe Version ist auf der
[offiziellen Thunderbird-Add-ons-Seite](https://addons.thunderbird.net/de/thunderbird/addon/ai-mail-assistant/)
verfügbar.

## Bestehende Installer- oder Dateiinstallation

Native Windows- und macOS-Installer werden nicht mehr veröffentlicht. Eine
bestehende Installation über Installer oder XPI mit der dauerhaften
Erweiterungs-ID `thunderbird-ai@felicitas-wisdom.com` kann eine neuere, bei
Thunderbird Add-ons freigegebene Version ohne Deinstallation erhalten.
Automatische Add-on-Updates müssen aktiviert bleiben; alternativ kann unter
**Add-ons und Themes → Zahnrad → Nach Updates suchen** geprüft werden. Ein alter
privater Build mit der ID `thunderbird-ai@example.com` muss einmal entfernt
werden, bevor die gelistete Erweiterung installiert wird.

## Entwicklung und Tests

Voraussetzungen: Node.js 20+ sowie PowerShell 5.1+ oder Bash mit `zip` und
`unzip`.

```powershell
npm test

# Nur die XPI bauen
powershell -NoProfile -ExecutionPolicy Bypass -File .\build-addon.ps1
```

Unter Linux, macOS oder Windows mit WSL:

```bash
./build-addon.sh
./scripts/build-atn-source.sh
```

Release-Artefakte:

- `artifacts/thunderbird-ai-<Version>.xpi`
- `artifacts/thunderbird-ai-<Version>-atn-source.zip`
- stabiler GitHub-Alias `thunderbird-ai.xpi`
- versionierte und stabile SHA-256-Prüfsummenlisten

Build-Anleitung, direkt nutzbare Listing-Texte, Berechtigungserklärungen und
Reviewer-Testschritte stehen in [ATN_SOURCE_BUILD.de.md](ATN_SOURCE_BUILD.de.md) und im
[Thunderbird-Add-ons-Einreichungsblatt](docs/atn-submission.de.md).

Der bestehende Build flacht Dateien aus `thunderbird-ai/` und `common/` in das Root der XPI ab. Dateinamen müssen deshalb repositoryweit eindeutig sein.

## Automatische XPI- und Reviewer-Quellveröffentlichung

Ein Push auf `main` im offiziellen Repository startet den
[Release-Workflow](.github/workflows/release.yml). Nur wenn die Version aus
`thunderbird-ai/manifest.json` noch keine veröffentlichte GitHub Release besitzt,
werden die Prüfungen und Builds ausgeführt:

- Ubuntu führt die vollständige Node-Testsuite aus, baut das XPI und das
  Reviewer-Quellarchiv und prüft die ATN-Warnungsrichtlinie.
- Erst danach werden der Tag `v<Version>`, die als **Latest** markierte GitHub
  Release, das versionierte XPI, der stabile XPI-Alias, das Quellarchiv und die
  SHA-256-Prüfsummen gemeinsam veröffentlicht.

Es sind kein Azure-Konto, keine Codesignatur-Zugangsdaten, keine nativen
Installer, kein Cross-Build und kein manueller Schritt in der GitHub-Oberfläche
erforderlich. GitHub Actions muss für das Repository aktiviert sein; eine
Organisationsrichtlinie darf die im Workflow auf den abschließenden Job
begrenzte Berechtigung `contents: write` nicht blockieren. Der Push einer neuen
Manifest-Version ist bewusst zugleich die externe Veröffentlichungsfreigabe.
Pushes mit unveränderter Version, Pull Requests und Forks veröffentlichen
nichts.

## Manueller Funktionstest

1. In Thunderbirds Hauptsymbolleiste auf **AI Mail Assistant for Thunderbird** klicken. Während des Ladens muss der animierte Ladehinweis sichtbar sein. Danach muss das globale Dashboard die unterstützten Konten standardmäßig getrennt auflisten. **Datum: Neueste zuerst** ist der Standard; die aktuellsten ungelesenen Nachrichten müssen oben stehen, auch wenn ein Konto sehr viele ungelesene Nachrichten enthält. Das Panel **Ansicht** muss beim ersten Start geöffnet und in die vier Bereiche Darstellung/Sortierung, Zeitraum/Absender, Inhaltsvorschau und AI-Filter gegliedert sein. Panel schließen, Dashboard erneut öffnen und den geschlossenen Zustand prüfen; danach wieder öffnen und auch diesen Zustand über ein erneutes Öffnen hinweg prüfen.
2. Auf **Konten kombinieren** umschalten. Standardmäßig zeigt die Liste die neuesten 50 passenden Nachrichten aus allen Konten. Jede Zeile muss ihr Ursprungskonto anzeigen. Bei genügend passenden Nachrichten **Maximale Nachrichten insgesamt** auf 75 setzen und prüfen, dass die Liste 75 Nachrichten zeigt. Thunderbird neu starten und prüfen, dass der Wert erhalten bleibt.
3. Die vier lokalen Sortierungen prüfen (neueste/älteste zuerst und **Beteiligte** A–Z/Z–A). In der getrennten Ansicht **Maximale Nachrichten pro Konto** erst auf 2 und dann auf 15 setzen und die Anzahl je Konto prüfen. Beim Wechsel zur kombinierten Ansicht oder zu einer kontenübergreifenden AI-Sortierung muss wieder der gespeicherte Gesamtwert angezeigt werden.
4. Den Absender-Filter öffnen, **Alle Absender** deaktivieren und einzelne Absender auswählen. Im Suchfeld nacheinander zwei unterschiedliche Absender suchen und jeweils aktivieren. Beide müssen ausgewählt bleiben, obwohl immer nur das aktuelle Suchergebnis sichtbar ist. Nur passende Nachrichten dürfen erscheinen; der Filter muss nach erneutem Öffnen erhalten bleiben.
5. Mit den Kalenderfeldern **Datum von** und **Datum bis** einen inklusiven Bereich einstellen. Außerhalb liegende Nachrichten müssen verschwinden; ein Bis-Datum vor dem Von-Datum muss abgewiesen werden. Danach **Gelesene Nachrichten einbeziehen** aktivieren: Gelesene und ungelesene Posteingangs-Mails müssen neu geladen werden, gelesene Betreffe normale Schrift verwenden und **Als ungelesen markieren** anbieten. Nach dem Zurücksetzen muss wieder nur der ungelesene Standardbestand erscheinen.
6. **Nachrichteninhalt als Vorschau anzeigen** aktivieren und nacheinander 1 sowie 5 Vorschauzeilen einstellen. Nur die nach Sortierung, Filtern und Mengenbegrenzung sichtbaren Nachrichten dürfen Inhaltsvorschauen laden. Lange Vorschauen müssen innerhalb der Nachricht scrollbar sein.
7. Mehrere Nachrichten einzeln auswählen und anschließend **Alle auswählen** testen. Anzahl, Auswahlzustand und alle vier Bulk-Schaltflächen müssen sich passend aktualisieren.
8. Eine Mischung aus noch nicht bewerteten und bereits bewerteten Nachrichten markieren und **Unbewertete Auswahl analysieren** anklicken. Während der Verarbeitung muss der Ladehinweis mit Animation sichtbar sein. Danach müssen nur die vorher unbewerteten Nachrichten neue Prozentwerte erhalten und die Meldung muss die Anzahl der ohne API-Aufruf übersprungenen Nachrichten nennen. Nur bereits bewertete Nachrichten auswählen und dieselbe Aktion erneut ausführen; es darf keine API-Anfrage erfolgen. Anschließend **Auswahl neu bewerten** anklicken, den Bestätigungsdialog zunächst abbrechen und beim zweiten Versuch bestätigen. Erst dann dürfen vorhandene sichtbare Scores ersetzt werden; gespeicherte Nutzerkorrekturen müssen im Lernarchiv erhalten bleiben.
9. Alle sechs lokalen Score-Sortierungen und die sechs Varianten **über alle Konten** prüfen: Wichtigkeit, Spam-Wahrscheinlichkeit und Risikowert jeweils auf- und absteigend. Die kontenübergreifenden Varianten müssen in der sonst kontogetrennten Ansicht genau eine global sortierte Liste erzeugen. Nicht analysierte Nachrichten müssen hinter analysierten Ergebnissen stehen.
10. Die AI-Filter **Nur analysierte**, **Nur nicht analysierte**, **Wahrscheinlich Spam**, **Wahrscheinlich kein Spam**, **Wahrscheinlich riskant** und **Wahrscheinlich wenig riskant** sowie alle drei Mindestwerte testen. Einstellungen müssen nach erneutem Öffnen erhalten bleiben.
11. An einer analysierten Nachricht **Werte korrigieren** anklicken. Wichtigkeit, Spam und Risiko müssen jeweils einen eigenen Regler, ein synchrones Zahlenfeld, passende Begründungs-Kontrollkästchen und ein eigenes Freitextfeld zeigen. Ohne Änderung muss das Speichern abgewiesen werden.
12. Wichtigkeit, Spam-Wahrscheinlichkeit und Risikowert ändern, für alle drei Werte unterschiedliche Gründe auswählen sowie getrennte Freitexte eingeben und speichern. Die neuen Werte und **Vom Nutzer korrigiert** müssen sofort erscheinen und von Sortierung/Filtern verwendet werden. Dashboard schließen und erneut öffnen; Werte und getrennte Gründe müssen erhalten bleiben und beim erneuten Korrigieren vorausgewählt sein.
13. Die korrigierte Testnachricht löschen. Das separate Lernarchiv darf dadurch nicht verändert werden; eine spätere Bulk-Analyse mit einer ähnlichen Nachricht muss weiterhin erfolgreich laufen.
14. An einer Nachricht **Zusammenfassen** anklicken. Ein eigener Tab muss die vorhandene Einzelmail-Oberfläche öffnen und dort automatisch die Zusammenfassung erstellen.
15. An einer Nachricht **Antwort vorschlagen** anklicken. Der vorhandene interaktive Antworteditor muss in einem eigenen Tab erscheinen.
15a. An einer Nachricht **AI Chat** anklicken. Derselbe nachrichtenbezogene Chat wie in der Einzelmail-Ansicht muss in einem eigenen Tab erscheinen. Ein weiterer Klick für dieselbe Nachricht und denselben AI-Modus muss den vorhandenen Workspace fokussieren, sofern Thunderbird die Tab-Erkennung unterstützt.
16. Bei einer entbehrlichen Testnachricht die direkte Schaltfläche **Löschen** anklicken. Der eingebettete Dialog muss den Inhalt deutlich abdunkeln und einen großen roten Papierkorb-Button sowie einen kleineren grauen Abbrechen-Button mit X-Symbol zeigen. Zunächst abbrechen, danach bestätigen; nur diese Nachricht darf aus der Übersicht verschwinden. Anschließend muss ein prominenter Ergebnisdialog Erfolg oder Fehler zusammen mit der technischen Löschdiagnose anzeigen. Wird das Toolbar-Popup vorher geschlossen, muss dieses noch nicht quittierte Ergebnis beim nächsten Öffnen erneut erscheinen. Ab Thunderbird 137 muss der Hintergrundprozess den Vorgang als rückgängig machbare Benutzeraktion an Thunderbird übergeben.
17. Mehrere entbehrliche Testnachrichten auswählen, **Ausgewählte löschen** anklicken und bestätigen. Nur die ausgewählten Nachrichten dürfen verschwinden. Thunderbird verwendet dabei die Lösch- und Papierkorb-Einstellungen des jeweiligen Kontos. Eine Erfolgsmeldung darf erst erscheinen, nachdem bis zu drei kurz verzögerte Aktualisierungen der ungelesenen Übersicht die Nachrichten nicht mehr enthalten. Erfolg, Fehler und technische Löschdiagnose dürfen nur im prominenten Ergebnisdialog erscheinen und den normalen Dashboard-Status nicht dauerhaft ersetzen. Für zusätzliche Hintergrundprotokolle: **Add-ons und Themes → Zahnrad → Add-ons debuggen → AI Mail Assistant for Thunderbird → Untersuchen** öffnen und im Drei-Punkte-Menü **Log nicht leeren** aktivieren. Die Einträge `Submitting dashboard delete request` und die anschließende Abschluss- oder Fehlermeldung enthalten Version, Aufrufmodus und Anzahlen, aber keine E-Mail-Inhalte oder internen Nachrichtenkennungen.
18. Eine E-Mail öffnen und den nachrichtenbezogenen **AI Assistant**-Button anklicken. Statt des Dashboards muss die Einzelmail-Oberfläche mit getrennten Spalten **AI-Aktionen** und **E-Mail-Aktionen** erscheinen. Die E-Mail-Aktionen müssen dieselben Farben und Funktionen wie das Dashboard verwenden: grün für **Als gelesen markieren**, grau für **Als PDF exportieren** und **Archivieren**, rot für **Löschen**. **Werte korrigieren** muss violett dargestellt werden.
19. Eine reine Text-E-Mail und eine HTML-E-Mail öffnen und jeweils **Zusammenfassen** ausführen.
20. **Antwort vorschlagen** ausführen; ein eigener Thunderbird-Tab muss den ersten, direkt bearbeitbaren Entwurf anzeigen. Bei langem Inhalt muss nur der mittlere Arbeitsbereich scrollen, während **Antwort kopieren** und **In Thunderbird vorbereiten** dauerhaft sichtbar bleiben.
21. Einen Änderungswunsch eingeben und **Entwurf verbessern** anklicken. Der bisherige Chat muss sichtbar bleiben und der aktuelle Entwurf aktualisiert werden.
22. Die drei Antwortoptionen in ihren Standardwerten prüfen: Originalnachricht und **Allen antworten** aktiviert, ursprüngliche Anhänge deaktiviert.
23. Den Entwurf zusätzlich von Hand ändern und **In Thunderbird vorbereiten** anklicken. Der neue Antwortentwurf muss an alle Teilnehmer adressiert sein, den AI-Text vor dem nativen Thunderbird-Zitat enthalten und keine ursprünglichen Anhänge besitzen. Als Absenderidentität muss möglichst die konfigurierte eigene Adresse gewählt sein, an welche die Ursprungsmail adressiert war; ohne exakte Empfängerübereinstimmung muss die Standardidentität des Ursprungskontos verwendet werden.
24. Den Antworteditor erneut öffnen, alle drei Optionen umschalten und wieder vorbereiten. Der Entwurf muss nur an den Absender gehen, kein Originalzitat enthalten und alle ursprünglichen Anhänge besitzen. Beim nächsten Öffnen müssen diese Werte vorausgewählt bleiben.
25. Bei einem Compose-Fehler muss der aktuelle Text stattdessen in die Zwischenablage kopiert werden.
26. **Werte korrigieren** ausführen. Das Einzelmail-Popup darf keine schnellen Schaltflächen für **Kategorisieren**, **Wichtigkeit prüfen** oder **API testen** mehr zeigen. Terra muss standardmäßig neue Wichtigkeits-, Spam- und Risikowerte liefern. Alle drei Werte ändern, getrennte Gründe auswählen, je einen Freitext eingeben und die Referenz speichern. Beim erneuten Scoring derselben E-Mail müssen die archivierten Werte und Gründe vorausgewählt und für die neue Bewertung berücksichtigt werden.
27. **Ähnliche finden** prüfen; diese Aktion benötigt keinen externen AI-Aufruf.
28. Beide **AI Chat**-Schaltflächen testen, Ergebnisse kopieren und lokal speichern.
29. Unter **Einstellungen** nacheinander OpenAI, Claude, Mistral, DeepSeek und **Individueller Endpunkt** auswählen. Die integrierten Endpunkt-URLs müssen schreibgeschützt sein, Anbieterwechsel müssen noch nicht gespeicherte Schlüssel und Modelle getrennt behalten und OpenAI muss bei einer bestehenden Installation die bisherigen Werte übernehmen. Mit einem DeepSeek-Testschlüssel muss **API-Verbindung testen** sichtbaren Antworttext statt einer Leerausgabe liefern. Für den individuellen Endpunkt eine direkte HTTPS-URL, Protokoll und Authentifizierung eintragen. Beim Testen muss Thunderbird nur Zugriff auf den exakten Host anfordern. HTTP-URLs müssen vor der Berechtigungsanfrage abgewiesen werden. Eine Umleitung muss einen Konfigurationsfehler anzeigen. Danach die Modellauswahl für Bulk, Einzelmail-Scoring, Zusammenfassen, Antwortvorschlag, AI Chat und jede weitere AI-Funktion prüfen. Jede Bezeichnung und das zugehörige Eingabefeld müssen unmittelbar zusammen in einer eigenen klar abgegrenzten Karte stehen. **Automatisch** muss je Anbieter die passende schnelle, ausgewogene oder qualitätsorientierte Vorgabe verwenden und jede Modell-ID muss sich unabhängig ändern und speichern lassen.
30. Im **Archiv der Scoring-Referenzen** die gespeicherte Testmail öffnen, alle drei Werte und getrennten Gründe prüfen, manuell neu bewerten und speichern. Eine vor Version 2.6.0 gespeicherte Referenz muss mit leerem Risikofeld lesbar bleiben und sich nach Eingabe des Risikowerts speichern lassen. Danach die Referenz entfernen; die Thunderbird-E-Mail darf dabei nicht gelöscht oder verändert werden.
31. Die Oberflächensprache auf **English** umstellen und globales Dashboard, Einzelmail-Popup, Antworteditor, Einstellungen und Hilfe prüfen. Danach zurück auf **Deutsch** wechseln. Alle sichtbaren Texte und Meldungen müssen der Auswahl folgen.
32. In den **Einstellungen** darf kein Abschnitt für automatische E-Mail-Verarbeitung mehr erscheinen. Einen erfolgreichen API-Test oder eine andere AI-Aktion ausführen und anschließend die Nutzungsstatistiken aktualisieren. **Geschätzte API-Kosten** müssen als lokalisierter USD-Wert erscheinen und der Hinweis muss Beginn der Tokenaufzeichnung, Preisstand sowie Einschränkungen nennen.
33. Den API-Verbindungstest nur einmal anklicken. Bei einem kurzzeitigen Verbindungsproblem muss die Oberfläche im Ladezustand bleiben, während das Add-on selbstständig erneut versucht. Erst nach allen erfolglosen Versuchen darf eine konkrete Netzwerk-, Zeitlimit-, Rate-Limit-, Server-, Schlüssel- oder Guthabenmeldung erscheinen.
34. Eine Scoring-Korrektur nur einmal speichern. Ein kurzzeitiger Thunderbird- oder lokaler Speicherfehler muss intern erneut versucht werden; die Referenz darf höchstens einmal unter ihrer stabilen Nachrichtenidentität im Archiv erscheinen.
35. Im Dashboard mehrere Nachrichten auswählen und oben rechts das Vollbildsymbol verwenden. Das Dashboard muss sich als eigener Thunderbird-Tab öffnen, die Auswahl sowie Filter- und Ansichtseinstellungen übernehmen und geöffnet bleiben, bis der Tab geschlossen wird. Die Bulk-Aktionen bleiben in zwei Gruppen; pro Nachricht müssen **AI-Aktionen**, **Leseoptionen** und **E-Mail-Aktionen** in drei klar beschrifteten Spalten mit Icons erscheinen. Bei einer noch nicht bewerteten Nachricht **Mit AI analysieren** verwenden: Nur diese E-Mail muss über den Bulk-Scoring-Ablauf bewertet werden; danach muss die Schaltfläche durch **Werte korrigieren** ersetzt werden. Das Rechtsklick-Kontextmenü derselben bewerteten Nachricht muss zusätzlich **Erneut mit AI analysieren** anbieten und vor dem Ersetzen sichtbarer Werte eine Bestätigung verlangen. Bei ausgeschalteter globaler Vorschau an genau einer Nachricht **Inhaltsvorschau anzeigen** verwenden: Nur diese Nachricht darf ihren lokalen Inhalt laden und die Schaltfläche muss danach für sie verschwinden. In der Vorschau zweimal **+** verwenden und prüfen, dass nur diese E-Mail jeweils vier weitere sichtbare Zeilen erhält; **−** muss vier Zeilen verkleinern. Eine zweite Vorschau muss mit der zuletzt gewählten Höhe starten, während die erste ihre unabhängige Höhe behält. Nach einem Thunderbird-Neustart muss dieselbe Vorgabe weiter gelten. Das kleine Vollbildsymbol muss die Originalmail in einem aktiven Thunderbird-Nachrichtentab anzeigen. **×** muss nur diese Vorschau schließen und die Aktion **Inhaltsvorschau anzeigen** wieder verfügbar machen. Anschließend die gesamte Nachrichtenzeile rechtsklicken und dieselben Aktionen zunächst direkt unter drei Gruppenüberschriften prüfen. Unter **Darstellung des Kontextmenüs** auf **Gruppierte Untermenüs** wechseln, das Menü erneut öffnen und die drei Untermenüs per Hover, Klick und Tastatur prüfen; danach wieder **Titel mit direkten Aktionen** auswählen. Eine einzelne Nachricht über **Als gelesen markieren** bearbeiten; sie muss ohne Rückfrage aus der ungelesenen Ansicht verschwinden. Danach mehrere Nachrichten auswählen und **Ausgewählte als gelesen markieren** verwenden. Erfolgreich geänderte Nachrichten müssen verschwinden, während mögliche Einzelfehler gemeldet werden, ohne die übrigen Änderungen zurückzunehmen.
36. In Thunderbird unter **Konten-Einstellungen → Kopien & Ordner → Nachrichtenarchiv** für die Testkonten jährliche Archivordner konfigurieren. Eine Nachricht aus einem früheren Jahr direkt über **Archivieren** verschieben und prüfen, dass Thunderbird sie im kontobezogenen Ordner `Archiv/<Sendejahr>` ablegt. Danach Nachrichten unterschiedlicher Jahre und Konten auswählen und **Ausgewählte archivieren** verwenden; jede Nachricht muss gemäß ihrer Konto- und Identitätseinstellungen im passenden Jahresarchiv landen und aus dem ungelesenen Dashboard verschwinden.
37. Unter **Einstellungen → Thunderbird-Archivierung** auf **Archivordner prüfen** klicken. Ein von Thunderbird als Archiv gekennzeichneter Testordner muss mit Pfad, vorhandenen direkten Jahresordnern und Unterordner-Fähigkeit erscheinen. Ein lediglich gleich benannter, aber nicht als Archiv gekennzeichneter Ordner darf nicht fälschlich erkannt werden. Über **Thunderbird-Hilfe öffnen** muss die offizielle Anleitung im Standardbrowser erscheinen. Anschließend die nicht per Add-on auslesbare Auswahl **Jährliche archivierte Ordner** einmal manuell über den angezeigten Menüpfad kontrollieren.
38. Für einen klaren Newsletter mit List-Unsubscribe/List-ID oder sichtbarer Abmeldemöglichkeit **Werte korrigieren** ausführen. Der Spam-Wert darf nicht mehr im einstelligen Bereich bleiben und muss mindestens die lokale Untergrenze erreichen. Anschließend mehrere Newsletter desselben Absenders in der Bulk-Auswertung prüfen; eine höhere Absenderhäufigkeit muss die lokale Vorprüfung erhöhen. Eine häufige, aber ausdrücklich als erwünscht korrigierte Systemmail desselben Absenders erneut bewerten; die gespeicherte Absenderkorrektur muss Vorrang behalten.
39. Unter **Einstellungen → AI Assistant öffnen** die Modi für **Globale Posteingangsübersicht** und **Assistant für eine geöffnete E-Mail** unabhängig auswählen. Für das Dashboard zunächst **Als kompaktes Overlay öffnen** speichern und fünfmal das globale Toolbar-Symbol verwenden. Beim fünften tatsächlichen Öffnen muss ein lokalisierter Hinweis mit **Später**, **Jetzt ausprobieren** und **Diesen Hinweis nicht mehr anzeigen** erscheinen. **Später** muss einen neuen Fünfer-Zyklus beginnen; **Jetzt ausprobieren** muss den dauerhaften Tab öffnen, ohne den Standard zu ändern. Anschließend dreimal das Vollbildsymbol im Overlay verwenden. Beim dritten Mal muss der geöffnete Tab anbieten, künftig immer direkt im Tab zu starten. **Immer im Tab öffnen** auswählen und prüfen, dass weitere Toolbar-Klicks ohne vorgeschaltetes Overlay direkt den vorhandenen Thunderbird-Tab fokussieren. Danach das Dashboard wieder auf Overlay stellen und für den Einzelmail-Assistenten nacheinander **kompaktes Overlay**, **dauerhaft geöffnetes kompaktes Fenster** und **eigener Thunderbird-Tab** als Vorgabe prüfen. In jeder Einzelmail-Ansicht müssen oben rechts genau die beiden anderen Ziele angeboten werden. Beim Wechsel durch alle drei Ansichten müssen Quellnachricht, fertiges Ergebnis und Chatverlauf erhalten bleiben; das normale Overlay darf beim Fokuswechsel schließen, während das dauerhafte Fenster bis zur **×**-Schaltfläche oder zum nativen Schließen geöffnet bleibt. Ein temporärer Wechsel darf die gespeicherte Vorgabe nicht verändern. Bei aktivierter Option **Diesen Hinweis nicht mehr anzeigen** darf der jeweilige Dashboard-Hinweis auch nach weiteren Öffnungen nicht zurückkehren.
40. An einer Dashboard-Mail **Als PDF exportieren** anklicken. Mit installiertem PDF Archiver for Thunderbird 0.5.0 oder neuer muss dessen vorhandener Prüfdialog exakt diese E-Mail und ihre Anhänge laden; der AI Assistant erzeugt selbst keine PDF. Danach PDF Archiver testweise deaktivieren und die Aktion erneut ausführen. Nun muss ein lokalisierter Installationsdialog erscheinen, dessen GitHub-Schaltfläche die offizielle Projektseite in einem Thunderbird-Tab öffnet. Eine inkompatible Protokollversion muss denselben sicheren Aktualisierungspfad mit einem spezifischen Hinweis verwenden.
41. Das Dashboard als eigenen Tab öffnen und anschließend das Add-on aktualisieren, ohne diesen Tab vorher manuell zu schließen. Beim ersten Dashboard-Start nach dem Update müssen alle alten AI-Dashboard-Tabs geschlossen und genau ein frischer Tab geöffnet werden; normale Mail-, Kalender-, Einstellungen- und Verfassen-Tabs müssen unverändert bleiben. Danach das globale Toolbar-Symbol sowie das Vollbildsymbol erneut und rasch mehrfach verwenden. Der vorhandene frische Dashboard-Tab und sein Thunderbird-Fenster müssen fokussiert werden; es darf nur ein neuer Tab entstehen, falls der vorhandene Tab währenddessen geschlossen wurde oder Thunderbird die Erkennung nicht unterstützt. Im Einzelmail-Popup müssen die AI-Aktionen dieselbe blaue/violette Hierarchie wie das Dashboard verwenden. **Posteingangsübersicht** muss denselben vorhandenen Dashboard-Tab fokussieren. Die dauerhaft eingeblendete **Löschdiagnose** und ein zusätzliches Löschresultat im Dashboard-Status dürfen nicht erscheinen; technische Details bleiben im Ergebnisdialog einer Löschaktion verfügbar.
42. Nach mehreren Dashboard-Aktionen den Tab wechseln und das globale Toolbar-Symbol mindestens dreimal erneut verwenden. Ein hängender Thunderbird-Tabaufruf muss nach einem begrenzten Zeitlimit freigegeben werden, sodass der nächste Klick ohne Thunderbird-Neustart erneut versucht. Bei einem endgültigen Fehler muss eine lokalisierte Benachrichtigung mit Diagnosecode erscheinen. Unter **Einstellungen → AI Assistant öffnen → Support-Diagnose** müssen Add-on-/Thunderbird-Version, letzter Dashboard-Start und die letzten Hintergrund-/UI-Aktivitäten ohne E-Mail-Inhalte sichtbar und kopierbar sein. Ein absichtlich provozierter Fehler muss als fehlgeschlagener oder kontrolliert fehlgeschlagener Vorgang erscheinen.
43. Im Dashboard mehrere Nachrichten auswählen und bis unter die letzte angezeigte Nachricht scrollen. Dort muss dieselbe Bulk-Aktionsleiste wie oberhalb der Nachrichten erscheinen; Auswahlzahl, Aktivierungszustand und Aktionen müssen in beiden Leisten synchron bleiben. Danach Dashboard und Einzelmail-Ansicht nach unten scrollen: Rechts unten muss jeweils ein kleiner runder Pfeil erscheinen, der die sichtbare Scrollfläche nach oben bewegt und am Anfang wieder verschwindet.

44. Mindestens eine Dashboard-Nachricht auswählen und so scrollen, dass weder die obere noch die untere Sammelaktionsleiste sichtbar ist. Rechts muss ein schwebender Stapel mit Auswahlanzahl sowie denselben fünf Symbolen, Farben und Aktionen für **Unbewertete Auswahl analysieren**, **Auswahl neu bewerten**, **Ausgewählte als gelesen markieren**, **Ausgewählte archivieren** und **Ausgewählte löschen** erscheinen. Hover und Tastaturfokus müssen den lokalisierten Aktionsnamen zeigen. Sobald eine vollständige Sammelaktionsleiste sichtbar wird oder die Auswahl leer ist, muss der Stapel verschwinden; während einer laufenden Aktion müssen seine Schaltflächen deaktiviert sein.

Im Einzelmail-Popup wird die aktive Add-on-Version unter dem Betreff angezeigt. Nach dem Update muss dort **Version 3.13.2** stehen. Das Dashboard zeigt standardmäßig ungelesene Nachrichten. **Gelesene Nachrichten einbeziehen** erweitert die Ansicht für die aktuelle Thunderbird-Sitzung. Die lokal gespeicherten Bewertungen der Dashboard-Analyse erlauben den Filter **Nur nicht analysierte**. Außerhalb der Übersicht analysierte Nachrichten erhalten dadurch keine Dashboard-Markierung.

Die Einstellungen enthalten eine **Support- und Speicherdiagnose**. Sie zeigt Hintergrundstart, Abhängigkeitsstatus, Laufzeiten und eine inhaltsfreie Prüfung lokaler Einstellungsdaten. API-Schlüssel werden ausschließlich als „vorhanden/nicht vorhanden“ gemeldet. Kann der Hintergrunddienst nicht starten, werden vorhandene Einstellungen lokal und schreibgeschützt dargestellt; Speichern und Zurücksetzen bleiben bis zu einem erfolgreichen Start deaktiviert.

## Technische Struktur

- `thunderbird-ai/`: Manifest, getrennte globale und nachrichtenbezogene Seiten, Styles und UI-Komponenten
- `common/`: Hintergrundskript sowie Storage-, Nachrichten- und anbieteroffene AI-Dienste
- `tests/`: Node-basierte Unit- und Workflow-Tests ohne zusätzliche Laufzeitabhängigkeiten
- `installer/windows/`: Inno-Setup-Build und Isolationstest
- `installer/macos/`: nativer macOS-Paketbuild, lokalisierte Installer-Texte und Isolationstest

Das Add-on verwendet globale Skripte statt ES-Modulen, da sie in der im Manifest festgelegten Reihenfolge geladen werden.

## Lizenz und Beiträge

AI Mail Assistant for Thunderbird ist freie Open-Source-Software unter der [GNU General Public License Version 3 oder neuer](LICENSE). Forks und Änderungen sind ausdrücklich erlaubt; Beiträge als [Pull Request](CONTRIBUTING.de.md) sind besonders willkommen. Für Sicherheitsmeldungen gilt die [Security Policy](SECURITY.de.md). Die für eine Veröffentlichung relevante Datenverarbeitung beschreibt die [Privacy Policy](PRIVACY.de.md); Store-Metadaten und Reviewer-Schritte enthält das [Thunderbird-Add-ons-Einreichungsblatt](docs/atn-submission.de.md).
