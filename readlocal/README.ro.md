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
  <strong>Limbă</strong><br>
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
  <a href="#instalarea-versiunii-beta-cu-docker"><strong>INSTALARE</strong></a>
  &nbsp;&nbsp; | &nbsp;&nbsp;
  <a href="#funcții"><strong>FUNCȚII</strong></a>
  &nbsp;&nbsp; | &nbsp;&nbsp;
  <a href="#dezvoltare"><strong>DEZVOLTARE</strong></a>
</p>

CTRoadmap este o aplicație pe care o găzduiți pe propriul server pentru a crea diagrame și a documenta **laboratorul de acasă**. Puteți completa schemele de tip PowerPoint cu informații despre noduri, servicii, stocare, scripturi, configurații, adrese URL și dependențele dintre ele. Aplicația web funcționează independent, rulează în Docker, se deschide în browser și salvează documentația în atlas.json.

CTRoadmap păstrează datele local, fără să monitorizeze sau să controleze infrastructura. Noua opțiune **Instantaneu al sistemului** citește informații numai când rulați instrumentul pe gazda Linux. Aplicația web nu pornește scanări și nu adaugă automat rezultatele. Examinați și aprobați modificările înainte de a le salva în atlas.

<table>
  <tr>
    <td><img src="../assets/v11 canvas.png" width="100%" alt="Suprafață de lucru"></td>
    <td><img src="../assets/v11 hbook.png" width="100%" alt="Editor de cod"></td>
  </tr>
  <tr>
    <td><img src="../assets/v11 prism.png" width="100%" alt="Mod de planificare"></td>
    <td><img src="../assets/v11 rack.png" width="100%" alt="Rack"></td>
  </tr>
</table>

## Instalarea versiunii beta cu Docker

Pentru instalarea standard în Linux, **utilizați programul de instalare de mai jos**. Acesta configurează aplicația Docker și componentele necesare pe gazdă pentru actualizări și instantanee.

### Instalare standard în Linux cu Docker

Cerințe

- Server Linux
- Docker
- Docker Compose v2
- `curl`
- Bash, `sha256sum`, utilitare Linux standard și certificate ale autorităților de certificare
- Portul 8088 accesibil dacă vă conectați de pe alt dispozitiv

Instalare recomandată

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_install.sh -o CTR_install.sh
chmod +x CTR_install.sh
./CTR_install.sh
```

Programul de instalare descarcă și verifică utilitarul de actualizare de încredere `ctr_update.sh` pe gazdă. Utilitarul pregătește directoarele, instalează instrumentele pentru instantanee, configurează Docker Compose, pornește CTRoadmap și verifică funcționarea aplicației. **Instalarea nu scanează rețeaua.**

Instalare cu o singură comandă

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_install.sh | bash
```

Director de instalare particularizat

```bash
CTR_INSTALL_DIR=/opt/ctroadmap-beta ./CTR_install.sh
```

După instalare, deschideți adresa următoare.

```text
http://YOUR-SERVER-IP:8088
```

Directorul implicit

```text
~/ctroadmap-beta
```

Programul de instalare implementează imaginea Docker oficială a versiunii beta CTRoadmap.

```text
ghcr.io/noobcity99/ctroadmap:beta
```

Nu trebuie să clonați depozitul de cod sau să instalați personal Python, Node.js, npm ori WhosThere. Programele de instalare și actualizare pregătesc componentele necesare.

### Compatibilitate cu AMD64 și ARM64 începând cu v0.9

Începând cu **v0.9.0-beta**, CTRoadmap rulează în Linux pe **AMD64 (x86-64)** și **ARM64 (ARM pe 64 de biți)**, inclusiv pe servere de acasă cu ARM, computere pe o singură placă și dispozitive NAS compatibile.

Ambele arhitecturi folosesc aceeași etichetă `:beta`. Docker selectează automat varianta potrivită. **Nu aveți nevoie de o descărcare, o etichetă sau o procedură separată.**

Instalarea standard pregătește și instrumentele pentru instantanee potrivite arhitecturii gazdei. Pentru NAS și Portainer, urmați procedurile obișnuite de instalare și actualizare ale platformei.

### Instalare pe Synology sau NAS ori prin Portainer

Puteți implementa CTRoadmap în medii Docker gestionate prin NAS sau Portainer. Fiecare platformă are propriile proceduri de instalare și gestionare a containerelor.

