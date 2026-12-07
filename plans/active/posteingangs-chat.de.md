# Posteingangs-Chat für die Posteingangsübersicht

[English version](posteingangs-chat.md) · Vorschlag vom 7. Dezember 2026 · Alle drei Meilensteine umgesetzt

**Umfang.** Der Chat durchsucht in Thunderbird alle Posteingänge einschließlich gelesener Nachrichten. Nutzer können den Suchbereich eingrenzen und nach Prüfung des Anbieters und der vorgesehenen Quellen eine AI-Antwort mit Quellenverweisen anfordern. Der Plan betrifft das Add-on.

**Stand von Meilenstein 1.** Beide Vorschau-XPIs bestanden einen Offline-Test in Thunderbird 153.8.0 mit 222 synthetischen Nachrichten in zwei Konten. Der Treffer stand nur im Text einer gelesenen E-Mail und lag außerhalb der 20 sichtbaren Zeilen. Die aktuellen Filter schlossen die Nachricht aus. Ein Klick auf die Quelle öffnete einen separaten Nachrichtentab. Der Linter für das Store-Paket meldete 0 zu behebende und 59 geprüfte Kompatibilitätswarnungen.

**Stand von Meilenstein 2.** Die Übersicht fragt vor der Übertragung der aktuellen Frage und höchstens fünf geprüfter Auszüge an den ausgewählten Anbieter nach Zustimmung. Quellenkarten bieten Vorschau, Öffnen, Zusammenfassung, Antwortvorschlag und Einzelmail-Chat. Rückfragen verwenden die Quellen der vorherigen Antwort im selben Suchbereich. Die lokale Suche und der Antwortablauf bestanden den Test in Thunderbird 153.8.0 mit einem simulierten Anbieter auf dem lokalen Rechner in der Local-AI-Vorschau. Die Store-Vorschau blockierte denselben HTTP-Anbieter und behielt die lokalen Treffer. Alle 268 automatisierten Tests bestanden. Der Store-Linter meldete 0 zu behebende und 60 geprüfte Kompatibilitätswarnungen, darunter einen zusätzlichen Aufruf von `messages.get` zur Prüfung der Nachrichtenidentität.

**Stand von Meilenstein 3.** Version 3.13.0 speichert begrenzte Themenhinweise aus ausdrücklich gestarteten Dashboard-Analysen. Die Suche prüft zuerst Nachrichten mit passenden Hinweisen und danach den vollständigen Suchbereich. Wörtliche Treffer haben Vorrang. Ein ähnlicher Treffer braucht einen geprüften Auszug aus dem aktuellen Nachrichtentext. Im synthetischen Test mit 1.060 Nachrichten sank die Zahl der gelesenen Texte bis zum ersten relevanten Treffer von 1.059 auf 4. Dabei ging die Zeit bis zum ersten Treffer von 114 ms auf 4 ms zurück und die gesamte Suche dauerte 190 ms statt 128 ms. Bei der festgelegten thematischen Frage stieg die Zahl relevanter Treffer unter den ersten fünf von eins auf zwei. Alle 274 automatisierten Tests bestanden. Beide XPIs bestanden den Test in Thunderbird 153.8.0. Der simulierte Local-AI-Anbieter deckte die freiwillige Analyse, einen ähnlichen Treffer und das Löschen der Hinweise bei Beibehaltung der Bewertungen ab. Beide isolierten Windows-Installationsprüfungen bestanden. Der Store-Linter meldete 0 zu behebende und 60 geprüfte Kompatibilitätswarnungen. Der Plan bleibt für die visuelle Abnahme und die Prüfung des macOS-Pakets aktiv.

## Bedienung

Die bereitgestellten Chrona-Screenshots dienen als Vorbild. In der **Posteingangsübersicht** erscheint rechts unten eine blaue Sprechblase mit Briefumschlag und Funkelstern. Sie teilt sich den Platz mit den schwebenden Schaltflächen für die Auswahl und den Sprung nach oben. Die letzte Zeile bleibt erreichbar. Die Sprechblase lässt sich für die aktuelle Ansicht ausblenden. Ein Eintrag in der Kopfzeile öffnet den Chat erneut.

