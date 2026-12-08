# Einreichungsblatt für Thunderbird Add-ons

> [English version](atn-submission.md)

Dieses Dokument enthält direkt verwendbare Listing- und Reviewer-Informationen
für die aktuelle Einreichung von AI Mail Assistant for Thunderbird 3.13.2. Bei
Änderungen an Anbietern oder Datenkategorien muss es mit
`PRIVACY.de.md` synchron bleiben.

Offizielle Referenzen:

- [Thunderbird Add-ons Review Policy](https://thunderbird.github.io/atn-review-policy/)
- [Thunderbird Reviewer Guide](https://addons-reviewer-guide.thunderbird.net/add-on-review-guide)
- [Anforderungen an Quellcode-Einreichungen](https://extensionworkshop.com/documentation/publish/source-code-submission/)

## Listing-Identität

- Name: `AI Mail Assistant for Thunderbird`
- Erweiterungs-ID: `thunderbird-ai@felicitas-wisdom.com`
- Version: `3.13.2`
- Minimales Thunderbird: `128.0`
- Empfohlene Hauptkategorie: `Message and News Reading`
- Empfohlene Nebenkategorie, falls verfügbar: `Message Composition`
- Homepage: `https://github.com/Sokrates1989/thunderbird-ai`
- Support: `https://github.com/Sokrates1989/thunderbird-ai/issues`
- Lizenz: `GNU General Public License v3.0 or later`

## Englisches Listing

### Kurzbeschreibung

Summarize, draft replies, chat with, and triage selected email through OpenAI,
Claude, Mistral, DeepSeek, or your compatible endpoint. No mail is sent unless
you start an AI action.

### Beschreibung

AI Mail Assistant for Thunderbird adds an assistant for one open email and a
dashboard for explicitly selected inbox messages. It can summarize mail, draft
and refine replies, answer message-scoped questions, translate and extract
information, and estimate importance, spam probability, and potential risk.
Results and user corrections are stored locally in the Thunderbird profile.

The user selects OpenAI (the default), Claude through Anthropic, Mistral,
DeepSeek, or a custom OpenAI-/Anthropic-compatible endpoint and supplies any
required API key. Provider API use may incur charges billed by that provider;
the add-on itself is free and open-source. A Claude app or Claude Code
subscription does not provide the separate Anthropic API key required here.

An AI request is made only after the user starts an AI action. Depending on the
action, selected message data, current reply content, bounded spam aggregates,
and up to five explicitly stored correction examples are sent directly to the
selected provider. Keys are sent only in the configured authentication header.
OpenAI requests set `store: false`; providers control their own processing,
retention, terms, and charges. No maintainer server proxies the data.

Dashboard previews, similar-message search, settings, diagnostics, and usage
estimates remain local. The add-on performs no automatic mail analysis,
advertising, data sale, or telemetry. Use the main toolbar for the inbox
dashboard and the message toolbar for the open-mail assistant. Provider, key,
models, privacy details, and local results are managed in Settings.

## Deutsches Listing

### Kurzbeschreibung

Ausgewählte E-Mails über OpenAI, Claude, Mistral, DeepSeek oder einen
kompatiblen eigenen Endpunkt zusammenfassen, beantworten, besprechen und
bewerten. Ohne gestartete AI-Aktion wird keine Mail übertragen.

### Beschreibung

AI Mail Assistant for Thunderbird ergänzt einen Assistenten für eine geöffnete
E-Mail und ein Dashboard für ausdrücklich ausgewählte Posteingangsnachrichten.
Das Add-on kann E-Mails zusammenfassen, Antworten entwerfen und überarbeiten,
nachrichtenbezogene Fragen beantworten, übersetzen, Informationen extrahieren
und Wichtigkeit, Spam-Wahrscheinlichkeit sowie mögliche Risiken einschätzen.
Ergebnisse und Nutzerkorrekturen werden lokal im Thunderbird-Profil gespeichert.

Der Nutzer wählt OpenAI (Standard), Claude über Anthropic, Mistral, DeepSeek
oder einen OpenAI-/Anthropic-kompatiblen individuellen Endpunkt und stellt den
gegebenenfalls erforderlichen API-Schlüssel bereit. Die Anbieter-API kann Kosten
verursachen; das Add-on selbst ist frei und Open Source. Claude-App oder Claude
Code liefern nicht den erforderlichen separaten Anthropic-API-Schlüssel.

Eine AI-Anfrage erfolgt nur nach ausdrücklicher Nutzeraktion. Je nach Aktion
werden ausgewählte Nachrichtendaten, der aktuelle Antwortinhalt, begrenzte
Spam-Aggregate und bis zu fünf ausdrücklich gespeicherte Korrekturbeispiele
direkt an den Anbieter gesendet. Schlüssel werden nur im konfigurierten Header
übertragen. OpenAI setzt `store: false`; Anbieter bestimmen Verarbeitung,
Aufbewahrung, Bedingungen und Kosten. Es gibt keinen Maintainer-Proxy.

Dashboard-Vorschauen, Ähnlichkeitssuche, Einstellungen, Diagnosen und
Nutzungsschätzungen bleiben lokal. Es gibt keine automatische Mailanalyse,
Werbung, Datenverkäufe oder Telemetrie. Hauptsymbolleiste und
Nachrichten-Symbolleiste öffnen die beiden Ansichten; Anbieter, Schlüssel,
Modelle, Datenschutz und lokale Ergebnisse werden in Einstellungen verwaltet.

## Feld für die Datenschutzerklärung

Den vollständigen aktuellen Inhalt von `PRIVACY.de.md` in das Datenschutzfeld
von Thunderbird Add-ons kopieren, nicht nur verlinken. Die Listing-Beschreibung
enthält bereits die kurze Datenerfassungszusammenfassung.

## Ablauf einer Versionseinreichung

Thunderbird Add-ons (ATN) verteilt und signiert die XPI. Neue Versionen dieses
Add-ons werden nur über den Store verteilt und erzeugen keinen Windows- oder
macOS-Installer. Die Einreichung ist unter Windows, macOS oder
Linux möglich. Der abschließende Funktionstest muss jedoch in einem
Wegwerf-Thunderbird-Profil auf jeder beworbenen Plattform erfolgen.

1. Die aktuelle manuelle Checkliste ausschließlich mit synthetischen Mails
   abschließen. Dauerhafte Erweiterungs-ID, Version, minimale
   Thunderbird-Version, Berechtigungsdialoge, deutsche/englische Oberfläche und
   Datenschutzhinweise prüfen.
2. Versionierte XPI und passendes Reviewer-Quellarchiv erzeugen. Windows- und
   macOS-Installer gehören nicht zur ATN-Einreichung und dürfen dort nicht
   hochgeladen werden.
3. Im Thunderbird-Add-ons-Entwicklerbereich **Meine Add-ons → AI Mail Assistant
   → Neue Version hochladen** öffnen und
   `artifacts/thunderbird-ai-3.13.2.xpi` hochladen.
4. Die unten vorbereiteten Versionshinweise für 3.13.2 eintragen. Vorhandene
   Listing-Identität, Kategorien, Lizenz, Screenshots und Datenschutzerklärung
   müssen nur geändert werden, wenn sich das jeweilige Verhalten oder die
   Offenlegung geändert hat.
5. Screenshots mit synthetischen Daten prüfen und nur veraltete Ansichten
   ersetzen. Keine Kontoadressen, Nachrichteninhalte oder Zugangsdaten zeigen.
6. Die Quellcode-Frage mit **Ja** beantworten, weil der Build zwei Quellbäume im
   XPI-Stamm zusammenführt. `artifacts/thunderbird-ai-3.13.2-atn-source.zip` und
   die Build-Anleitung aus `ATN_SOURCE_BUILD.de.md` anhängen; der Quellcode
   bleibt lesbar und enthält keinen minifizierten oder gebündelten Drittcode.
7. Die folgenden Funktionstests und einen temporären, niedrig limitierten
   Reviewer-API-Schlüssel ausschließlich in das private technische
   Reviewer-/Whiteboard-Feld eintragen. Der Schlüssel gehört weder ins Listing
   noch ins Quellarchiv.
8. Einreichen, die Konto-E-Mail beobachten und zeitnah antworten; nach aktueller
   Richtlinie kann eine unbeantwortete Rückfrage nach zehn Tagen zur Ablehnung
   führen.
9. Nach Freigabe einmal aus dem öffentlichen Listing in ein sauberes Profil
   installieren, Update-Identität und Kernaktionen prüfen und den temporären
   Schlüssel widerrufen.

## Versionshinweise 3.13.2

Der Posteingangs-Chat verwendet dieselbe Prüfung der Nachrichtenidentität
bei der lokalen Suche, bei Quellenaktionen und vor bestätigten AI-Anfragen.
Vor der Verwendung einer Quelle prüft er die aktuelle Thunderbird-Nachricht,
das Konto und den Ordner. Die lokale Paketprüfung meldet zwei Warnungen weniger.

Der Store-Build verwendet für individuelle AI-Endpunkte direkte HTTPS-URLs und
weist Umleitungen ab. Der Quellcode unterstützt außerdem einen ausdrücklich
gewählten, separat verteilten `-local-ai`-Build. Dieser Build deklariert eine
zusätzliche optionale HTTP-Host-Berechtigung für individuelle Endpunkte mit
direkt angegebener privater IP- oder Loopback-Adresse. Der Store-Build und sein
Manifest enthalten diese Berechtigung nicht.

## Berechtigungserklärungen

| Berechtigung | Begründung |
| --- | --- |
| `messagesRead` | Nur Nachrichten für geöffnete Ansicht, Dashboard, ausgewählte AI-Aktion sowie lokale Vorschau/Suche lesen. |
| `messagesUpdate` | Ausgewählte Nachrichten als gelesen markieren und Flags oder Tags aktualisieren. |
| `messagesMove` | Thunderbirds native Archivierung für ausdrückliche Archivaktionen verwenden. |
| `messagesDelete` | Ausgewählte Nachrichten gemäß Thunderbird-/Kontoverhalten löschen oder in den Papierkorb verschieben. |
| `compose` | Nach Bestätigung einen bearbeitbaren Thunderbird-Antwortentwurf öffnen. |
| `accountsRead` | Konten und Ordner auflisten und Identität sowie Archivziel bewahren. |
| `notifications` | Begrenzte Startfehler melden, wenn das Dashboard nicht öffnet. |
| `storage` | Einstellungen, Ergebnisse, lokale Statistik und Korrekturreferenzen im Profil speichern. |
| `menus` | Nachrichten- und Dashboard-Kontextmenüs bereitstellen. |
| `tabs` | Add-on-Tabs finden, fokussieren, erstellen und schließen. |
| `clipboardWrite` | Generierten Text nach Benutzeraktion oder Compose-Fehler kopieren. |
| `sensitiveDataUpload` | Die ausdrückliche Übertragung ausgewählter Nachrichtendaten an den gewählten Anbieter offenlegen und autorisieren. |
| `https://api.openai.com/*` | OpenAI erst nach ausdrücklicher AI-Aktion erreichen. |
| `https://api.anthropic.com/*` | Claude/Anthropic erst nach ausdrücklicher AI-Aktion erreichen. |
| `https://api.mistral.ai/*` | Mistral erst nach ausdrücklicher AI-Aktion erreichen. |
| `https://api.deepseek.com/*` | DeepSeek erst nach ausdrücklicher AI-Aktion erreichen. |
| Optional `https://*/*` | Nur den exakt konfigurierten individuellen HTTPS-Host nach Nutzeraktion anfordern. |

## Einordnung der Validator-Warnungen

Der fest versionierte lokale Linter meldet für diesen Build 58 geprüfte
Kompatibilitätswarnungen, darunter sieben `MANIFEST_PERMISSIONS`-Warnungen für
reine Thunderbird-Berechtigungen und 51 `UNSUPPORTED_API`-Warnungen für
Thunderbird-MailExtension-APIs. Diese Aufrufe und Berechtigungen stellen die
dokumentierten Mail-, Konto-, Verfassen-, Ordner-, Nachrichtenanzeige- und
Browserfunktionen bereit. Sie zu entfernen oder vor der statischen Analyse zu
verbergen würde Funktionen beschädigen oder den Review erschweren.
Das vierte Vorkommen von `messageDisplay.getDisplayedMessages` ist die
abgesicherte Prüfung auf dieselbe Nachricht, bevor die Rückkehraktion aus dem
erweiterten Tab ein Overlay öffnet.
Sowohl die [Nachrichtenanzeige-API](https://webextension-api.thunderbird.net/en/esr-mv2/messageDisplay.html)
als auch die [Nachrichten-Symbolleisten-API](https://webextension-api.thunderbird.net/en/esr-mv2/messageDisplayAction.html)
sind dokumentierte Thunderbird-MailExtension-Schnittstellen.

Das hochgeladene Paket 3.13.1 meldete 60 Kompatibilitätswarnungen. Alle drei
neuen Warnungen gegenüber dem früheren Stand betrafen `messages.get` im
Posteingangs-Chat. Version 3.13.2 behält einen direkten Aufruf in der
gemeinsamen Quellenprüfung. Berechtigungen und Mail-Datengrenzen bleiben
erhalten. Siehe die [Thunderbird-Nachrichten-API](https://webextension-api.thunderbird.net/en/mv3/messages.html).

Vor jedem XPI-Upload im Repository-Stamm den fest versionierten lokalen Wächter
ausführen:

```text
npm run lint:atn
```

Der Befehl erwartet die aktuelle versionierte XPI unter `artifacts/`. Fehler,
Hinweise, unsichere Code-Funde, nicht geprüfte Warnungen, veränderte
Warnungsanzahlen oder eine abweichende Paketidentität führen zum Fehlschlag. Der
allgemeine lokale Firefox-Linter meldet zusätzlich genau eine Firefox-spezifische
Warnung `MISSING_DATA_COLLECTION_PERMISSIONS`, die im aktuellen
Thunderbird-Add-ons-Bericht nicht enthalten ist. Der Wächter weist sie getrennt
getrennt von den 58 geprüften Kompatibilitätsfunden aus.

## Reviewer-Hinweise

1. `artifacts/thunderbird-ai-3.13.2.xpi` als Update der gelisteten Erweiterung hochladen.
2. `artifacts/thunderbird-ai-3.13.2-atn-source.zip` als Quellcode anhängen.
3. Das Quellarchiv enthält `ATN_SOURCE_BUILD.de.md` mit einem netzwerkfreien
   XPI-Build.
4. Thunderbird 128 oder neuer mit synthetischem Konto und Nachrichten verwenden.
5. Anbieter in Einstellungen prüfen; OpenAI ist Standard. Einen temporären
   Reviewer-Schlüssel nur im privaten Reviewer-Feld bereitstellen, API-Test und
   getrennte Anbieterprofile prüfen.
6. Mit einer synthetischen Mail Zusammenfassung, Antwort und Chat prüfen. Das
   bloße Öffnen einer Mail darf keine Anfrage auslösen.
7. Im Dashboard eine synthetische ungelesene Mail analysieren. **Gelesene
   Nachrichten einbeziehen** aktivieren, eine gelesene Mail prüfen und als
   ungelesen markieren; danach zum ungelesenen Standard zurückkehren. Vorschau
   und Ähnlichkeitssuche bleiben lokal.
8. Das Add-on nutzt keine Experiments, entfernten Code, Telemetrie, Werbung,
   Maintainer-Server oder native Begleitkomponente.
9. Die Validator-Warnungen sind die oben beschriebenen, geprüften
   Firefox-Kompatibilitätsfunde. Der lokale ATN-Wächter lehnt jeden Fund
   außerhalb dieser exakten Baseline ab.
10. Im Posteingangs-Chat nach einer Kennung suchen, die nur im Text einer
    älteren gelesenen E-Mail steht. Das Anzeigelimit liegt unter der Zahl
    der Nachrichten. Die Suche funktioniert vor der Analyse. **AI-Antwort
    anfragen** wählen, die Quellen prüfen und **An AI senden**. Einen
    Quellenverweis öffnen und die Nachricht prüfen.
11. Eine ausgewählte synthetische E-Mail mit dem kontrollierten Anbieter
    analysieren. Der Hinweis soll bei der nächsten Suche mitgezählt werden.
    **Gespeicherte Suchhinweise löschen** muss die Bewertung erhalten. Die
    Antwort des Anbieters kann ein optionales `searchHint` gemäß der
    manuellen Prüfliste enthalten.

Keine echten oder langlebigen Schlüssel in Repository, Quellarchiv, Listing,
Screenshots oder normale Reviewer-Hinweise aufnehmen. Falls der Testendpunkt
eine Anmeldung erfordert, temporäre Zugangsdaten für einen eigenen Endpunkt
oder einen Anbieter ausstellen, der Reviewer-Zugriff gestattet. Zugangsdaten
nur privat bereitstellen und nach dem Review widerrufen.

## Screenshot-Checkliste

Nur synthetische Nachrichten ohne Adressen, Schlüssel oder persönliche Daten:

1. Dashboard mit Score-Spalten und gruppierten Aktionen;
2. Einzelmail-Assistent mit Zusammenfassung oder bearbeitbarer Antwort;
3. Einstellungen mit Anbieter, Datenübertragung und Modellen;
4. deutsche Variante von Dashboard oder Einzelmail-Ansicht.

Screenshots in die vorgesehenen Thunderbird-Add-ons-Felder hochladen. Externe
Links gehören nicht in die öffentliche Beschreibung; dafür Homepage und Support
verwenden.
