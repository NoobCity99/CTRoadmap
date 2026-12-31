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
  <strong>Taal</strong><br>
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
  <a href="#de-bètaversie-installeren-met-docker"><strong>INSTALLATIE</strong></a>
  &nbsp;&nbsp; | &nbsp;&nbsp;
  <a href="#functies"><strong>FUNCTIES</strong></a>
  &nbsp;&nbsp; | &nbsp;&nbsp;
  <a href="#ontwikkeling"><strong>ONTWIKKELING</strong></a>
</p>

Met CTRoadmap maakt u diagrammen en documenteert u uw **thuislab** op uw eigen server. Ga verder dan een tekening in PowerPoint en leg knooppunten, services, opslag, scripts, configuraties en URL’s met hun onderlinge afhankelijkheden vast. De zelfstandige webapp draait in Docker, werkt in uw browser en bewaart uw documentatie in atlas.json.

CTRoadmap werkt lokaal en bewaakt of bestuurt uw systemen niet. De nieuwe optie **Momentopname van het systeem** leest alleen gegevens uit als u het hulpprogramma zelf op de Linux-host uitvoert. De webapp start geen scans en voegt niets automatisch toe. U beoordeelt de voorstellen en keurt ze goed voordat ze in de atlas worden opgeslagen.

<table>
  <tr>
    <td><img src="../assets/v11 canvas.png" width="100%" alt="Canvas"></td>
    <td><img src="../assets/v11 hbook.png" width="100%" alt="Code-editor"></td>
  </tr>
  <tr>
    <td><img src="../assets/v11 prism.png" width="100%" alt="Planningsmodus"></td>
    <td><img src="../assets/v11 rack.png" width="100%" alt="Rack"></td>
  </tr>
</table>

## De bètaversie installeren met Docker

Gebruik voor een standaardinstallatie onder Linux **het onderstaande installatieprogramma**. Dit configureert de Docker-app en de hostonderdelen voor updates en momentopnamen.

### Standaardinstallatie onder Linux met Docker

Vereisten

- Linux-server
- Docker
- Docker Compose v2
- `curl`
- Bash, `sha256sum`, standaardhulpprogramma’s voor Linux en CA-certificaten
- Een bereikbare poort 8088 voor toegang vanaf een ander apparaat

Aanbevolen installatie

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_install.sh -o CTR_install.sh
chmod +x CTR_install.sh
./CTR_install.sh
```

Het installatieprogramma downloadt en controleert het vertrouwde updateprogramma `ctr_update.sh` voor de host. Dat maakt de mappen, installeert de hulpmiddelen voor momentopnamen, configureert Docker Compose, start CTRoadmap en controleert of de app werkt. **Tijdens de installatie wordt het netwerk niet gescand.**

Installeren met één opdracht

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_install.sh | bash
```

Een andere installatiemap kiezen

```bash
CTR_INSTALL_DIR=/opt/ctroadmap-beta ./CTR_install.sh
```

Open na de installatie het volgende adres.

```text
http://YOUR-SERVER-IP:8088
```

Standaardmap

```text
~/ctroadmap-beta
```

Het installatieprogramma gebruikt de officiële Docker-installatiekopie van de bètaversie.

```text
ghcr.io/noobcity99/ctroadmap:beta
```

U hoeft de opslagplaats niet te klonen of zelf Python, Node.js, npm of WhosThere te installeren. De installatie- en updateprogramma’s regelen de benodigde onderdelen.

### Ondersteuning voor AMD64 en ARM64 vanaf v0.9

Sinds **v0.9.0-beta** werkt CTRoadmap onder Linux op **AMD64 (x86-64)** en **ARM64 (64-bits ARM)**, waaronder thuisservers met ARM, computers op één printplaat en compatibele NAS-apparaten.

Beide architecturen gebruiken de tag `:beta`. Docker kiest automatisch de juiste versie. **U hebt geen aparte download, tag of installatieprocedure nodig.**