Ein Klick öffnet ein etwa 400 Pixel breites Fenster. Die Übersicht bleibt scrollbar. Auf kleinen Bildschirmen passt sich das Fenster dem verfügbaren Platz an. Die Kopfzeile bietet Vergrößern und Verkleinern, Neuer Chat und Schließen. Über dem ersten Beitrag stehen bearbeitbare Vorschläge wie „In welcher E-Mail steht …?“, „Welche Rechnungen nennen ein Zahlungsziel?“ und „Was hat sich seit der letzten Nachricht geändert?“. Die Eingabe mit Senden und Stopp bleibt im Bild. Sprache, Farbschema und Zoom folgen der Übersicht. Die Tastatursteuerung umfasst Eingabetaste zum Senden, Umschalt+Eingabetaste für einen Absatz und Escape zum Einklappen mit Fokusrückgabe. Screenreader erhalten Fortschrittsmeldungen.

**Beispiel mit erfundenen Nachrichten**

> **Posteingangs-Chat** · Alle Posteingänge · Gelesen und ungelesen
>
> **Du** — In welcher E-Mail steht die neue Abgabefrist für das Projekt Linden?
>
> **Antwort** — Das Projektbüro hat die Frist auf den 18. Mai verschoben [1]. In der früheren E-Mail stand noch der 12. Mai [2].
>
> **[1] Aktualisierter Zeitplan** · Projektbüro · 8. Mai · Arbeitskonto
>
> „Bitte reichen Sie die endgültigen Unterlagen bis zum 18. Mai ein.“
>
> **In der Übersicht anzeigen** · **In neuem Tab öffnen** · **Chat zu dieser E-Mail**
>
> **[2] Ursprünglicher Zeitplan** · Projektbüro · 2. Mai · Arbeitskonto
>
> „Wir benötigen die Unterlagen bis zum 12. Mai.“
>
> **Rückfrage** — Zeig mir nur die neuere davon.

Jeder Quellenverweis öffnet eine Karte mit einem überprüften Originalauszug. Ist die Nachricht sichtbar, zur Zeile springen. Für ausgeblendete Treffer eine vorübergehende Trefferliste in der Übersicht anbieten. **Zurück zur Übersicht** stellt Scrollposition, Filter, Höchstwerte und Auswahl wieder her. Vorhandene Aktionen für Vorschau, Öffnen, Zusammenfassen, Antwortvorschlag und Einzelmail-Chat verwenden. Für Zusammenfassung und Antwortentwurf ist jeweils ein bewusster Klick nötig. Änderungen am Postfach bleiben im normalen Ablauf der Übersicht mit den vorhandenen Schutzmaßnahmen. Eine generierte Antwort kann keine Aktion ausführen.

## Suchbereich und Datenverarbeitung

| Bereich | Berücksichtigte Nachrichten |
| --- | --- |
| **Alle Posteingänge** (Standard) | Alle von der Übersicht unterstützten und zugänglichen Posteingänge aller Konten, einschließlich gelesener und ungelesener E-Mails. Anzeigelimits und Filter bleiben unberücksichtigt. |
| **Aktuelle Filter** | Lesestatus, Datum, Absender und AI-Filter der Übersicht vor beiden Anzeigelimits anwenden. |
| **Auswahl** | Ausschließlich markierte E-Mails. Bei leerer Auswahl deaktivieren. Den Suchbereich nie stillschweigend erweitern. |

Bei jeder Antwort Suchbereich und Abdeckung anzeigen, etwa „2.340 Nachrichten geprüft · 18 Texte nicht verfügbar · 3 Quellen verwendet“. „Alle“ bezieht sich hier auf die Posteingänge. Archiv, gesendete Nachrichten, andere Ordner und Inhalte von Anhängen liegen außerhalb der ersten Version. Die Suche findet auch E-Mails jenseits der 200 angezeigten Zeilen, ohne den gespeicherten Höchstwert zu ändern.

