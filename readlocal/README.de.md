![CTRoadmap](../readmebanner8.png)

<p align="center">
  <a href="https://github.com/NoobCity99/CTRoadmap/stargazers">
    <img src="https://img.shields.io/github/stars/NoobCity99/CTRoadmap?style=for-the-badge&logo=github&color=E53935">
  </a>
  <a href="https://github.com/NoobCity99/CTRoadmap/pkgs/container/ctroadmap">
    <img src="https://img.shields.io/badge/dynamic/json?url=https://ghcr-badge.elias.eu.org/api/NoobCity99/CTRoadmap/ctroadmap&query=downloadCount&label=DOWNLOADS&logo=docker&style=for-the-badge">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Synology-UGreen-green?style=for-the-badge&logo=sega">
  <img src="https://img.shields.io/badge/ARM64-READY-yellow?style=for-the-badge">
</p>

<p align="center">
  <strong>Sprache</strong><br>
  <a href="../README.md"><img src="../frontend/public/assets/i18n/flags/en.svg" width="28" height="28" alt="English" title="English"></a>
  <a href="README.es.md"><img src="../frontend/public/assets/i18n/flags/es.svg" width="28" height="28" alt="Español" title="Español"></a>
  <a href="README.it.md"><img src="../frontend/public/assets/i18n/flags/it.svg" width="28" height="28" alt="Italiano" title="Italiano"></a>
  <a href="README.bg.md"><img src="../frontend/public/assets/i18n/flags/bg.svg" width="28" height="28" alt="Български" title="Български"></a>
  <a href="README.de.md"><img src="../frontend/public/assets/i18n/flags/de.svg" width="28" height="28" alt="Deutsch" title="Deutsch"></a>
  <a href="README.en-GB.md"><img src="../frontend/public/assets/i18n/flags/en-GB.svg" width="28" height="28" alt="English (United Kingdom)" title="English (United Kingdom)"></a>
  <a href="README.fr.md"><img src="../frontend/public/assets/i18n/flags/fr.svg" width="28" height="28" alt="Français" title="Français"></a>
  <a href="README.nl-NL.md"><img src="../frontend/public/assets/i18n/flags/nl-NL.svg" width="28" height="28" alt="Nederlands (Nederland)" title="Nederlands (Nederland)"></a>
  <a href="README.pl.md"><img src="../frontend/public/assets/i18n/flags/pl.svg" width="28" height="28" alt="Polski" title="Polski"></a>
  <a href="README.pt-BR.md"><img src="../frontend/public/assets/i18n/flags/pt-BR.svg" width="28" height="28" alt="Português (Brasil)" title="Português (Brasil)"></a>
  <a href="README.ro.md"><img src="../frontend/public/assets/i18n/flags/ro.svg" width="28" height="28" alt="Română" title="Română"></a>
  <a href="README.zh-TW.md"><img src="../frontend/public/assets/i18n/flags/zh-TW.svg" width="28" height="28" alt="繁體中文（台灣）" title="繁體中文（台灣）"></a>
</p>

<p align="center">
  <a href="#betaversion-mit-docker-installieren"><strong>INSTALLATION</strong></a>
  &nbsp;&nbsp; | &nbsp;&nbsp;
  <a href="#funktionen"><strong>FUNKTIONEN</strong></a>
  &nbsp;&nbsp; | &nbsp;&nbsp;
  <a href="#entwicklung"><strong>ENTWICKLUNG</strong></a>
</p>

Mit CTRoadmap erstellen Sie Diagramme und dokumentieren Ihr **Homelab** auf Ihrem eigenen Server. Erfassen Sie Knoten, Dienste, Speicher, Skripts, Konfigurationen und URLs samt ihren Abhängigkeiten. Wer bisher mit PowerPoint oder anderen Zeichenprogrammen gearbeitet hat, erhält so eine eigenständige Dokumentation. Die Web-App läuft in Docker, lässt sich im Browser bedienen und speichert alles in atlas.json.

CTRoadmap arbeitet lokal und überwacht oder steuert Ihre Systeme nicht. Die neue optionale Funktion **System-Snapshot** liest Infrastrukturdaten nur aus, wenn Sie das Tool selbst auf dem Linux-Host starten. Die Web-App startet keine Scans. Sie prüfen und bestätigen die Vorschläge, bevor sie in den Atlas gelangen.

<table>
  <tr>
    <td><img src="../assets/v11 canvas.png" width="100%" alt="Canvas"></td>
    <td><img src="../assets/v11 hbook.png" width="100%" alt="Code-Editor"></td>
  </tr>
  <tr>
    <td><img src="../assets/v11 prism.png" width="100%" alt="Planungsmodus"></td>
    <td><img src="../assets/v11 rack.png" width="100%" alt="Rack"></td>
  </tr>
