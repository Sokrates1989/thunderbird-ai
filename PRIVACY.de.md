# Datenschutzerklärung

> [English version](PRIVACY.md)

Zuletzt aktualisiert: 7. Dezember 2026

AI Mail Assistant for Thunderbird analysiert geöffnete E-Mails nicht
automatisch. Netzwerkverarbeitung beginnt nur nach einer ausdrücklich gestarteten
AI-Aktion oder einer expliziten Dashboard-Auswahl.

## An den ausgewählten AI-Anbieter gesendete Daten

Je nach Aktion sendet das Add-on Betreff, Absender, lesbaren Nachrichtentext,
Anhangnamen, den aktuellen Antwortentwurf und die Bearbeitungsanweisung direkt
aus Thunderbird an den in Einstellungen gewählten Anbieter. Dashboard-Scoring
kann zusätzlich begrenzte aggregierte Spam-Signale und bis zu fünf lokal
gespeicherte Korrekturbeispiele senden. Unterstützte Ziele sind:

- OpenAI unter `https://api.openai.com/` mit Responses API und `store: false`;
- Claude unter `https://api.anthropic.com/` mit Anthropic Messages API;
- Mistral unter `https://api.mistral.ai/` mit Chat Completions;
- DeepSeek unter `https://api.deepseek.com/` mit Chat Completions; oder
- ein individueller Endpunkt mit direkter HTTPS-URL und einem vom Nutzer
  gewählten kompatiblen Protokoll. Der separat verteilte `-local-ai`-Build
  erlaubt zusätzlich die Eingabe einer privaten IP- oder Loopback-Adresse über
  HTTP. Diese Anfragen übertragen dieselben ausgewählten E-Mail-Daten und
  einen eingetragenen API-Schlüssel unverschlüsselt.

Der Maintainer leitet diese Anfragen nicht über einen eigenen Dienst. Anbieter
oder Endpunktbetreiber bestimmen serverseitige Verarbeitung, Aufbewahrung,
Kontobedingungen und Kosten selbst. OpenAIs `store: false` gilt nicht für andere
Anbieter. Benutzer müssen den Dienst vor dem Senden von Maildaten prüfen.

API-Schlüssel werden vom Benutzer bereitgestellt, im lokalen Extension-Speicher
gespeichert und nur im konfigurierten Authentifizierungsheader an das gewählte
Ziel gesendet. Claude benötigt einen separaten Anthropic-API-Schlüssel.
Support-Diagnosen enthalten keine Schlüssel. Die Berechtigung für einen
individuellen Host wird erst beim Speichern oder Testen dieses Endpunkts
angefordert.

## Posteingangs-Chat und AI-Antworten

Für eine AI-Antwort zeigt die Übersicht den eingerichteten Anbieter und die
vorgesehenen Quellen an. Erst nach **An AI senden** überträgt das Add-on deine
Frage, bei Rückfragen die vorherige Frage sowie Betreff, Absender, Datum und
kurze Auszüge aus höchstens fünf passenden E-Mails. Die Anfrage verwendet
vorübergehende Quellenverweise. Anhangsdaten, Postfachkennungen und unbeteiligte
Nachrichten bleiben ausgeschlossen. Der Anbieter kann für Anfragen Kosten berechnen.

## Lokale Daten

Der Posteingangs-Chat durchsucht Betreff, Absender, Datum und lesbare
Nachrichtentexte in Thunderbird, sobald eine Suche abgesendet wird. Der
Standardsuchbereich umfasst alle gelesenen und ungelesenen Nachrichten in den
unterstützten Posteingängen. Thunderbird kann fehlende Nachrichten vom
eingerichteten Mailserver abrufen. Das Add-on hält den Chatverlauf in der
geöffneten Übersicht und verwirft ihn beim Schließen. Die lokale Suche des
Posteingangs-Chats überträgt keine E-Mails oder Suchbegriffe an einen AI-Anbieter.

Eine ausdrücklich gestartete Analyse in der Übersicht kann ein kurzes Thema,
bis zu sechs Stichwörter und einen geprüften Auszug mit bis zu 100 Zeichen
zurückgeben. Das Add-on speichert diese optionalen Suchhinweise zusammen mit
der Bewertung im lokalen Profil. Für beide gilt das gemeinsame Limit von
1.000 Einträgen. Generierte Themen und Stichwörter bleiben lokal. Ein Hinweis
kann helfen, einen Originalauszug für eine AI-Antwort zu finden. Dafür gelten
die übliche Bestätigung und Quellenprüfung. **Gespeicherte Suchhinweise
löschen** entfernt die Hinweise und behält Bewertungen und Korrekturen. Aktuelle, eindeutig
zugeordnete Einzelmail-Zusammenfassungen können während der aktuellen
Thunderbird-Sitzung die Reihenfolge der lokalen Suche verbessern.

Einstellungen, AI-Ergebnisse, Nutzungsschätzungen, Dashboard-Scores und
ausdrücklich gespeicherte Korrekturreferenzen liegen im lokalen
Thunderbird-Profil. Referenzen können einen begrenzten Mailauszug und
Anhangnamen enthalten. Vorschauen und die Suche ähnlicher Nachrichten laufen
lokal. Einstellungen bieten Kontrollen zum Einsehen und Entfernen.

Das Add-on verkauft keine personenbezogenen Daten, zeigt keine Werbung und lädt
Mails nicht automatisch hoch. Native Installer kopieren das Add-on in vorhandene
Profile, übertragen aber keine Profilinhalte.

## Aufbewahrung und Löschung

Lokale Daten bleiben erhalten, bis der Benutzer sie in den Einstellungen
entfernt, Thunderbirds Extension-Daten löscht oder das Profil entfernt.
Serverseitige Aufbewahrung richtet sich nach den aktuellen Regeln des gewählten
Anbieters beziehungsweise der individuellen Bereitstellung.

## Kontakt

Datenschutzfragen können ohne private Mailinhalte oder Zugangsdaten an
`thunderbird-ai@felicitas-wisdom.com` oder über GitHub Issues gemeldet werden.