Bij de standaardinstallatie krijgt u ook de passende hulpmiddelen voor momentopnamen. Gebruik op een NAS of in Portainer de gebruikelijke installatie- en updateprocedure van uw platform.

### Installatie op Synology, NAS of Portainer

U kunt CTRoadmap implementeren in een Docker-omgeving die een NAS of Portainer beheert. Elk platform heeft eigen procedures voor installatie en containerbeheer.

Als u zo de installatiekopie ophaalt of bijwerkt, worden het updateprogramma voor de Linux-host en de hulpprogramma’s voor momentopnamen **niet geïnstalleerd of geregistreerd**. In deze bèta zijn momentopnamen niet beschikbaar met **Platform / NAS Managed**.

Instructies voor NAS en Portainer

**https://mariushosting.com/?s=ctroadmap**

### Veelgebruikte beheeropdrachten

Voor een standaardinstallatie onder Linux

```bash
cd ~/ctroadmap-beta
docker compose logs -f
docker compose down
docker compose up -d
./ctr_update.sh
```

Pas de eerste regel aan als u een andere installatiemap gebruikt.

### Verwijderen

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_uninstall.sh -o CTR_uninstall.sh
chmod +x CTR_uninstall.sh
./CTR_uninstall.sh
```

Standaard stopt het verwijderprogramma CTRoadmap en blijven de installatie en de permanente gegevens bewaard.

Bij een aangepaste installatie

```bash
CTR_INSTALL_DIR='/absolute/install/path' bash ./CTR_uninstall.sh
```

Maak eerst een back-up van alles wat u wilt behouden. Typ voor volledige verwijdering ter bevestiging het volgende woord.

```text
DELETE
```

<details>
<summary><strong>Geavanceerd verwijderen en herstellen</strong></summary>

Het programma bepaalt vóór verwijdering om welke installatie het gaat. Het probeert eerst de gewone procedure en gebruikt `sudo` alleen als er beveiligde bestanden overblijven die de container heeft gemaakt.

Ontbreekt de Compose-configuratie of is deze beschadigd, dan kan het programma de installatie herkennen aan de lokale mappen `data` en `exports` of de verwachte container en bijbehorende bind mounts. Bij twijfel stopt het verwijderen.

Bij volledige verwijdering verdwijnen alleen de herkende installatie en, bij eenduidige identificatie, de exacte ongebruikte verwijzing naar de installatiekopie. Andere tags, losstaande hulpbestanden, netwerken en testlogboeken blijven behouden.

</details>

Standaardmappen voor appgegevens, exportbestanden en de overdracht van momentopnamen

```text
~/ctroadmap-beta/data
~/ctroadmap-beta/exports
~/ctroadmap-beta/imports
```

Het updateprogramma plaatst de hulpmiddelen voor momentopnamen op de host in `~/ctroadmap-beta/tools/`.

## Uitvoeren met Docker

Beheer een **al geïnstalleerd** exemplaar met Docker Compose. Gebruik voor een nieuwe Linux-installatie het installatieprogramma hierboven. Alleen de installatiekopie ophalen of `docker compose up` uitvoeren registreert het updateprogramma niet en installeert geen hulpmiddelen voor momentopnamen. Het bestand `docker-compose.yml` in de broncode is bedoeld voor ontwikkelversies.

```bash
docker compose up -d
```

Openen in de browser

```text
http://localhost:8088
```

Stoppen

```bash
docker compose down
```

Logboeken bekijken

```bash
docker compose logs -f
```

De **webapp** toont alleen informatie over updates en de beschikbaarheid van momentopnamen. De app voert geen shell- of Docker-opdrachten uit, start geen updateprogramma of scan en koppelt de Docker-socket niet. U voert hostopdrachten zelf in de terminal uit.

## CTRoadmap bijwerken

Bij een standaardinstallatie onder Linux werkt het **updateprogramma voor de host** (`ctr_update.sh`) de app bij en onderhoudt het de integratie voor momentopnamen. Vanaf v0.2.0 kan het zichzelf tijdens een gewone update veilig bijwerken.

CTRoadmap meldt beschikbare updates. **U bepaalt wanneer u iets op de host uitvoert.** De webapp voert de update nooit zelf uit.

Kies de bewegende updateknop op de bovenste balk of open

**Instellingen → Updates & App Data → Updates**

Hier ziet u de huidige en nieuwste versie, de updatemethode, de status van het updateprogramma, releaseopmerkingen en het resultaat van de laatste hostupdate.

Video over het nieuwe proces

**https://youtu.be/J1XttoXelqs**

### Standaardinstallaties onder Linux

Voer deze opdrachten uit. Pas zo nodig het installatiepad aan.

```bash
cd ~/ctroadmap-beta
./ctr_update.sh
```

Als er een update is, kan **BACKUP ATLAS + COPY UPDATE COMMAND** verschijnen. De app slaat de atlas op, start de download van een JSON-back-up met tijdstempel en kopieert de opdracht die u op de host kunt uitvoeren.

Dit doet `ctr_update.sh` op de host.

- Controleert de installatie, de Docker- en Compose-configuratie en de ondersteunde architectuur.
- Zoekt naar een gecontroleerde, compatibele versie van zichzelf en kan die eerst installeren.
- Voorkomt dat updates tegelijk worden uitgevoerd.
- Maakt en controleert de alleen-lezenkoppeling voor `imports/` met behoud van ondersteunde aangepaste koppelingen voor gegevens en export.
- Installeert of herstelt de gecontroleerde hulpprogramma’s in `tools/`, waaronder WhosThere en de hulpmiddelen voor lokale inventarisatie en normalisatie.
- Haalt de huidige installatiekopie op, maakt de container zo nodig opnieuw en controleert `/api/health`.
- Legt de update- en integratiestatus vast voor de weergave van beschikbaarheid en eerdere resultaten.

Dezelfde opdracht herstelt de integratie voor momentopnamen ook als de app al actueel is. Het programma wijzigt de atlas niet, ruimt geen Docker-resources op, installeert geen systeempakketten, gebruikt `sudo` nooit ongemerkt en verplaatst de installatie niet.

Een containerupdate wordt niet automatisch teruggedraaid. Bij fouten blijven de atlasgegevens en exportbestanden behouden. Bekijk de diagnose voordat u het opnieuw probeert. Controleer belangrijke back-ups vóór de update.

### Eenmalig overstappen van het oude updateprogramma

**Host Updater v0.1.1** kan zichzelf niet bijwerken. Stel eenmalig de met v0.9 compatibele **v0.2.0** in. Op de plaats van de gewone updateactie kan een van deze meldingen staan.

- **FINISH UPDATE SETUP** — Rond de configuratie af
- **REPAIR REQUIRED** — Herstel vereist
- **UPDATER REFRESH REQUIRED** — Vernieuw het updateprogramma
- **LEGACY UPDATE METHOD DETECTED** — Oude updatemethode gevonden

**U hoeft CTRoadmap niet opnieuw te installeren.** Voer de gecontroleerde installatie- of herstelopdracht op het updatescherm uit. Met `--register-only` wordt alleen het compatibele updateprogramma geïnstalleerd en geregistreerd. De opdracht haalt geen nieuwe installatiekopie op, start de app niet opnieuw, wijzigt Compose niet en installeert nog geen hulpmiddelen voor momentopnamen.

Ga daarna als volgt verder.

1. Ga terug naar **Instellingen → Updates & App Data → Updates** en kies **Check Now**.
2. Voer de getoonde opdracht uit of gebruik `./ctr_update.sh` in de installatiemap.
3. Laat het programma de update afronden en de koppeling `imports/` en de hulpmiddelen installeren of controleren. Latere ondersteunde patches lopen via de normale updateopdracht.

Dit werkt ook als u een overgangsversie hebt overgeslagen of alleen de container hebt bijgewerkt. **De installatiekopie alleen werkt het hostprogramma niet bij en schakelt momentopnamen niet in.** De app moet eerst de integratie bevestigen.

### Installaties onder beheer van NAS of Portainer

Schakel voor zo’n stack **niet** over op het Linux-updateprogramma.

Kies **Platform / NAS Managed** in de update-instellingen en blijf de gewone procedure van uw platform volgen.

**https://mariushosting.com/?s=ctroadmap**

In het updatevenster ontbreekt dan de Linux-opdracht. Het menu voor momentopnamen van v0.9 blijft uitgeschakeld omdat een containerupdate alleen de benodigde hulpmiddelen en koppeling niet instelt.

### Updatecontroles en herinneringen

Met **Check Now** controleert u eenmalig op updates zonder permanente achtergrondcontroles in te schakelen.

Als het updatemanifest onbereikbaar is, kan oudere informatie zichtbaar blijven. Opdrachten verschijnen pas weer na een geslaagde actuele controle.

Met **Remind Me Later** stelt u de melding in deze browser 24 uur uit.

Bij een mislukte hostupdate krijgt **UPDATE FAILED** voorrang. Bekijk de fout voordat u het opnieuw probeert.

### De atlas vóór een update opslaan

Download in het updatevenster een JSON-back-up met tijdstempel voordat u de opdracht uitvoert. De kopie bevat de structuur en documentatie van de atlas. Zie de volgende sectie voor alle overige bestanden.

## Gegevens en back-ups

Permanente gegevens staan buiten de vervangbare container. Uw atlas blijft dus behouden als u de container bijwerkt of vervangt.

### Snelle back-up van de atlas

Download met **Download Your Atlas** / **BACKUP ATLAS** een overdraagbare JSON-kopie van uw huidige atlas.

### Volledige back-up van CTRoadmap

Bewaar **`data/` en `exports/`** voor het herstel van de atlas, uploads, instellingen en gegenereerde bestanden. Neem ook belangrijke momentopnamen in `imports/`, de Compose-configuratie en een eventueel aangepast `.env`-bestand mee. Het updateprogramma kan `tools/` doorgaans opnieuw installeren.

Dit voorbeeld maakt vanuit de standaardmap een back-up met tijdstempel **buiten de installatiemap**.

```bash
cd ~/ctroadmap-beta
backup_dir="$HOME/ctroadmap-backups/$(date +%Y%m%d-%H%M%S)"
mkdir -p "$backup_dir"
cp -a data exports docker-compose.yml "$backup_dir/"
[ ! -d imports ] || cp -a imports "$backup_dir/"
[ ! -f .env ] || cp -a .env "$backup_dir/"
```

Pas zo nodig de eerste `cd` aan. Beveilig back-ups met een toegangscode of privé-instellingen. Bewaar belangrijke kopieën buiten de installatiemap voordat u de installatie verwijdert of ingrijpende wijzigingen op de host aanbrengt.

Permanente gegevens en hulpmiddelen

- `data/atlas.json` — Hoofdatlas met tegels, relaties, families, stapels, racks, stromen, handboekinstellingen en lagen
- `data/history/` — Doorlopende geschiedenis voor ongedaan maken en opnieuw uitvoeren
- `data/assets/icons/` — Via de bibliotheek geüploade pictogrammen
- `data/assets/handbook/` — Handboeklogo’s
- `data/auth.json` — Lokale toegangscode-instellingen en sessiestatus indien ingeschakeld
- `data/update_state.json` — Update-instellingen en meldingen in de cache
- `data/host_updater_state.json` — Registratie van het updateprogramma, laatste resultaat en status van de integratie
- `exports/` — Markdown, YAML, Mermaid, PDF en andere exportbestanden
- `imports/ctr-system-snapshot.json` — Laatste momentopname na uitvoering van de hostopdracht, eventueel te bewaren voor later
- `tools/` — Gecontroleerde hosthulpmiddelen die u doorgaans opnieuw kunt installeren

De losse JSON-kopie bevat geen geüploade afbeeldingen, verificatie-instellingen, geschiedenis, updatestatus, momentopnamen of exportbestanden.

Met de werkbalk kunt u atlaswijzigingen ook na een herstart van browser of container ongedaan maken en opnieuw uitvoeren. U kunt `data/atlas.json` afzonderlijk kopiëren of importeren.

# Functies

## Lokale toegangscode

De optionele verificatie voor de webinterface staat uit totdat u een code instelt.

Via **Instellingen → Passcode** maakt of wijzigt u de code, meldt u deze browser of alle actieve sessies af en verwijdert u de beveiliging.

Dit regelt de toegang tot de lokale app. Beveilig ook het netwerk en de host als u toegang van buiten een vertrouwd LAN of VPN toestaat.

## Functieoverzicht

### Canvaseditor

Op het canvas legt u de samenhang van uw thuislab vast.

- Maak, bewerk, dupliceer, verwijder, versleep, zoek en filter tegels.
- Modelleer knooppunten, services, containers, schijven, koppelpunten, scripts, configuraties, verwijzingen naar geheimen, stromen, IoT-apparaten, URL’s, controles en notities.
- Wijs primaire knooppunten aan en plaats onderliggende tegels bij hun systeem.
- Kies relatietypen en bewerk labels, notities, eindpunten, poorten en richting.
- Sleep een verbinding tussen tegels om **Relatie maken** te openen. Kies de structuur, met of zonder bovenliggend element, en het verbindingstype. Alleen geldige opties voor de hiërarchie en familie verschijnen.
- Leid lijnen door of om tegels heen.
- Vergrendel het canvas om tijdens het navigeren niets per ongeluk te wijzigen.
- Leg controleopdrachten en verwachte resultaten vast zonder ze uit te voeren.
- Gebruik automatisch opslaan of kies **Opslaan** om direct op te slaan.

### Stroomtegels en zwembanen

Beschrijf werkprocessen bij de betrokken systemen in de atlas.

- Voeg via **Tegelpalet** een stroom toe, selecteer deze en kies **Werkruimte voor stromen openen**.
- Maak bewerkbare banen met een proces, beslissing, wachttijd, gebruikersactie, begin, einde en notitie.
- Sleep elementen tussen banen en verbind ze tot een visuele werkstroom.
- Koppel banen aan tegels of families.
- Bewerk documentatie, banen, elementen, verbindingen en atlasverwijzingen in de werkruimte.
- Open het zwembaandiagram in de alleen-lezenmodus van het handboek en exporteer het volledige diagram als PNG.
- Open stromen die door de levenscyclus zijn vergrendeld in de alleen-lezenmodus.

Oudere stromen met stappen blijven bewerkbaar. Nieuwe stromen werken met banen. CTRoadmap voert de beschreven procedures en controles niet uit.

### Handboek

Het handboek ordent technische documentatie, configuratienotities, netwerkgegevens en fysieke apparatuur rechtstreeks vanuit de atlas, zonder aparte kopie.

- **Navigatie.** Blader op primair knooppunt, familie, hiërarchie en relatie. Ga van artikelen naar de bijbehorende tegels en terug en bekijk de gekoppelde stroomdiagrammen.
- **NotePages.** Maak per tegel meerdere benoemde pagina’s met tekst, Markdown, configuratie of code. Wijzig de tabvolgorde en bewerk geïmporteerde documentatie uit momentopnamen.
- **Code-editor.** Bewerk scripts en configuraties in het handboek of op een volledige pagina. Gebruik syntaxismarkering voor 30 talen, conceptbeheer, codevergelijking en configuratiecontroles. Positie en lokale geschiedenis blijven per concept behouden.
- **HyperNotes.** Gebruik `@@` om in Markdown tussen tegels te navigeren of actuele veldwaarden in notities en code in te voegen. Volg de koppelingen in het handboek en ondersteunde PDF’s.
- **Adresboek.** Verzamel IP-adressen, domeinen en URL’s uit de atlas. Open herkende adressen vanuit ondersteunde velden en ga terug naar de bron.
- **Fysieke infrastructuur.** Raadpleeg rackapparatuur, fysieke poorten, patchpanelen, kabelschema’s, schijfsleuven en serveropslag.
- **Export.** Sla pagina’s en concepten op als PDF, tekst, Markdown of het juiste code- of configuratiebestand. Maak een handboek als PDF met voorblad, navigatie, hiërarchische inhoudsopgave, bladwijzers en instelbare delen en secties voor adresboek, banen, bekabeling en optionele momentopnamen.
- **Personalisatie.** Voeg uw eigen logo toe en lees het handboek via de mobiele weergave.

### Rackweergave ontwerpen

Leg de opstelling, verbindingen en opslag vast zonder de logische hiërarchie van het canvas te wijzigen.

- **Indeling.** Plaats apparatuur op specifieke rackeenheden aan de voorkant, achterkant of beide zijden. Koppel bestaande tegels of maak lokale rackonderdelen.
- **Plaatsing.** Stel breedte en diepte in, bekijk tijdens het slepen of apparatuur past en gebruik de beschikbare ruimte. Geschikte apparaten kunnen ook boven op ondersteunde racks staan.
- **Bekabeling.** Definieer poorten en verbind compatibele apparaten voor DATA, VIDEO en POWER, inclusief PoE. Volg kabels via patchpanelen, backplanes, beide zijden en meerdere kabelsegmenten. Als u een eindpunt tijdelijk loskoppelt, blijft de documentatie bewaard.
- **Traceren.** Zoek verbindingen en circuits op in de verbindingstabel. Selecteer apparatuur of poorten om de bijbehorende kabelroutes te markeren.
- **Opslag.** Leg directe schijfsleuven, sleuven met backplane en genummerde schijfposities van servers vast bij de apparatuur en in het handboek.
- **Frontpanelen.** Gebruik schema’s of afbeeldingen, maak blinde ABS-panelen en pas ventilatoren en roosters aan.
- **Uiterlijk.** Kies kleuren, achtergronden, afwerkingen, handgrepen, wielen, apparaatweergave en illustraties.
- **Documentatie.** Bekijk de indeling op desktop of mobiel, maak rackafbeeldingen en raadpleeg apparatuur, bekabeling en opslag in het handboek en ondersteunde PDF’s.

### Lagen

Maak, hernoem, bewerk en verwijder opgeslagen weergaven van dezelfde atlas. Filter op tegeltype, levenscyclus, familie en zichtbaarheid van relaties. Wissel waar mogelijk van indeling zonder infrastructuur te kopiëren of te verwijderen.

### Planningsmodus

Maak geplande tegels en relaties los van de actieve systemen. De vormgeving maakt het verschil zichtbaar. Zet geplande items op actief zodra het werk klaar is.

### Families

Groepeer bestaande tegels in gebieden met een naam en kleur. Gebruik families in het handboek en in laagfilters. Verplaats het gebied of pas het formaat aan zonder relaties te wijzigen.

### Stapels

Bundel tegels op hetzelfde niveau onder een knooppunt en ondersteunde onderdelen van koppelpunten in compacte stapels. Vouw ze uit, focus op een item of hef de stapel op zonder objecten of relaties te veranderen.

### Momentopname van het systeem en INGEST

Op uw verzoek combineren de hosthulpmiddelen één LAN-scan met **WhosThere** en een **lokale Linux-inventarisatie** van services, containers, netwerken, opslag en koppelpunten. Ze controleren de resultaten en bundelen ze in één momentopname zonder services of de atlas te wijzigen.

1. **Verzamelen.** Kies bij **Importeren → Momentopname van het systeem** de optie **COPY COMMAND**. Voer de opdracht zelf uit in de terminal van de Linux-host of via SSH. De webapp start de opdracht niet.
2. **Voorbereiden.** De hulpmiddelen maken `imports/ctr-system-snapshot.json`. Docker koppelt het bestand als alleen-lezen. Het venster wacht op een nieuwer geldig bestand en biedt dan **REVIEW SNAPSHOT** aan. U kunt de bestaande momentopname ook later bekijken.
3. **Beoordelen.** Bekijk de details in INGEST, selecteer items, pas typen en hiërarchie aan en bepaal welke resultaten overeenkomen met bestaande tegels.
4. **Importeren.** Kies **IMPORT SELECTIONS** om goedgekeurde items toe te voegen. Kies uitdrukkelijk **Replace the current Atlas with this ingest** om de atlas te vervangen. Alleen scannen voegt niets toe.

De overdracht gebruikt uitsluitend **`ctr-system-snapshot.json`**. Kopieën zoals `ctr-system-snapshot (1).json` worden genegeerd. Er is geen scangeschiedenis of doorlopende netwerkbewaking. Alleen een nieuwere momentopname vervangt de vorige. Bewaar hernoemde archiefkopieën elders. Na import kunt u de documentatie in de NotePages van het handboek bekijken en bewerken.

**Beschikbaarheid.** Het updateprogramma stelt de hulpmiddelen en de alleen-lezenkoppeling onder Linux in. Totdat dit is bevestigd, bijvoorbeeld na het bijwerken van alleen de installatiekopie, blijft **Importeren → Momentopname van het systeem** uitgeschakeld en ziet u een verwijzing naar de update-instructies. In bètaversie v0.9 zijn momentopnamen niet beschikbaar als u **Platform / NAS Managed** kiest.

### Importeren en exporteren

**Back-up en herstel van de atlas**

- Download de atlas als overdraagbaar JSON-bestand. Controleer bij import de validatie en het voorbeeld voordat u de huidige atlas vervangt.

**Momentopname en INGEST**

- Voer de optionele scan uit, beoordeel de resultaten en vul de atlas aan of vervang deze. Zie [Momentopname van het systeem en INGEST](#momentopname-van-het-systeem-en-ingest).

**Importeren met een taalmodel**

- Download via **Importeren → Importeren met hulp van een taalmodel (LLM)** de **importhandleiding voor taalmodellen**.
- Geef de handleiding en uw inventaris of documentatie aan een extern model naar keuze. Vraag om `atlas.json` en valideer en importeer het resultaat via **Importeren → Atlas importeren uit JSON**.
- CTRoadmap start of benadert zelf geen taalmodel. **Na bevestiging vervangt de JSON-import uw atlas.** Een momentopname voegt standaard items toe.

**Documentatie**

- Exporteer Markdown, YAML en Mermaid of maak een opgemaakte PDF van het handboek met opties voor adresboek, banen, momentopnamen en inhoudsopgave.

**Afbeeldingen**

- Stel titel en titelkaart in en exporteer de volledige actieve canvaslaag met opmaak als PNG.
- Exporteer het hele stroomdiagram als PNG vanuit het handboekartikel.

Afbeeldingen, verificatie-instellingen, geschiedenis, updatestatus en eerdere exportbestanden staan buiten de JSON-atlas. Maak een volledige back-up om alles te bewaren.

### Mobiele weergave

Op een telefoon of tablet kunt u met aanraakbediening de volgende onderdelen bekijken zonder per ongeluk wijzigingen aan te brengen.

- Canvas
- Handboek
- Rack
- Stromen en zwembaandiagrammen

### Uiterlijk

Kies bij **Instellingen → Appearance / Themes** voor **CLASSIC** of **ZIMA**. Bekijk een voorbeeld van thema’s en achtergronden voordat u ze toepast. Wijs ingebouwde of geüploade pictogrammen uit de bibliotheek aan tegels toe. Wijzig het uiterlijk van canvas en lijnen zonder de atlas te veranderen.

### Instellingen en beheer

Het centrale venster bevat de volgende onderdelen.

- **APPEARANCE / THEMES** — Appweergave, canvasthema’s en achtergronden
- **UPDATES & APP DATA** — Updatestatus, beschikbaarheid van het hostprogramma, controles en metagegevens
- **PREFERENCES** — Interface en bediening
- **DEBUG LOG** — Diagnostisch logboek bekijken of exporteren
- **PASSCODE** — Toegangscode en sessies

Hier vindt u ook zelfstudies en koppelingen naar de community. Stappen, controleopdrachten en verwachte resultaten dienen alleen als documentatie.

## Ontwikkeling

### Gescheiden broncode

CTRoadmap gebruikt het **open-coremodel**. De openbare opslagplaats richt zich op het canvas en de diagrammen. De volledige app met handboek, rackweergave en mobiele weergave wordt ontwikkeld in een besloten opslagplaats en verspreid via de openbare Docker-installatiekopie.

De openbare broncode omvat een deel van de app en kan voor diagrammen achterlopen. Ik wil het openbare canvas geleidelijk laten aansluiten op de uitgebrachte versie en flexibel blijven bij het ontwikkelen van extra functies.

**Bijdragen.** Open vanwege de verschillen eerst een issue of discussie voordat u grote wijzigingen voor dit project uitwerkt.

### Ontwikkelmethode RailCoding

Ik ontwikkel CTRoadmap met hulp van de programmeeragent CODEX volgens mijn methode **RailCoding**. Ik werk de planning en het ontwerp uit in een ChatGPT-project, geef CODEX de definitieve specificaties en test vervolgens uitgebreid.

Ik bepaal de eisen, ontwerpkeuzes, architectuur en grenzen en beoordeel de uitvoering per afgebakende taak.

1. **Plannen.** Leg gedrag, reikwijdte, beperkingen en acceptatiecriteria vast.
2. **Grenzen bepalen.** Gebruik documentatie, architectuurinformatie en `AGENTS.md` om bestaande functies te beschermen.
3. **Stapsgewijs bouwen.** Beoordeel per stap de code en de gevolgen voor de architectuur.
4. **Testen.** Controleer schema’s, interfaces en compatibiliteit, maak builds en voer geautomatiseerde en handmatige tests uit.
5. **Verbeteren.** Onderzoek fouten, herstel regressies, verifieer het gedrag en documenteer elke wijziging voordat u verdergaat.

CODEX schrijft 99% van de code. **Mensen bepalen het ontwerp, de ontwikkelrichting, de testprioriteiten en de vrijgave.**

Deze herhaalbare aanpak vult gangbare softwareontwikkeling aan. Hij voorkomt niet alle fouten, maar helpt ze vóór publicatie te vinden en houdt de technische verantwoordelijkheid bij mensen wanneer ze AI gebruiken.

## Sneltoetsen

| Sneltoets | Actie |
| --- | --- |
| `Ctrl/Cmd + S` | Direct opslaan |
| `Ctrl/Cmd + D` | Geselecteerde tegel dupliceren |
| `Delete / Backspace` | Geselecteerde tegel of relatie verwijderen |
| `/` | Zoekveld activeren |
| `Escape` | Selectie opheffen |

## API

<details>
<summary><strong>Uitgebreide API-referentie</strong></summary>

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

De server exporteert `markdown`, `yaml` en `mermaid`. Voor handboek-PDF’s zijn er aparte eindpunten. De browser maakt PNG’s van het canvas en de stromen zonder het exporteindpunt van de server. De eindpunten voor momentopnamen lezen of beoordelen lokale gegevens en starten geen hostscans.

</details>

## Licentie

CTRoadmap valt onder de Apache License 2.0. Zie [LICENSE](../LICENSE).

## Bijdragers

- NoobCity99
- OpenAi CODEX