</table>

## Betaversion mit Docker installieren

Verwenden Sie unter Linux für die Standardinstallation **das folgende Installationsprogramm**. Es richtet die Docker-App und die Hostkomponenten für Updates und System-Snapshots ein.

### Standardinstallation unter Linux mit Docker

Voraussetzungen

- Linux-Server
- Docker
- Docker Compose v2
- `curl`
- Bash, `sha256sum`, Linux-Standardprogramme und Zertifikate der Zertifizierungsstellen
- Bei Zugriff von einem anderen Gerät aus muss Port 8088 erreichbar sein.

Empfohlene Installation

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_install.sh -o CTR_install.sh
chmod +x CTR_install.sh
./CTR_install.sh
```

Das Installationsprogramm lädt das vertrauenswürdige Updateprogramm `ctr_update.sh` auf den Host herunter und überprüft es. Dieses erstellt die Verzeichnisse, installiert die Snapshot-Tools, konfiguriert Docker Compose, startet CTRoadmap und prüft den Zustand der App. **Das Netzwerk wird dabei nicht gescannt.**

Installation mit einem Befehl

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_install.sh | bash
```

Eigenes Installationsverzeichnis

```bash
CTR_INSTALL_DIR=/opt/ctroadmap-beta ./CTR_install.sh
```

Öffnen Sie nach der Installation folgende Adresse.

```text
http://YOUR-SERVER-IP:8088
```

Standardverzeichnis

```text
~/ctroadmap-beta
```

Das Installationsprogramm verwendet das offizielle Docker-Image der Betaversion.

```text
ghcr.io/noobcity99/ctroadmap:beta
```

Sie müssen weder das Repository klonen noch Python, Node.js, npm oder WhosThere selbst installieren. Die beiden Programme richten die benötigten Komponenten ein.

### Unterstützung für AMD64 und ARM64 ab v0.9

Seit **v0.9.0-beta** läuft CTRoadmap unter Linux auf **AMD64 (x86-64)** und **ARM64 (64-Bit-ARM)**, auch auf ARM-Heimservern, Einplatinencomputern und kompatiblen NAS-Geräten.

Beide Architekturen verwenden das Tag `:beta`. Docker wählt die passende Variante automatisch aus. **Download, Tag und Installation sind identisch.**

Bei der Standardinstallation richten die Hostprogramme auch die passenden Snapshot-Tools ein. Verwenden Sie bei NAS und Portainer weiter das übliche Installations- und Updateverfahren Ihrer Plattform.

### Installation mit Synology, NAS oder Portainer

Sie können CTRoadmap in einer von einem NAS oder Portainer verwalteten Docker-Umgebung bereitstellen. Jede Plattform hat dafür eigene Verfahren.

Beim Abrufen oder Aktualisieren des Images werden das Linux-Updateprogramm und die Snapshot-Tools **weder installiert noch registriert**. Mit **Platform / NAS Managed** sind System-Snapshots in dieser Beta nicht verfügbar.

Anleitung für NAS und Portainer

**https://mariushosting.com/?s=ctroadmap**

### Häufige Verwaltungsbefehle

Für die Standardinstallation unter Linux

```bash
cd ~/ctroadmap-beta
docker compose logs -f
docker compose down
docker compose up -d
./ctr_update.sh
```

Wechseln Sie bei einem anderen Installationsort zuerst in Ihr Verzeichnis.