Descărcarea sau actualizarea imaginii prin aceste platforme **nu instalează și nu înregistrează** utilitarul gazdei Linux sau instrumentele pentru instantanee. În această versiune beta, instantaneele nu sunt disponibile în modul **Platform / NAS Managed**.

Instrucțiuni pentru NAS și Portainer

**https://mariushosting.com/?s=ctroadmap**

### Comenzi uzuale de administrare

Pentru instalarea standard în Linux

```bash
cd ~/ctroadmap-beta
docker compose logs -f
docker compose down
docker compose up -d
./ctr_update.sh
```

Dacă ați instalat aplicația în alt director, folosiți calea acestuia pe primul rând.

### Dezinstalare

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_uninstall.sh -o CTR_uninstall.sh
chmod +x CTR_uninstall.sh
./CTR_uninstall.sh
```

În mod implicit, programul de dezinstalare oprește CTRoadmap și păstrează instalarea și datele persistente.

Pentru o instalare particularizată

```bash
CTR_INSTALL_DIR='/absolute/install/path' bash ./CTR_uninstall.sh
```

Înainte de ștergerea completă, faceți o copie de rezervă a datelor pe care doriți să le păstrați. Pentru confirmare, tastați următorul cuvânt.

```text
DELETE
```

<details>
<summary><strong>Dezinstalare avansată și recuperare</strong></summary>

Programul identifică exact instalarea înainte de a șterge ceva. Încearcă mai întâi ștergerea obișnuită și folosește `sudo` doar dacă rămân fișiere protejate create de container.

Dacă lipsește configurația Compose sau este deteriorată, programul poate identifica instalarea din directoarele locale `data` și `exports` sau din containerul așteptat și legăturile sale cu directoarele gazdei. Dacă există dubii, ștergerea se oprește.

Ștergerea completă elimină numai instalarea identificată și referința exactă la imaginea neutilizată, dacă aceasta poate fi identificată în siguranță. Celelalte etichete, fișierele auxiliare fără legătură, rețelele și jurnalele de testare se păstrează.

</details>

Directoarele implicite pentru datele aplicației, exporturi și transferul instantaneelor

```text
~/ctroadmap-beta/data
~/ctroadmap-beta/exports
~/ctroadmap-beta/imports
```

Utilitarul de actualizare instalează instrumentele pentru instantanee pe gazdă în `~/ctroadmap-beta/tools/`.

## Rularea cu Docker

Gestionați o instanță **deja instalată** cu comenzile Docker Compose. Pentru o instalare nouă în Linux, folosiți programul de mai sus. Simpla descărcare a imaginii sau rularea comenzii `docker compose up` nu înregistrează utilitarul de actualizare și nu instalează instrumentele pentru instantanee. Fișierul `docker-compose.yml` din depozit servește la compilarea versiunilor de dezvoltare.

```bash
docker compose up -d
```

Deschideți în browser

```text
http://localhost:8088
```

Opriți aplicația

```bash
docker compose down
```

Vedeți jurnalele

```bash
docker compose logs -f
```

**Aplicația web** doar vă informează despre actualizări și disponibilitatea instantaneelor. Nu rulează comenzi shell sau Docker, nu pornește utilitarul ori scanări și nu montează socketul Docker. Rulați personal comenzile în terminalul gazdei.

## Actualizarea CTRoadmap

În instalarea standard în Linux, **utilitarul de actualizare al gazdei** (`ctr_update.sh`) actualizează aplicația și întreține integrarea instantaneelor. Începând cu v0.2.0, se poate actualiza și pe sine în siguranță în timpul unei actualizări obișnuite.

CTRoadmap vă anunță când există o actualizare. **Dvs. decideți când rulați comenzile pe gazdă.** Aplicația web nu instalează actualizări în locul dvs.

Selectați butonul animat de actualizare din bara de sus sau deschideți

**Setări → Updates & App Data → Updates**

Ecranul arată versiunea curentă și cea mai recentă, metoda de actualizare, starea utilitarului, notele de lansare și rezultatul ultimei actualizări pe gazdă.

Prezentare video a noii proceduri

**https://youtu.be/J1XttoXelqs**

### Instalări standard în Linux

Rulați comenzile de mai jos. Dacă ați ales alt director, adaptați calea.

```bash
cd ~/ctroadmap-beta
./ctr_update.sh
```

Când există o actualizare, poate apărea opțiunea **BACKUP ATLAS + COPY UPDATE COMMAND**. Aplicația salvează atlasul, începe descărcarea unei copii JSON cu marcaj temporal și copiază comanda pentru gazdă.

Pe gazdă, `ctr_update.sh` efectuează operațiunile următoare.

- Verifică instalarea, configurația Docker și Compose și compatibilitatea arhitecturii.
- Caută o versiune proprie compatibilă și verificată și o poate instala înainte de actualizarea aplicației.
- Împiedică rularea simultană a mai multor actualizări.
- Pregătește și verifică montarea `imports/` doar în citire și păstrează montările particularizate acceptate pentru date și exporturi.
- Instalează sau repară în `tools/` instrumentele verificate, inclusiv WhosThere și instrumentele de inventariere locală și normalizare.
- Descarcă imaginea curentă, recreează containerul dacă este necesar și verifică `/api/health`.
- Înregistrează starea utilitarului și a integrării pentru afișarea disponibilității și a rezultatelor anterioare.

Aceeași comandă repară integrarea instantaneelor chiar dacă imaginea este la zi. Utilitarul nu modifică atlasul, nu curăță resursele Docker, nu instalează pachete de sistem, nu folosește `sudo` fără să vă anunțe și nu mută instalarea.

Nu se revine automat la versiunea anterioară a containerului. În caz de eroare, utilitarul păstrează datele atlasului și exporturile și afișează informații de diagnosticare. Consultați-le înainte de a reîncerca. Verificați copiile importante înainte de actualizare.

### Trecerea unică de la utilitarul vechi

**Host Updater v0.1.1** nu se poate actualiza singur. Configurați o singură dată versiunea **v0.2.0**, compatibilă cu v0.9. În locul acțiunii obișnuite poate apărea unul dintre următoarele mesaje.

- **FINISH UPDATE SETUP** — Finalizați configurarea
- **REPAIR REQUIRED** — Este necesară repararea
- **UPDATER REFRESH REQUIRED** — Reînnoiți utilitarul
- **LEGACY UPDATE METHOD DETECTED** — S-a detectat o metodă veche de actualizare

**Nu trebuie să reinstalați CTRoadmap.** Rulați comanda verificată de configurare sau reparare din ecranul de actualizare. Cu `--register-only`, comanda doar instalează și înregistrează utilitarul compatibil. Nu descarcă o imagine nouă, nu repornește aplicația, nu modifică Compose și încă nu instalează instrumentele pentru instantanee.

Apoi urmați acești pași.

1. Reveniți la **Setări → Updates & App Data → Updates** și selectați **Check Now**.
2. Rulați comanda afișată sau executați `./ctr_update.sh` din directorul de instalare.
3. Așteptați finalizarea actualizării și instalarea sau verificarea integrării `imports/` și a instrumentelor pentru instantanee. Corecțiile compatibile viitoare se aplică prin comanda obișnuită.

Procedura funcționează și dacă ați omis o versiune de tranziție sau ați actualizat doar containerul. **Actualizarea imaginii nu actualizează utilitarul gazdei și nu activează instantaneele.** Aplicația trebuie mai întâi să confirme integrarea.

### Instalări gestionate prin NAS sau Portainer

**Nu treceți** o stivă gestionată prin NAS sau Portainer la utilitarul gazdei Linux.

Selectați **Platform / NAS Managed** în setările de actualizare și continuați să folosiți procedura platformei.

**https://mariushosting.com/?s=ctroadmap**

Fereastra nu mai oferă comanda Linux. Meniul pentru instantanee din v0.9 rămâne dezactivat, deoarece actualizarea exclusivă a containerului nu pregătește instrumentele și montarea necesare.

### Verificări și mementouri

**Check Now** caută imediat actualizări fără a activa permanent verificările în fundal.

Dacă manifestul nu este accesibil, pot rămâne vizibile informații mai vechi. Comenzile reapar doar după o verificare online reușită.

**Remind Me Later** amână notificarea cu 24 de ore în acest browser.

Dacă utilitarul raportează o eroare, **UPDATE FAILED** are prioritate. Examinați eroarea înainte de a reîncerca.

### Copia atlasului înainte de actualizare

Înainte de a rula comanda, puteți descărca din fereastra de actualizare o copie JSON cu marcaj temporal. Aceasta include structura și documentația atlasului. Pentru celelalte fișiere persistente, consultați secțiunea următoare.

## Date și copii de rezervă

Datele persistente se află în afara containerului. Înlocuirea sau actualizarea containerului păstrează atlasul.

### Copie rapidă a atlasului

Folosiți **Download Your Atlas** / **BACKUP ATLAS** pentru a descărca o copie JSON portabilă a atlasului curent.

### Copie de rezervă completă pentru CTRoadmap

Păstrați **`data/` și `exports/`** pentru a restaura atlasul, resursele încărcate, setările și fișierele generate. Includeți instantaneele importante din `imports/`, configurația Compose și fișierul `.env` particularizat, dacă există. Utilitarul poate reinstala de obicei instrumentele din `tools/`.

Pornind din directorul implicit, exemplul creează o copie cu marcaj temporal **în afara directorului de instalare**.

```bash
cd ~/ctroadmap-beta
backup_dir="$HOME/ctroadmap-backups/$(date +%Y%m%d-%H%M%S)"
mkdir -p "$backup_dir"
cp -a data exports docker-compose.yml "$backup_dir/"
[ ! -d imports ] || cp -a imports "$backup_dir/"
[ ! -f .env ] || cp -a .env "$backup_dir/"
```

Adaptați comanda `cd` dacă este necesar. Protejați copiile care conțin codul de acces sau setări private. Păstrați copiile importante în afara instalării înainte de dezinstalare sau de modificări distructive pe gazdă.

Date persistente și utilitare

- `data/atlas.json` — Atlasul principal cu dale, relații, familii, stive, rackuri, fluxuri, setările manualului și straturi
- `data/history/` — Istoricul continuu pentru anulare și refacere
- `data/assets/icons/` — Pictograme încărcate prin bibliotecă
- `data/assets/handbook/` — Sigle pentru manual
- `data/auth.json` — Setările codului local și starea sesiunilor dacă protecția este activă
- `data/update_state.json` — Setările de actualizare și notificările din cache
- `data/host_updater_state.json` — Înregistrarea utilitarului, ultimul rezultat și integrarea instantaneelor
- `exports/` — Exporturi Markdown, YAML, Mermaid, PDF și alte fișiere
- `imports/ctr-system-snapshot.json` — Ultimul instantaneu creat pe gazdă, opțional pentru analiză ulterioară
- `tools/` — Instrumente verificate ale gazdei, de obicei reinstalabile

Fișierul JSON portabil nu conține imaginile încărcate, setările de autentificare, istoricul, starea actualizărilor, instantaneele sau exporturile.

Din bara de instrumente puteți anula și reface modificările chiar și după repornirea browserului sau a containerului. Puteți copia sau importa separat fișierul `data/atlas.json`.

# Funcții

## Cod de acces local

Autentificarea opțională pentru interfața web rămâne dezactivată până când configurați un cod.

În **Setări → Passcode** puteți crea sau modifica acest cod, puteți închide sesiunea din browserul curent sau toate sesiunile active și puteți elimina protecția.

Codul controlează accesul la aplicația locală. Protejați și rețeaua și gazda dacă permiteți accesul din afara unei rețele LAN sau VPN de încredere.

## Prezentarea funcțiilor

### Editorul suprafeței de lucru

Pe suprafața de lucru ilustrați legăturile dintre sistemele laboratorului.

- Creați, editați, duplicați, ștergeți, glisați, căutați și filtrați dale.
- Reprezentați noduri, servicii, containere, unități de stocare, puncte de montare, scripturi, configurații, referințe la secrete, fluxuri, dispozitive IoT, adrese URL, verificări și note.
- Desemnați nodurile principale și așezați dalele subordonate sub sistemele corespunzătoare.
- Stabiliți tipul relațiilor și editați etichetele, notele, punctele finale, porturile și direcția.
- Glisați o conexiune între dale pentru a deschide **Creați o relație**. Alegeți structura, cu sau fără relație părinte-fiu, și tipul conectorului. Apar numai opțiunile valide pentru ierarhie și familie.
- Trasați liniile prin dale sau în jurul lor.
- Blocați suprafața în timpul navigării pentru a evita modificările accidentale.
- Documentați comenzile de verificare și rezultatele așteptate fără a executa comenzile.
- Folosiți salvarea automată sau selectați **Salvați** pentru salvare imediată.

### Dale de flux și culoare

Documentați procesele alături de sistemele implicate.

- Adăugați un flux din **Paletă de dale**, selectați-l și alegeți **Deschideți spațiul de lucru pentru fluxuri**.
- Creați culoare editabile cu procese, decizii, așteptări, acțiuni ale utilizatorului, început, sfârșit și note.
- Mutați elementele între culoare și conectați-le într-o diagramă.
- Asociați culoarele cu dale sau familii din atlas.
- Editați documentația, culoarele, elementele, conectorii și referințele din spațiul de lucru al fluxului.
- Deschideți în manual diagrama cu culoare în modul doar în citire și exportați-o integral ca PNG.
- Deschideți doar pentru citire fluxurile blocate de starea ciclului de viață.

Puteți edita în continuare fluxurile vechi bazate pe pași. Cele noi folosesc culoare. CTRoadmap nu execută procedurile sau verificările documentate.

### Manual

Manualul organizează documentația tehnică, notele de configurare, referințele de rețea și evidența echipamentelor direct din atlas, fără o copie separată.

- **Navigare.** Explorați noduri principale, familii, ierarhii și relații. Treceți între articole și dalele corespunzătoare și consultați fluxurile asociate.
- **NotePages.** Creați pentru fiecare dală mai multe pagini cu nume, în text simplu, Markdown, configurație sau cod. Reordonați filele și editați documentația din instantaneele importate.
- **Editor de cod.** Editați scripturi și configurații în manual sau pe întreaga pagină. Folosiți evidențierea sintaxei pentru 30 de limbaje, gestionarea schițelor, compararea codului și verificarea configurațiilor. La comutarea între schițe se păstrează poziția și istoricul local.
- **HyperNotes.** Folosiți `@@` pentru a naviga între dale în Markdown sau pentru a insera valorile curente ale câmpurilor în note și cod. Linkurile funcționează în manual și în fișierele PDF compatibile.
- **Agendă.** Reuniți adresele IP, domeniile și adresele URL din atlas. Deschideți adresele recunoscute din câmpurile compatibile și reveniți la sursă.
- **Infrastructură fizică.** Consultați echipamentele din rackuri, porturile fizice, conexiunile panourilor de distribuție, listele de cabluri, compartimentele de discuri și stocarea serverelor.
- **Export.** Salvați pagini și schițe ca PDF, text, Markdown sau fișiere de cod și configurație potrivite. Generați manualul PDF cu copertă, navigare, cuprins ierarhic, marcaje, volume și secțiuni configurabile, inclusiv agenda, diagramele cu culoare, cablarea și documentația opțională a instantaneelor.
- **Personalizare.** Adăugați o siglă și consultați manualul în vizualizarea mobilă doar pentru citire.

### Editorul de rackuri

Reprezentați poziția fizică, conexiunile și stocarea fără a modifica ierarhia logică a suprafeței de lucru.

- **Organizare.** Așezați echipamentele la poziții exacte în unități de rack, în față, în spate sau pe ambele fețe. Asociați dale existente sau creați componente locale.
- **Amplasare.** Configurați lățimea și adâncimea, verificați încadrarea la glisare și adaptați amplasarea la spațiul liber. Anumite echipamente se pot monta deasupra rackurilor compatibile.
- **Cablare.** Definiți porturi și conectați dispozitive compatibile pentru DATA, VIDEO și POWER, inclusiv PoE. Urmăriți cablurile prin panouri, plăci de interconectare, fețele rackului și mai multe segmente. Deconectarea temporară a unui capăt păstrează documentația.
- **Identificare.** Verificați conexiunile și circuitele în tabelul de conexiuni. Selectați echipamente sau porturi pentru a evidenția traseele asociate.
- **Stocare.** Asociați compartimentele directe sau cu placă de interconectare și sloturile numerotate pentru discurile serverului cu echipamentele și documentați-le în manual.
- **Panouri frontale.** Folosiți scheme sau imagini, creați panouri de obturare din ABS și particularizați ventilatoarele și grilele.
- **Aspect.** Alegeți culorile, fundalurile, finisajele, mânerele, rotilele, aspectul aparatelor și grafica.
- **Documentație.** Verificați rackurile pe computer sau telefon, generați imagini și consultați echipamentele, cablarea și stocarea în manual și în fișierele PDF compatibile.

### Straturi

Creați, redenumiți, editați și ștergeți vizualizări salvate ale aceluiași atlas. Filtrați după tipul dalei, ciclul de viață, familie și vizibilitatea relațiilor. Schimbați aspectul unde este posibil fără a duplica sau șterge infrastructura.

### Mod de planificare

Creați dale și relații planificate separat de infrastructura activă. Aspectul diferențiază cele două stări. Treceți elementele în starea activă după finalizarea lucrărilor.

### Familii

Grupați dale în regiuni cu nume și culori. Folosiți familiile în manual și în filtrele straturilor. Mutați sau redimensionați regiunea fără a modifica relațiile dintre membri.

### Stive

Grupați compact dalele de același nivel de sub un nod și elementele subordonate punctelor de montare compatibile. Extindeți stiva, focalizați un element sau desfaceți stiva fără a modifica obiectele și relațiile.

### Instantaneu al sistemului și INGEST

La cerere, instrumentele gazdei combină o singură scanare LAN prin **WhosThere** cu **inventarul local Linux** al serviciilor, containerelor, rețelelor, stocării și montărilor. Acestea validează și reunesc rezultatele fără a scrie date în sistem și fără să modifice serviciile sau atlasul.

1. **Colectați.** În **Import → Instantaneu al sistemului**, selectați **COPY COMMAND** și rulați personal comanda în terminalul gazdei Linux sau prin SSH. Aplicația web nu o pornește.
2. **Pregătiți.** Instrumentele generează `imports/ctr-system-snapshot.json`. Docker montează fișierul doar pentru citire. Fereastra așteaptă un fișier valid mai nou și oferă **REVIEW SNAPSHOT**. Puteți examina ulterior și instantaneul existent.
3. **Examinați.** În panoul INGEST, verificați detaliile, selectați elementele, ajustați tipurile și ierarhia și clarificați posibilele potriviri cu dalele existente.
4. **Importați.** Alegeți **IMPORT SELECTIONS** pentru a adăuga elementele aprobate. Pentru a înlocui atlasul, selectați explicit **Replace the current Atlas with this ingest**. Simpla scanare nu adaugă nimic.

Transferul folosește exclusiv **`ctr-system-snapshot.json`**. Copiile precum `ctr-system-snapshot (1).json` sunt ignorate. Nu există istoric al scanărilor sau monitorizare continuă a rețelei. Doar un fișier mai nou îl înlocuiește pe cel anterior. Arhivați copiile redenumite în alt loc. După import, consultați și editați documentația în paginile NotePages din manual.

**Disponibilitate.** În Linux, utilitarul de actualizare pregătește instrumentele și montarea doar în citire. Până la verificarea configurării, de exemplu după actualizarea exclusivă a imaginii, **Import → Instantaneu al sistemului** rămâne dezactivat și vă îndrumă spre instrucțiunile de actualizare. Versiunea beta v0.9 nu acceptă instantanee în modul **Platform / NAS Managed**.

### Import și export

**Copierea de rezervă și restaurarea atlasului**

- Descărcați atlasul ca fișier JSON portabil. La import, verificați validarea și previzualizarea înainte de înlocuire.

**Instantaneu și INGEST**

- Rulați scanarea opțională, examinați rezultatele și adăugați elementele selectate sau înlocuiți atlasul. Consultați [Instantaneu al sistemului și INGEST](#instantaneu-al-sistemului-și-ingest).

**Import asistat de un model lingvistic**

- Selectați **Import → Import asistat de un model lingvistic de mari dimensiuni (LLM)** pentru a descărca **ghidul de import pentru LLM**.
- Oferiți ghidul și inventarul sau documentația unui model extern ales de dvs. Solicitați un fișier `atlas.json`, apoi validați și importați rezultatul prin **Import → Importați atlasul în format JSON**.
- CTRoadmap nu rulează și nu contactează un model. **Importul JSON înlocuiește atlasul după confirmare.** Instantaneele adaugă elemente în mod implicit.

**Documente**

- Exportați în Markdown, YAML și Mermaid. Generați manualul PDF formatat cu opțiuni pentru agendă, culoare, instantanee și cuprins.

**Imagini**

- Configurați titlul și caseta de titlu, apoi exportați întregul strat activ cu formatarea sa ca PNG.
- Exportați diagrama completă a fluxului ca PNG din articolul manualului.

Imaginile, autentificarea, istoricul, starea actualizărilor și exporturile anterioare sunt separate de fișierul JSON. Pentru a păstra totul, faceți o copie completă a datelor persistente.

### Vizualizare mobilă

Pe telefon sau tabletă, interfața tactilă vă permite să consultați următoarele elemente fără riscul de a le modifica accidental.

- Suprafață de lucru
- Manual
- Rack
- Fluxuri și diagrame cu culoare

### Aspect

În **Setări → Appearance / Themes** alegeți **CLASSIC** sau **ZIMA**. Previzualizați temele și fundalurile înainte de aplicare. Atribuiți dalelor pictograme încorporate sau încărcate în bibliotecă. Modificați aspectul suprafeței și al conectorilor fără a schimba atlasul.

### Setări și administrare

Fereastra centrală grupează comenzile în următoarele secțiuni.

- **APPEARANCE / THEMES** — Aspectul aplicației, teme și fundaluri
- **UPDATES & APP DATA** — Starea actualizărilor, disponibilitatea utilitarului, verificări și metadate
- **PREFERENCES** — Interfață și interacțiuni
- **DEBUG LOG** — Examinarea și exportul jurnalului de diagnosticare
- **PASSCODE** — Cod de acces și sesiuni

Aici găsiți și tutoriale și resurse ale comunității. Pașii, comenzile de verificare și rezultatele așteptate servesc doar ca documentație.

## Dezvoltare

### Cod sursă în două depozite

CTRoadmap folosește modelul **open core**. Depozitul public acoperă în principal suprafața de lucru și diagramele. Aplicația completă, cu manual, rackuri și vizualizare mobilă, este dezvoltată într-un depozit privat și distribuită prin imaginea Docker publică.

Codul public acoperă o parte din aplicație, iar diagramele pot rămâne în urma versiunii lansate. Vreau să aliniez treptat suprafața publică la cea distribuită și să păstrez flexibilitatea dezvoltării altor funcții.

**Contribuții.** Deoarece codul diferă, deschideți o problemă sau o discuție înainte de a începe modificări ample destinate integrării în proiect.

### Metoda de dezvoltare RailCoding

Dezvolt CTRoadmap cu ajutorul agentului de programare CODEX, printr-o metodă pe care o numesc **RailCoding**. Folosesc un proiect ChatGPT pentru planificare și proiectare, transmit specificațiile finale către CODEX și testez în detaliu.

Stabilesc cerințele, deciziile de proiectare și arhitectură și limitele, apoi verific implementarea fiecărei sarcini.

1. **Planificare.** Documentez comportamentul, domeniul, restricțiile și criteriile de acceptare.
2. **Limite.** Folosesc documentația, referințele de arhitectură și `AGENTS.md` pentru a proteja funcțiile existente.
3. **Implementare treptată.** Verific modificările codului și efectele asupra arhitecturii în etape mici.
4. **Testare.** Verific schemele, interfețele și compatibilitatea, compilez și rulez teste automate și manuale.
5. **Îmbunătățire.** Investighez erorile, corectez regresiile, verific rezultatul și documentez înainte de etapa următoare.

CODEX scrie 99% din cod. **Oamenii decid proiectarea, direcția dezvoltării, prioritățile de testare și aprobarea lansărilor.**

Procesul repetabil completează practicile de inginerie software. Nu elimină toate erorile, dar ajută la detectarea lor înainte de lansare și menține responsabilitatea tehnică atunci când folosim inteligența artificială.

## Comenzi rapide de la tastatură

| Comandă rapidă | Acțiune |
| --- | --- |
| `Ctrl/Cmd + S` | Salvați imediat |
| `Ctrl/Cmd + D` | Duplicați dala selectată |
| `Delete / Backspace` | Ștergeți dala sau relația selectată |
| `/` | Mutați focalizarea la căutare |
| `Escape` | Anulați selecția |

## API

<details>
<summary><strong>Referință API avansată</strong></summary>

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

Serverul exportă în formatele `markdown`, `yaml` și `mermaid`. Manualul PDF folosește puncte finale dedicate. Browserul generează imaginile PNG ale suprafeței și fluxurilor fără a utiliza exportul serverului. Punctele finale pentru instantanee citesc sau examinează datele locale fără a iniția scanări pe gazdă.

</details>

## Licență

CTRoadmap se distribuie sub licența Apache 2.0. Consultați [LICENSE](../LICENSE).

## Colaboratori

- NoobCity99
- OpenAi CODEX