1. **Zuerst lokal suchen.** Nach dem Absenden für alle Posteingänge mit `GlobalMailService.listByAccount({ includeRead: true })` alle Seiten neu einlesen. Die Übersicht kann auf ungelesene E-Mails beschränkt sein. Die Filter aus `GlobalMailViewService` vor der Begrenzung anwenden. Deutsche und englische Frageformulierungen vereinheitlichen, wörtliche Suchbegriffe, Beträge und kurze Kennungen erhalten. Absender, Daten, Betreff und vorhandene Themenhinweise abgleichen. Bei Fragen zu Wichtigkeit, Risiko oder Spam vorhandene Bewertungen nutzen. Rückfragen anhand der vorherigen Quellen im selben Suchbereich auflösen.
2. **Treffer im Nachrichtentext finden.** Frühe Treffer als vorläufig kennzeichnen. Im gesamten Suchbereich auch die Texte von Nachrichten mit Bewertungen oder Themenhinweisen prüfen. Die ordnerbezogene Textsuche von Thunderbird mit einer Referenzsuche über die MIME-Textextraktion aus `MessageService` vergleichen. Bei unklarer Abdeckung in kleinen, abbrechbaren Gruppen nachprüfen. Die Zahl gleichzeitiger Abrufe begrenzen. Thunderbird muss fehlende Nachrichten unter Umständen vom Mailserver laden. Fortschritt, ausgefallene Konten und fehlende Texte getrennt anzeigen. Eine unvollständige Suche klar von einer Suche ohne Treffer unterscheiden. Wiederholen, weitere Treffer oder eine präzisere Frage anbieten. Siehe [Thunderbird-API für Nachrichten](https://webextension-api.thunderbird.net/en/mv3/messages.html).
3. **Antworten belegen.** Exakte Kennungen und passende Textstellen höher gewichten als lose Themenbezüge. Jeden Auszug mit der Nachricht abgleichen. Widersprüchliche Daten oder Beträge mit getrennten Quellen ausweisen. Auch ohne Zugangsdaten oder bei Anbieterausfall lokale Treffer anbieten. Vor der Übertragung Anbieter, Suchbereich, Datenkategorien und mögliche Kosten nennen. Eine rein lokale Suche anbieten. Für eine ausdrücklich angeforderte AI-Antwort nur die Frage, den nötigen Gesprächskontext und höchstens fünf passende Quellen mit neutralen Kennungen, erforderlichen Kopfdaten und kurzen Textstellen innerhalb eines gemeinsamen Eingabelimits senden. Das vorhandene Chatmodell und die Anbieteranbindung mit den Endpunktregeln der jeweiligen Variante nutzen. Anhänge, unbeteiligte Nachrichten, Korrekturbeispiele und Kontokennungen ausschließen. Ohne verwertbare Belege entfällt die AI-Anfrage.
4. **Quellen prüfen und Daten trennen.** Nachrichten, zwischengespeicherte Texte und Modellausgaben als nicht vertrauenswürdig behandeln. Sichere Anzeigehilfen verwenden. Nur Quellen der aktuellen Anfrage zulassen, Aktionen lokal erzeugen und bei ungültigen Belegen lokale Treffer zeigen. Vor jedem Öffnen und jeder Aktion Konto, Ordner und Nachrichtenidentität erneut prüfen. Mehrdeutige, verschobene oder gelöschte Treffer kennzeichnen. Den begrenzten Verlauf getrennt vom Einzelmail-Chat im Arbeitsspeicher der Übersicht halten. Beim Einklappen bleibt er erhalten. Beim Zurücksetzen, Schließen der Übersicht sowie Wechsel des Suchbereichs oder Anbieters den Verlauf löschen und laufende Aufträge abbrechen. Verspätete Antworten verwerfen. Nachrichtentexte und Fragen aus Diagnoseprotokollen heraushalten.

## Freiwillige AI-Voranalyse

Die Übersicht speichert bis zu 1.000 Analysen mit Bewertungen und optionalen Korrekturen. Sie helfen bei Fragen zur Priorität, enthalten jedoch keine verlässlichen thematischen Zusammenfassungen. Eine Zusammenfassung aus `SingleMailSessionService` nur dann lokal für die Rangfolge nutzen, wenn Ergebnistyp und zugehörige Nachricht eindeutig feststehen. Weder Entwürfe noch frühere Chats als Zusammenfassung behandeln. Auch bei fehlendem oder veraltetem Eintrag jede Nachricht in die Suche einbeziehen.

Die ausdrücklich gestartete Analyse der Übersicht um einen optionalen kurzen Satz zum Thema und Stichwörter in derselben Antwort erweitern. Diese Felder separat prüfen und begrenzen. Im vorhandenen lokalen Profilspeicher unter der kontobezogenen Nachrichtenidentität ablegen. Gültige Bewertungen und Korrekturen bei fehlenden oder fehlerhaften Hinweisen erhalten. Dieselben Regeln für Verdrängung und Löschung anwenden, die lokale Aufbewahrung erklären und eine zweite Kopie des Postfachs vermeiden. Für die erste Version entfällt damit ein dauerhafter Volltextindex. In großen Posteingängen kann die erste Textsuche länger dauern. Die Zeit bis zum ersten relevanten Treffer und die gesamte Suchdauer getrennt messen.

Bei unvollständiger Abdeckung einen ausblendbaren Tipp mit der Zahl der Nachrichten anzeigen, für die tatsächlich Themenhinweise vorliegen.

> **Tipp** — Du kannst sofort fragen. Wenn du ausgewählte E-Mails analysierst, kann der Chat passende Nachrichten schneller und genauer finden. Bei deinem AI-Anbieter können Kosten entstehen.

**E-Mails zur Analyse auswählen** führt zur Auswahl und zu **Unbewertete Auswahl analysieren**. Für ältere Einträge mit reinen Bewertungen auf die bestätigungspflichtige Funktion **Auswahl neu bewerten** hinweisen. Sie kann sichtbare Werte ersetzen. Vor dem Start Anzahl und Anbieter anzeigen. Weder beim Öffnen des Chats noch beim Stellen einer Frage eine Sammelanalyse starten.

## Umsetzung und Abnahme

| Meilenstein | Arbeiten und Abhängigkeit | Nachweis vor dem nächsten Schritt |
| --- | --- | --- |
| 1. Lokale Suche und Chatfenster | Nach der Konzeptfreigabe eigene Komponenten für die Übersicht, einen Suchdienst mit klarer Bereichsgrenze und deutsche sowie englische Texte ergänzen. Vorhandene Startmodi, schwebende Schaltflächen und Nachrichtendienste nutzen. | Mit zwei Testkonten, über 200 Nachrichten und ohne Analysen eine ältere gelesene Nachricht anhand eines Codes finden, der nur im Text steht. Alle drei Bereiche, mehrere Seiten, Abbruch, fehlende Nachrichten und die unveränderte Ansicht prüfen. Keine AI-Anfrage bei lokaler Suche. |
| 2. Antworten und Aktionen | Nach 1 eine eigene Chataktion über `common/background.js` und die bestehende AI-Anbindung ergänzen. Geprüfte Quellenkarten mit Aktionen der Übersicht und der Einzelmail verbinden. | Mit simuliertem Anbieter die übertragenen Daten und Grenzen exakt prüfen. Rückfragen, falsche Belege, manipulierte E-Mails, Anbieterwechsel, Zeitüberschreitungen, verschobene Nachrichten und ausgeblendete Treffer testen. Trennung vom Einzelmail-Chat und Ausbleiben automatischer Postfachänderungen prüfen. |
| 3. Optionale Beschleunigung und Freigabeprüfungen | Nach 2 die Verarbeitung der Sammelbewertung, `DashboardAIService`, Analysesteuerung und Speicherbereinigung erweitern. Hilfe, Datenschutz, Prüferhinweise und manuelle Tests zweisprachig aktualisieren. | Dieselben Suchanfragen ohne, mit gemischten, alten, korrigierten und verdrängten Einträgen sowie mit über 1.000 Nachrichten wiederholen. Zeit bis zum ersten Treffer und Relevanz der ersten fünf Treffer anhand festgelegter Fragen vergleichen. Den Tipp zu Geschwindigkeit und Genauigkeit nur bei entsprechendem Messergebnis aktivieren. Auch bei irreführendem Hinweis muss ein exakter Treffer erscheinen. Keine automatische Neubewertung. |

Bei der Umsetzung je Meilenstein gezielte Node-Tests ausführen, danach `npm test`, `git diff --check`, beide XPI-Varianten, die ATN-Prüfung des Pakets (`npm run lint:atn` für die Store-Variante) und die auf dem jeweiligen System unterstützten Installerprüfungen. Vor Veröffentlichung die nativen Release-Jobs prüfen. In einem temporären Thunderbird-Profil beide Startmodi der Übersicht, schmale Fenster, dunkles Design, 200 % Zoom, Tastaturfokus und schwebende Schaltflächen beim Scrollen mit Auswahl prüfen. Synthetische E-Mails und einen kontrollierten Anbieter verwenden. Den Beispielablauf in beiden Sprachen nachvollziehen.

**Rücknahme.** Chat-Einstiege, Verarbeitung und Erzeugung der optionalen Hinweise gemeinsam zurücknehmen. Ältere Versionen sollen zusätzliche Felder ignorieren. Prüfen, dass Einstellungen, Bewertungen, Korrekturen und Einzelmail-Chat weiter funktionieren. Bei Bedarf gezielt nur die ergänzten Hinweise entfernen. Veröffentlichung und Änderungen an produktiven Profilen sind nicht Teil dieses Plans.

**Modell für die Umsetzung.** Für die Trennung der Konten, asynchrone Suchen und die Prüfung der übertragenen Daten `gpt-6.2-sol` mit Denkstufe „high“ verwenden. Für abgegrenzte Darstellungs- und Übersetzungsarbeiten mit gezielten Tests ist „medium“ eine kostengünstigere Option. Der Modellkatalog der aktuellen Sitzung führte am 7. Dezember 2026 beide Stufen. Vor der Umsetzung die tatsächliche Auswahl erneut prüfen.