### Deinstallation

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_uninstall.sh -o CTR_uninstall.sh
chmod +x CTR_uninstall.sh
./CTR_uninstall.sh
```

Standardmäßig wird CTRoadmap beendet. Installation und dauerhaft gespeicherte Daten bleiben erhalten.

Bei einem eigenen Installationspfad

```bash
CTR_INSTALL_DIR='/absolute/install/path' bash ./CTR_uninstall.sh
```

Sichern Sie vor dem vollständigen Löschen alle wichtigen Daten. Bestätigen Sie die Löschung ausdrücklich mit dieser Eingabe.

```text
DELETE
```

<details>
<summary><strong>Deinstallation und Wiederherstellung im Detail</strong></summary>

Das Programm identifiziert die Installation vor dem Löschen eindeutig. Es versucht es zuerst mit normalen Rechten und nutzt `sudo` nur für verbliebene geschützte Dateien, die der Container erstellt hat.

Fehlt die Compose-Konfiguration oder ist sie beschädigt, kann das Programm die Installation anhand der lokalen Verzeichnisse `data` und `exports` oder des erwarteten Containers und seiner Bind-Mounts erkennen. Bei Zweifeln bricht es ab.

Die vollständige Löschung entfernt nur die erkannte Installation und bei eindeutiger Zuordnung den genauen, ungenutzten Imageverweis. Andere Tags, fremde Hilfsdateien, Netzwerke und Testprotokolle bleiben erhalten.

</details>

Standardpfade für Anwendungsdaten, Exporte und die Übergabe von Snapshots

```text
~/ctroadmap-beta/data
~/ctroadmap-beta/exports
~/ctroadmap-beta/imports
```

Das Updateprogramm richtet die Snapshot-Tools auf dem Host unter `~/ctroadmap-beta/tools/` ein.

## Betrieb mit Docker

Verwalten Sie eine **bereits installierte** Instanz mit Docker Compose. Verwenden Sie für eine Neuinstallation unter Linux das Installationsprogramm oben. Weder das Abrufen des Images noch `docker compose up` registriert das Updateprogramm oder installiert die Snapshot-Tools. Die Datei `docker-compose.yml` im Repository ist für Entwicklungsbuilds vorgesehen.

```bash
docker compose up -d
```

Im Browser öffnen

```text
http://localhost:8088
```

Beenden

```bash
docker compose down
```

Protokolle anzeigen

```bash
docker compose logs -f
```

Die **Web-App** informiert nur über Updates und die Einsatzbereitschaft der Snapshot-Funktion. Sie führt weder Shell- oder Docker-Befehle noch Updates oder Scans aus und bindet den Docker-Socket nicht ein. Hostbefehle führen Sie selbst im Terminal aus.

## CTRoadmap aktualisieren

Bei der Linux-Standardinstallation aktualisiert das **Host-Updateprogramm** (`ctr_update.sh`) die App und pflegt die Snapshot-Integration. Ab v0.2.0 kann es sich dabei selbst sicher aktualisieren.

CTRoadmap meldet verfügbare Updates. **Sie entscheiden, wann Sie diese auf dem Host ausführen.** Die Web-App installiert sie nie selbst.

Wählen Sie die animierte Updateschaltfläche in der oberen Leiste oder öffnen Sie

**Einstellungen → Updates & App Data → Updates**

Hier sehen Sie die installierte und die neueste Version, das Updateverfahren, den Status des Updateprogramms, Versionshinweise und das Ergebnis des letzten Hostupdates.

Video zum neuen Verfahren

**https://youtu.be/J1XttoXelqs**

### Linux-Standardinstallation

Führen Sie folgende Befehle aus.

```bash
cd ~/ctroadmap-beta
./ctr_update.sh
```

Verwenden Sie gegebenenfalls Ihr eigenes Installationsverzeichnis.

Bei einem verfügbaren Update kann die Aktion **BACKUP ATLAS + COPY UPDATE COMMAND** erscheinen. Die App speichert den Atlas, startet den Download einer JSON-Sicherung mit Zeitstempel und kopiert den passenden Hostbefehl.

So arbeitet `ctr_update.sh` auf dem Host

- Es prüft Installation, Docker- und Compose-Konfiguration sowie Prozessorarchitektur.
- Es sucht eine kompatible, geprüfte eigene Version und aktualisiert sich bei Bedarf zuerst selbst.
- Es verhindert parallele Updateläufe.
- Es richtet `imports/` schreibgeschützt ein und prüft die Einbindung. Unterstützte eigene Daten- und Exportpfade bleiben erhalten.
- Es installiert oder repariert unter `tools/` die geprüften Snapshot-Tools wie WhosThere und die Programme für lokale Inventarisierung und Normalisierung.
- Es lädt das aktuelle Image, erstellt bei Bedarf den Container neu und prüft `/api/health`.
- Es protokolliert Update- und Integrationsstatus für die Anzeige von Bereitschaft und Ergebnissen.

Derselbe Befehl repariert die Snapshot-Integration auch bei aktuellem Image. Er ändert den Atlas nicht, bereinigt keine Docker-Ressourcen, installiert keine Systempakete, nutzt `sudo` nie unbemerkt und verschiebt die Installation nicht.

Containerupdates werden nicht automatisch rückgängig gemacht. Bei Fehlern bleiben Atlas-Daten und Exporte erhalten. Beachten Sie die Diagnose vor einem erneuten Versuch. Prüfen Sie wichtige Sicherungen vor jedem Update.

### Einmaliger Wechsel vom älteren Updateprogramm

**Host Updater v0.1.1** kann sich nicht selbst aktualisieren. Richten Sie einmalig die mit v0.9 kompatible **v0.2.0** ein. Statt der üblichen Aktion sehen Sie eventuell einen dieser Hinweise.

- **FINISH UPDATE SETUP** — Einrichtung abschließen
- **REPAIR REQUIRED** — Reparatur erforderlich
- **UPDATER REFRESH REQUIRED** — Updateprogramm erneuern
- **LEGACY UPDATE METHOD DETECTED** — Veraltetes Updateverfahren erkannt

**Eine Neuinstallation von CTRoadmap ist unnötig.** Führen Sie den geprüften Einrichtungs- oder Reparaturbefehl aus dem Updatedialog aus. Mit `--register-only` installiert und registriert er nur das Updateprogramm. Er lädt kein App-Image, startet die App nicht neu, ändert Compose nicht und installiert noch keine Snapshot-Tools.

Gehen Sie danach wie folgt vor.

1. Öffnen Sie erneut **Einstellungen → Updates & App Data → Updates** und wählen Sie **Check Now**.
2. Führen Sie den angezeigten Befehl oder im Installationsverzeichnis `./ctr_update.sh` aus.
3. Warten Sie, bis das Update abgeschlossen ist und `imports/` sowie die Snapshot-Tools eingerichtet und geprüft sind. Künftige unterstützte Korrekturen erhält das Updateprogramm über denselben Befehl.

Dies hilft auch nach einer übersprungenen Übergangsversion oder einem reinen Containerupdate. **Das Image allein aktualisiert weder das Hostprogramm noch aktiviert es Snapshots.** Die App muss die Hostintegration zuerst bestätigen.

### Von NAS oder Portainer verwaltete Installationen

Stellen Sie einen solchen Stack **nicht** auf das Linux-Updateprogramm um.

Wählen Sie in den Updateeinstellungen **Platform / NAS Managed** und aktualisieren Sie weiter über Ihre Plattform.

**https://mariushosting.com/?s=ctroadmap**

Der Dialog bietet dann keinen Linux-Hostbefehl an. Das Snapshot-Menü von v0.9 bleibt deaktiviert, da ein Containerupdate allein weder Tools noch Einbindung bereitstellt.

### Updateprüfungen und Erinnerungen

**Check Now** sucht einmalig nach Updates, ohne Hintergrundprüfungen dauerhaft zu aktivieren.

Ist das Updatemanifest nicht erreichbar, können ältere Versionsinformationen sichtbar bleiben. Ausführbare Befehle erscheinen erst wieder nach einer erfolgreichen aktuellen Prüfung.

**Remind Me Later** verschiebt den Hinweis in diesem Browser um 24 Stunden.

Meldet das Hostprogramm einen Fehler, hat **UPDATE FAILED** Vorrang. Prüfen Sie die Ursache vor dem nächsten Versuch.

### Atlas vor dem Update sichern

Der Updatedialog kann vor der Befehlsausführung eine JSON-Sicherung mit Zeitstempel herunterladen. Sie enthält Struktur und Dokumentation des Atlas. Für eine vollständige Sicherung benötigen Sie weitere Dateien aus dem nächsten Abschnitt.

## Daten und Sicherung

CTRoadmap speichert dauerhafte Daten außerhalb des austauschbaren Containers. Der Atlas bleibt bei Containerwechseln erhalten.

### Atlas schnell sichern

Laden Sie mit **Download Your Atlas** / **BACKUP ATLAS** eine übertragbare JSON-Kopie des aktuellen Atlas herunter.

### CTRoadmap vollständig sichern

Sichern Sie **`data/` und `exports/`** für Atlas, hochgeladene Dateien, Einstellungen und erzeugte Dateien. Bewahren Sie auch wichtige Snapshots in `imports/`, die Compose-Konfiguration und gegebenenfalls Ihre `.env` auf. Das Hostprogramm kann `tools/` normalerweise wiederherstellen.

Dieses Beispiel erstellt vom Standardverzeichnis aus eine Sicherung mit Zeitstempel **außerhalb der Installation**.

```bash
cd ~/ctroadmap-beta
backup_dir="$HOME/ctroadmap-backups/$(date +%Y%m%d-%H%M%S)"
mkdir -p "$backup_dir"
cp -a data exports docker-compose.yml "$backup_dir/"
[ ! -d imports ] || cp -a imports "$backup_dir/"
[ ! -f .env ] || cp -a .env "$backup_dir/"
```

Passen Sie bei Bedarf `cd` an. Schützen Sie Sicherungen mit Zugangscode oder privaten Einstellungen. Lagern Sie wichtige Sicherungen vor einer Deinstallation oder destruktiven Änderungen am Host außerhalb der Installation.

Dauerhaft gespeicherte Daten und Hilfsprogramme

- `data/atlas.json` — Maßgeblicher Atlas mit Kacheln, Beziehungen, Familien, Stapeln, Racks, Abläufen, Handbucheinstellungen und Ebenen
- `data/history/` — Fortlaufender Verlauf für Rückgängig und Wiederholen
- `data/assets/icons/` — Hochgeladene Symbole der Bibliothek
- `data/assets/handbook/` — Handbuchlogos
- `data/auth.json` — Lokaler Zugangscode und Sitzungsstatus bei aktivem Schutz
- `data/update_state.json` — Updateeinstellungen und zwischengespeicherte Hinweise
- `data/host_updater_state.json` — Registrierung, letztes Ergebnis und Snapshot-Status
- `exports/` — Exporte in Markdown, YAML, Mermaid, PDF und weiteren Formaten
- `imports/ctr-system-snapshot.json` — Letzter per Hostbefehl erstellter Snapshot, optional zur späteren Prüfung
- `tools/` — Geprüfte, normalerweise wiederherstellbare Hosttools

Die portable JSON-Datei enthält weder hochgeladene Bilder noch Anmeldeeinstellungen, Verlauf, Updatestatus, Snapshots oder Exporte.

Über die Symbolleiste können Sie Atlas-Änderungen auch nach Browser- und Containerneustarts rückgängig machen und wiederholen. `data/atlas.json` lässt sich weiterhin einzeln kopieren und importieren.

# Funktionen

## Lokaler Zugangscode

Die optionale Anmeldung an der Weboberfläche ist deaktiviert, bis Sie einen Code einrichten.

Unter **Einstellungen → Passcode** können Sie den Code einrichten oder ändern, diesen Browser oder alle aktiven Sitzungen abmelden und den Schutz entfernen.

Der Code schützt den lokalen Anwendungszugriff. Sichern Sie Netzwerk und Host zusätzlich ab, wenn die App außerhalb eines vertrauenswürdigen LANs oder VPNs erreichbar ist.

## Funktionsübersicht

### Canvas-Editor

Auf dem Canvas dokumentieren Sie das Zusammenspiel Ihrer Systeme.

- Erstellen, bearbeiten, duplizieren, löschen, verschieben, suchen und filtern Sie Kacheln.
- Erfassen Sie Knoten, Dienste, Container, Laufwerke, Einhängepunkte, Skripts, Konfigurationen, Verweise auf Geheimnisse, Abläufe, IoT-Geräte, URLs, Prüfungen und Notizen.
- Legen Sie primäre Knoten fest und ordnen Sie untergeordnete Kacheln darunter an.
- Bearbeiten Sie Beziehungstypen, Beschriftungen, Notizen, Endpunkte, Ports und Richtung.
- Ziehen Sie eine Verbindung zwischen Kacheln, um **Beziehung erstellen** zu öffnen. Wählen Sie die Hierarchie mit oder ohne übergeordneten Knoten und den Verbindungstyp. Nur gültige Optionen für Hierarchie und Familie stehen zur Wahl.
- Führen Sie Linien durch Kacheln oder um sie herum.
- Sperren Sie den Canvas beim Navigieren gegen versehentliche Änderungen.
- Dokumentieren Sie Prüfbefehle und Sollwerte ohne Ausführung.
- Nutzen Sie die automatische Speicherung oder speichern Sie sofort mit **Speichern**.

### Abläufe und Verantwortungsbereiche

Dokumentieren Sie Prozesse direkt bei den beteiligten Systemen.

- Fügen Sie über **Kachelpalette** einen Ablauf hinzu, markieren Sie ihn und wählen Sie **Ablauf-Arbeitsbereich öffnen**.
- Erstellen Sie bearbeitbare Bahnen mit Prozess, Entscheidung, Wartezeit, Benutzeraktion, Start, Ende und Notiz.
- Verschieben und verbinden Sie Elemente auch über Bahngrenzen hinweg.
- Verknüpfen Sie Bahnen mit Kacheln oder Familien.
- Bearbeiten Sie Dokumentation, Bahnen, Elemente, Verbindungen und Atlas-Verweise im Arbeitsbereich.
- Öffnen Sie das Swimlane-Diagramm schreibgeschützt im Handbuch und exportieren Sie es vollständig als PNG.
- Durch ihren Lebenszyklus gesperrte Abläufe sind nur lesbar.

Ältere schrittbasierte Abläufe bleiben bearbeitbar. Neue verwenden Bahnen. CTRoadmap führt weder dokumentierte Abläufe noch Prüfungen aus.

### Handbuch

Das Handbuch erschließt technische Dokumentation, Konfiguration, Netzwerk und Hardware direkt aus dem Atlas, ohne eine zweite Kopie zu führen.

- **Struktur.** Navigieren Sie nach primärem Knoten, Familie, Hierarchie und Beziehung. Wechseln Sie zwischen Einträgen und Canvas-Kacheln und lesen Sie zugehörige Ablaufdiagramme.
- **NotePages.** Legen Sie je Kachel benannte Seiten für Text, Markdown oder Konfiguration und Code an. Sortieren Sie Registerkarten und bearbeiten Sie importierte Snapshot-Texte.
- **Code-Editor.** Bearbeiten Sie Skripts und Konfigurationen im Handbuch oder ganzseitig. Nutzen Sie Syntaxhervorhebung für 30 Sprachen, Entwürfe, Codevergleich und Konfigurationsprüfungen. Beim Wechsel bleiben Position und lokaler Verlauf erhalten.
- **HyperNotes.** Verweisen Sie mit `@@` in Markdown auf Kacheln oder fügen Sie aktuelle Feldwerte in Notizen und Code ein. Links funktionieren im Handbuch und in unterstützten PDFs.
- **Adressbuch.** Sammeln und öffnen Sie erkannte IP-Adressen, Domänen und URLs aus unterstützten Feldern und springen Sie zur Quelle zurück.
- **Hardware.** Schlagen Sie Rackgeräte, Ports, Patchfelder, Kabelpläne, Laufwerksschächte und Serverspeicher nach.
- **Export.** Speichern Sie Seiten und Entwürfe als PDF, Text, Markdown oder passende Code- und Konfigurationsdatei. Erstellen Sie Handbuch-PDFs mit Deckblatt, Navigation, hierarchischem Inhaltsverzeichnis, Lesezeichen und wählbaren Bänden und Abschnitten für Adressbuch, Bahnen, Verkabelung und optionale Snapshots.
- **Anpassung.** Ergänzen Sie Ihr Logo und lesen Sie das Handbuch in der schreibgeschützten Mobilansicht.

### Rack-Editor

Bilden Sie Geräte, Anschlüsse und Speicher physisch ab. Die logische Hierarchie auf dem Canvas bleibt unverändert.

- **Anordnung.** Platzieren Sie Geräte auf bestimmten Höheneinheiten vorne, hinten oder beidseitig. Verknüpfen Sie Kacheln oder erstellen Sie lokale Komponenten.
- **Einbau.** Stellen Sie Breite und Tiefe ein. Prüfen Sie beim Ziehen die Passform und nutzen Sie freie Plätze adaptiv, bei geeigneten Geräten auch oberhalb des Racks.
- **Verkabelung.** Definieren Sie Ports und verbinden Sie kompatible Geräte für DATA, VIDEO und POWER einschließlich PoE. Verfolgen Sie Kabel über Patchfelder, Rückplatinen, Rackseiten und mehrere Teilstrecken. Bei vorübergehend getrennten Endpunkten bleibt die Dokumentation erhalten.
- **Verfolgung.** Prüfen Sie Verbindungen und Stromkreise in der Verbindungstabelle. Markieren Sie Geräte oder Ports, um zugehörige Kabelwege hervorzuheben.
- **Speicher.** Ordnen Sie direkte und über Rückplatinen angebundene Schächte sowie nummerierte Serversteckplätze Geräten zu und dokumentieren Sie sie im Handbuch.
- **Blenden.** Nutzen Sie Schemata oder Bilder, erstellen Sie ABS-Blindblenden und gestalten Sie Lüfter und Gitter.
- **Aussehen.** Wählen Sie Farben, Hintergründe, Oberflächen, Griffe, Rollen, Gerätedesign und Grafiken.
- **Ausgabe.** Prüfen Sie Racks am Desktop oder mobil, erzeugen Sie Bilder und nutzen Sie Geräte-, Kabel- und Speicherdaten im Handbuch und in unterstützten PDFs.

### Ebenen

Speichern Sie gezielte Ansichten desselben Atlas. Erstellen, bearbeiten, benennen und löschen Sie Ebenen. Filtern Sie nach Kacheltyp, Lebenszyklus, Familie und sichtbaren Beziehungen. Wechseln Sie bei Bedarf das unterstützte Layout, ohne Objekte zu duplizieren oder zu löschen.

### Planungsmodus

Entwerfen Sie künftige Kacheln und Beziehungen getrennt vom laufenden Betrieb. Die Darstellung unterscheidet geplante von aktiven Systemen. Schalten Sie fertige Elemente auf aktiv.

### Familien

Gruppieren Sie Kacheln in benannten, farblich gekennzeichneten Bereichen. Verwenden Sie Familien im Handbuch und in Ebenenfiltern. Verschieben oder skalieren Sie den Bereich, ohne Beziehungen zu ändern.

### Stapel

Fassen Sie gleichrangige Kacheln unter einem Knoten und unterstützte Unterelemente von Einhängepunkten platzsparend zusammen. Erweitern, fokussieren oder lösen Sie Stapel, ohne Objekte oder Beziehungen zu ändern.

### System-Snapshot und INGEST

Starten Sie bei Bedarf einen einzelnen LAN-Scan mit **WhosThere** und die **lokale Linux-Inventarisierung** für Dienste, Container, Netzwerke, Speicher und Einhängepunkte. Die Hosttools prüfen und bündeln die Ergebnisse schreibgeschützt. Dienste und Atlas bleiben unberührt.

1. **Erfassen.** Wählen Sie unter **Importieren → System-Snapshot** die Option **COPY COMMAND**. Führen Sie den Befehl selbst im Linux-Terminal oder per SSH aus. Die Web-App startet ihn nicht.
2. **Vorbereiten.** Die Tools schreiben `imports/ctr-system-snapshot.json`. Docker bindet die Datei schreibgeschützt ein. Der Dialog wartet auf eine neuere gültige Datei und bietet dann **REVIEW SNAPSHOT** an. Sie können auch die vorhandene Datei später prüfen.
3. **Prüfen.** Wählen Sie in INGEST die gewünschten Funde, passen Sie Typen und Hierarchie an und klären Sie mögliche Übereinstimmungen mit vorhandenen Kacheln. Prüfen Sie Details vor der Freigabe.
4. **Importieren.** Mit **IMPORT SELECTIONS** fügen Sie bestätigte Elemente hinzu. Nur mit **Replace the current Atlas with this ingest** ersetzen Sie den Atlas. Ein Scan allein fügt nichts hinzu.

Die Übergabe verwendet ausschließlich **`ctr-system-snapshot.json`**. Kopien wie `ctr-system-snapshot (1).json` werden ignoriert. Es gibt weder Scanverlauf noch Dauerüberwachung. Nur eine neuere Datei ersetzt die bisherige. Archivieren Sie umbenannte Kopien separat. Bearbeiten Sie die Dokumentation nach dem Import in den NotePages des Handbuchs.

**Verfügbarkeit.** Das Hostprogramm richtet Tools und schreibgeschützte Einbindung unter Linux ein. Bis zur Bestätigung, etwa nach einem reinen Imageupdate, bleibt **Importieren → System-Snapshot** gesperrt und verweist auf die Updateanleitung. Die Beta v0.9 unterstützt Snapshots mit **Platform / NAS Managed** nicht.

### Import und Export

**Atlas sichern und wiederherstellen**

- Laden Sie den Atlas als portable JSON-Datei herunter. Prüfen Sie beim Import die Validierung und Vorschau vor dem Ersetzen.

**System-Snapshot und INGEST**

- Scannen Sie auf Wunsch, prüfen Sie die Auswahl und ergänzen oder ersetzen Sie den Atlas. Siehe [System-Snapshot und INGEST](#system-snapshot-und-ingest).

**LLM-gestützter Import**

- Laden Sie über **Importieren → LLM-gestützter Import** den **LLM Ingest Guide** herunter.
- Geben Sie die Anleitung zusammen mit Inventar oder Dokumentation an ein externes Sprachmodell Ihrer Wahl. Lassen Sie `atlas.json` erstellen und prüfen und importieren Sie die Datei über **Importieren → Atlas als JSON importieren**.
- CTRoadmap startet und kontaktiert kein Modell. **Der JSON-Import ersetzt nach Bestätigung den Atlas.** Snapshots ergänzen ihn standardmäßig.

**Dokumentation**

- Exportieren Sie Markdown, YAML oder Mermaid sowie das Handbuch als formatiertes PDF mit optionalem Adressbuch, Bahnen, Snapshots und Inhaltsverzeichnis.

**Bilder**

- Konfigurieren Sie Titel und Titelkarte und exportieren Sie die gesamte aktive Ebene mit Formatierung als PNG.
- Exportieren Sie ein vollständiges Ablaufdiagramm über den Handbucheintrag als PNG.

Für Bilder, Anmeldeeinstellungen, Verlauf, Updatestatus und frühere Exporte benötigen Sie zusätzlich zur Atlas-JSON-Datei eine vollständige Sicherung.

### Mobilansicht

Auf Smartphone und Tablet können Sie folgende Inhalte per Touch schreibgeschützt und ohne versehentliche Änderungen nachschlagen.

- Canvas
- Handbuch
- Rack
- Abläufe und Swimlane-Diagramme

### Darstellung

Wählen Sie unter **Einstellungen → Appearance / Themes** zwischen **CLASSIC** und **ZIMA**. Prüfen Sie Canvas-Designs und Hintergründe in der Vorschau. Weisen Sie Kacheln integrierte oder hochgeladene Symbole aus der Bibliothek zu. Die Darstellung von Canvas und Linien hat keinen Einfluss auf den Atlas.

### Einstellungen und Verwaltung

Der zentrale Dialog enthält folgende Bereiche.

- **APPEARANCE / THEMES** — App-Darstellung, Canvas-Designs und Hintergründe
- **UPDATES & APP DATA** — Updates, Hoststatus, Prüfungen und App-Metadaten
- **PREFERENCES** — Bedienung und Oberfläche
- **DEBUG LOG** — Diagnoseprotokoll anzeigen oder exportieren
- **PASSCODE** — Zugangscode und Sitzungen

Hier finden Sie auch Tutorials und Communitylinks. Schritte, Prüfbefehle und Sollwerte dienen nur der Dokumentation.

## Entwicklung

### Getrennte Quellcodebasis

CTRoadmap folgt einem **Open-Core-Modell**. Das öffentliche Repository konzentriert sich auf Canvas und Diagramme. Die vollständige App mit Handbuch, Rack- und Mobilansicht entsteht in einem privaten Repository und wird als öffentliches Docker-Image ausgeliefert.

Der öffentliche Code deckt die ausgelieferte App nur teilweise ab und kann bei Diagrammen hinterherhinken. Ich möchte den öffentlichen Canvas schrittweise an die aktuelle Version angleichen und weitere Funktionen flexibel entwickeln.

**Beiträge.** Öffnen Sie vor größeren Änderungen zur Übernahme ins Projekt ein Issue oder eine Diskussion, da die Codebasen voneinander abweichen.

### Entwicklung mit RailCoding

Ich entwickle CTRoadmap mit dem Programmieragenten CODEX nach einer Methode, die ich **RailCoding** nenne. Planung und Entwurf erfolgen in einem ChatGPT-Projekt. CODEX erhält die fertigen Spezifikationen. Anschließend teste ich umfassend.

Ich lege Anforderungen, Architektur, Design und Grenzen fest und prüfe die Umsetzung anhand überschaubarer Aufgaben.

1. **Planen.** Verhalten, Umfang, Grenzen und Abnahmekriterien schriftlich festhalten.
2. **Rahmen festlegen.** Dokumentation, Architektur und `AGENTS.md` beachten und bestehende Funktionen schützen.
3. **Schrittweise umsetzen.** Code und Architekturfolgen in kleinen Etappen prüfen.
4. **Testen.** Schemas, Schnittstellen und Kompatibilität prüfen, automatisierte Tests, Builds und manuelle Funktionstests durchführen.
5. **Nachbessern.** Fehler untersuchen, Regressionen beheben, Verhalten prüfen und Änderungen vor dem nächsten Schritt dokumentieren.

CODEX schreibt 99 % des Codes. **Menschen entscheiden über Design, Entwicklungsrichtung, Testprioritäten und Freigabe.**

Auch so können Fehler auftreten. Bewährte Entwicklungspraktiken bleiben wichtig. Das wiederholbare Verfahren hilft, Fehler vor der Auslieferung zu finden und die technische Verantwortung bei KI-Unterstützung zu wahren.

## Tastenkombinationen

| Tasten | Aktion |
| --- | --- |
| `Ctrl/Cmd + S` | Sofort speichern |
| `Ctrl/Cmd + D` | Ausgewählte Kachel duplizieren |
| `Delete / Backspace` | Ausgewählte Kachel oder Beziehung löschen |
| `/` | Suche fokussieren |
| `Escape` | Auswahl aufheben |

## API

<details>
<summary><strong>Erweiterte API-Referenz</strong></summary>

```text
GET  /api/health
GET  /api/app/version
GET  /api/app/update
GET  /api/app/update?force=true
PUT  /api/app/update/settings

GET  /api/auth/status
POST /api/auth/setup
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/change-passcode
POST /api/auth/remove-passcode
POST /api/auth/logout-all

GET  /api/atlas
PUT  /api/atlas
POST /api/atlas/preview
GET  /api/atlas/history
POST /api/atlas/history/undo
POST /api/atlas/history/redo

GET  /api/system-snapshot/status
POST /api/system-snapshot/review

POST   /api/assets/icons
GET    /api/assets/icons
GET    /api/assets/icons/{filename}
DELETE /api/assets/icons/{filename}
POST   /api/assets/handbook/logo
GET    /api/assets/handbook/logo/{filename}

POST /api/export/{format}
GET  /api/export/{format}/download
POST /api/export/handbook/pdf
GET  /api/export/handbook/pdf/download

GET  /api/debug/log
POST /api/debug/log/clear
```

Der Server exportiert `markdown`, `yaml` und `mermaid`. Handbuch-PDFs verwenden eigene Endpunkte. PNGs für Canvas und Abläufe entstehen direkt im Browser ohne Exportendpunkt. Die Snapshot-Endpunkte lesen und prüfen lokale Daten, starten aber keine Hostscans.

</details>

## Lizenz

Für CTRoadmap gilt die Apache License 2.0. Siehe [LICENSE](../LICENSE).

## Mitwirkende

- NoobCity99
- OpenAi CODEX
