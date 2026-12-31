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
  <strong>Język</strong><br>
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
  <a href="#instalacja-wersji-beta-w-środowisku-docker"><strong>INSTALACJA</strong></a>
  &nbsp;&nbsp; | &nbsp;&nbsp;
  <a href="#funkcje"><strong>FUNKCJE</strong></a>
  &nbsp;&nbsp; | &nbsp;&nbsp;
  <a href="#rozwój"><strong>ROZWÓJ</strong></a>
</p>

CTRoadmap to narzędzie do tworzenia diagramów i dokumentowania **domowego laboratorium** na własnym serwerze. Oprócz schematów znanych z programu PowerPoint możesz opisać węzły, usługi, magazyny danych, skrypty, konfiguracje, adresy URL i zależności między nimi. Ta niezależna aplikacja działa w kontenerze Docker, otwiera się w przeglądarce i zapisuje dokumentację w pliku atlas.json.

CTRoadmap przechowuje dane lokalnie. Nie monitoruje infrastruktury ani nią nie steruje. Nowa opcjonalna funkcja **Migawka systemu** odczytuje dane tylko wtedy, gdy uruchomisz narzędzie na hoście z systemem Linux. Aplikacja internetowa nie uruchamia skanowania ani nie dodaje wyników automatycznie. Przed zapisem w atlasie sprawdzasz i zatwierdzasz proponowane zmiany.

<table>
  <tr>
    <td><img src="../assets/v11 canvas.png" width="100%" alt="Kanwa"></td>
    <td><img src="../assets/v11 hbook.png" width="100%" alt="Edytor kodu"></td>
  </tr>
  <tr>
    <td><img src="../assets/v11 prism.png" width="100%" alt="Tryb planowania"></td>
    <td><img src="../assets/v11 rack.png" width="100%" alt="Szafa rack"></td>
  </tr>
</table>

## Instalacja wersji beta w środowisku Docker

W przypadku standardowej instalacji w systemie Linux **użyj poniższego instalatora**. Skonfiguruje on aplikację w kontenerze oraz składniki hosta potrzebne do aktualizacji i tworzenia migawek.

### Standardowa instalacja w systemie Linux z platformą Docker

Wymagania

- Serwer z systemem Linux
- Docker
- Docker Compose v2
- `curl`
- Bash, `sha256sum`, standardowe narzędzia systemu Linux i certyfikaty urzędów certyfikacji
- Dostęp do portu 8088 w przypadku połączeń z innego urządzenia

Zalecana instalacja

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_install.sh -o CTR_install.sh
chmod +x CTR_install.sh
./CTR_install.sh
```

Instalator pobiera i weryfikuje zaufany program aktualizujący `ctr_update.sh` na hoście. Ten przygotowuje katalogi, instaluje narzędzia do migawek, konfiguruje Docker Compose, uruchamia CTRoadmap i sprawdza działanie aplikacji. **Podczas instalacji sieć nie jest skanowana.**

Instalacja jednym poleceniem

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_install.sh | bash
```

Własny katalog instalacyjny

```bash
CTR_INSTALL_DIR=/opt/ctroadmap-beta ./CTR_install.sh
```

Po instalacji otwórz poniższy adres.

```text
http://YOUR-SERVER-IP:8088
```

Domyślny katalog instalacyjny

```text
~/ctroadmap-beta
```

Instalator wdraża oficjalny obraz platformy Docker z wersją beta CTRoadmap.

```text
ghcr.io/noobcity99/ctroadmap:beta
```

Nie musisz klonować repozytorium ani samodzielnie instalować środowisk Python i Node.js, narzędzia npm ani programu WhosThere. Wymagane składniki przygotują instalator i program aktualizujący.

### Obsługa AMD64 i ARM64 od wersji v0.9

Od wersji **v0.9.0-beta** CTRoadmap działa w systemie Linux na platformach **AMD64 (x86-64)** i **ARM64 (64-bitowy ARM)**, w tym na domowych serwerach ARM, komputerach jednopłytkowych i zgodnych urządzeniach NAS.

Oba warianty mają tag `:beta`. Docker automatycznie wybiera właściwy obraz. **Nie trzeba osobno pobierać plików, zmieniać tagu ani procedury instalacji.**

Standardowy instalator i program aktualizujący dobierają też narzędzia do migawek. W przypadku NAS i Portainera korzystaj ze zwykłych procedur instalacji i aktualizacji danej platformy.

### Instalacja na urządzeniu Synology lub NAS albo w Portainerze

Możesz wdrożyć CTRoadmap w środowisku Docker zarządzanym przez NAS lub Portainer. Każda platforma ma własne procedury instalacji i obsługi kontenerów.

Pobranie lub aktualizacja obrazu w ten sposób **nie instaluje ani nie rejestruje** programu aktualizującego hosta Linux ani narzędzi do migawek. W tej wersji beta migawki są niedostępne w trybie **Platform / NAS Managed**.

Instrukcja dla NAS i Portainera

**https://mariushosting.com/?s=ctroadmap**

### Przydatne polecenia

Standardowa instalacja w systemie Linux

```bash
cd ~/ctroadmap-beta
docker compose logs -f
docker compose down
docker compose up -d
./ctr_update.sh
```

Jeśli aplikacja znajduje się w innym katalogu, użyj jego ścieżki w pierwszym wierszu.

### Odinstalowywanie

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_uninstall.sh -o CTR_uninstall.sh
chmod +x CTR_uninstall.sh
./CTR_uninstall.sh
```

Domyślnie dezinstalator zatrzymuje CTRoadmap, zachowując instalację i dane trwałe.

Instalacja w innym katalogu

```bash
CTR_INSTALL_DIR='/absolute/install/path' bash ./CTR_uninstall.sh
```

Przed całkowitym usunięciem wykonaj kopię zapasową potrzebnych danych. Aby potwierdzić usunięcie, wpisz poniższe słowo.

```text
DELETE
```

<details>
<summary><strong>Zaawansowane odinstalowywanie i odzyskiwanie</strong></summary>

Przed usunięciem plików dezinstalator identyfikuje właściwą instalację. Najpierw próbuje usunąć ją w zwykły sposób. Używa `sudo` tylko wtedy, gdy pozostaną chronione pliki utworzone przez kontener.

Jeśli brakuje konfiguracji Compose lub jest ona uszkodzona, program może rozpoznać instalację na podstawie lokalnych katalogów `data` i `exports` albo oczekiwanego kontenera i jego powiązań z katalogami hosta. W razie wątpliwości przerywa usuwanie.

Pełne usunięcie obejmuje wyłącznie rozpoznaną instalację i jednoznacznie ustalone odwołanie do nieużywanego obrazu. Inne tagi, niezwiązane pliki pomocnicze, sieci i dzienniki testów pozostają bez zmian.

</details>

Domyślne katalogi danych aplikacji, eksportów i przekazywania migawek

```text
~/ctroadmap-beta/data
~/ctroadmap-beta/exports
~/ctroadmap-beta/imports
```

Program aktualizujący umieszcza narzędzia do migawek na hoście w katalogu `~/ctroadmap-beta/tools/`.

## Uruchamianie za pomocą platformy Docker

Polecenia Docker Compose służą do zarządzania **już zainstalowaną** aplikacją. Przy nowej instalacji w systemie Linux użyj instalatora powyżej. Samo pobranie obrazu lub wykonanie `docker compose up` nie rejestruje programu aktualizującego ani nie instaluje narzędzi do migawek. Plik `docker-compose.yml` w repozytorium służy do kompilowania wersji deweloperskich.

```bash
docker compose up -d
```

Otwórz w przeglądarce

```text
http://localhost:8088
```

Zatrzymaj aplikację

```bash
docker compose down
```

Wyświetl dzienniki

```bash
docker compose logs -f
```

**Aplikacja internetowa** tylko informuje o aktualizacjach i gotowości migawek. Nie wykonuje poleceń powłoki ani platformy Docker, nie uruchamia aktualizacji ani skanowania i nie montuje gniazda platformy Docker. Polecenia wykonujesz samodzielnie w terminalu hosta.

## Aktualizowanie CTRoadmap

W standardowej instalacji w systemie Linux **program aktualizujący na hoście** (`ctr_update.sh`) aktualizuje aplikację i utrzymuje integrację migawek. Od wersji v0.2.0 może przy okazji bezpiecznie aktualizować również siebie.

CTRoadmap powiadomi Cię o dostępnej aktualizacji. **Ty decydujesz, kiedy uruchomić polecenia na hoście.** Aplikacja internetowa sama nie instaluje aktualizacji.

Wybierz animowany przycisk aktualizacji na górnym pasku lub otwórz

**Ustawienia → Updates & App Data → Updates**

Zobaczysz bieżącą i najnowszą wersję, sposób aktualizacji, stan programu, informacje o wersji i wynik ostatniej aktualizacji na hoście.

Film przedstawiający nową procedurę

**https://youtu.be/J1XttoXelqs**

### Standardowa instalacja w systemie Linux

Wykonaj poniższe polecenia. W razie potrzeby zmień ścieżkę do katalogu instalacyjnego.

```bash
cd ~/ctroadmap-beta
./ctr_update.sh
```

Po udostępnieniu aktualizacji może pojawić się opcja **BACKUP ATLAS + COPY UPDATE COMMAND**. Aplikacja zapisze atlas, rozpocznie pobieranie kopii JSON z datą i godziną i skopiuje polecenie do wykonania na hoście.

Na hoście program `ctr_update.sh` wykonuje następujące czynności.

- Sprawdza instalację, konfigurację platformy Docker i Compose oraz zgodność architektury hosta.
- Szuka zgodnej, zweryfikowanej wersji samego programu i w razie potrzeby instaluje ją przed aktualizacją.
- Zapobiega równoczesnemu uruchomieniu kilku aktualizacji.
- Przygotowuje i sprawdza montowanie `imports/` tylko do odczytu, zachowując obsługiwane niestandardowe montowania danych i eksportów.
- Instaluje lub naprawia w `tools/` zweryfikowane narzędzia do migawek, w tym WhosThere oraz narzędzia do lokalnej inwentaryzacji i normalizacji.
- Pobiera aktualny obraz, w razie potrzeby tworzy kontener na nowo i sprawdza `/api/health`.
- Zapisuje stan aktualizacji i integracji, aby aplikacja mogła wyświetlać gotowość i wcześniejsze wyniki.

To samo polecenie naprawia integrację migawek nawet przy aktualnym obrazie. Program nie edytuje atlasu, nie usuwa zasobów platformy Docker, nie instaluje pakietów systemowych, nie używa `sudo` bez powiadomienia i nie przenosi instalacji.

Aktualizacja kontenera nie jest automatycznie wycofywana. Po niepowodzeniu program zachowuje dane atlasu i eksporty oraz podaje informacje diagnostyczne. Przejrzyj je przed kolejną próbą. Przed aktualizacją sprawdź ważne kopie zapasowe.

### Jednorazowe przejście ze starszej wersji programu

**Host Updater v0.1.1** nie może się sam zaktualizować. Jednorazowo skonfiguruj **v0.2.0** zgodną z CTRoadmap v0.9. Zamiast zwykłej akcji może pojawić się jeden z komunikatów.

- **FINISH UPDATE SETUP** — Dokończ konfigurację
- **REPAIR REQUIRED** — Wymagana naprawa
- **UPDATER REFRESH REQUIRED** — Wymagane odświeżenie programu
- **LEGACY UPDATE METHOD DETECTED** — Wykryto starszą metodę aktualizacji

**Nie musisz ponownie instalować CTRoadmap.** Uruchom zweryfikowane polecenie konfiguracji lub naprawy z ekranu aktualizacji. Opcja `--register-only` jedynie instaluje i rejestruje zgodny program. Nie pobiera nowego obrazu, nie uruchamia ponownie aplikacji, nie zmienia Compose i jeszcze nie instaluje narzędzi do migawek.

Następnie wykonaj te kroki.

1. Wróć do **Ustawienia → Updates & App Data → Updates** i wybierz **Check Now**.
2. Uruchom wskazane polecenie lub wykonaj `./ctr_update.sh` w katalogu instalacyjnym.
3. Poczekaj na zakończenie aktualizacji oraz instalację i sprawdzenie integracji `imports/` i narzędzi do migawek. Kolejne obsługiwane poprawki zainstalujesz zwykłym poleceniem.

Ta procedura pomaga też po pominięciu wersji przejściowej lub aktualizacji samego kontenera. **Sam obraz nie uaktualnia programu hosta ani nie włącza migawek.** Aplikacja musi najpierw potwierdzić integrację.

### Instalacje zarządzane przez NAS lub Portainer

**Nie przełączaj** takiego stosu na program aktualizujący hosta Linux.

W ustawieniach aktualizacji wybierz **Platform / NAS Managed** i nadal korzystaj z procedury swojej platformy.

**https://mariushosting.com/?s=ctroadmap**

W oknie nie pojawi się polecenie dla systemu Linux. Menu migawek w wersji v0.9 pozostaje wyłączone, ponieważ aktualizacja samego kontenera nie przygotowuje narzędzi ani montowania.

### Sprawdzanie aktualizacji i przypomnienia

Opcja **Check Now** sprawdza dostępność aktualizacji jednorazowo, bez stałego włączania kontroli w tle.

Gdy manifest jest niedostępny, mogą pozostać widoczne wcześniejsze informacje o wersjach. Polecenia pojawią się ponownie dopiero po pomyślnej kontroli online.

**Remind Me Later** odracza powiadomienie w tej przeglądarce o 24 godziny.

Jeśli aktualizacja się nie powiedzie, pierwszeństwo ma komunikat **UPDATE FAILED**. Sprawdź błąd przed ponowną próbą.

### Kopia atlasu przed aktualizacją

Przed wykonaniem polecenia możesz w oknie aktualizacji pobrać kopię JSON ze znacznikiem czasu. Zawiera strukturę i dokumentację atlasu. Pozostałe pliki uwzględnia pełna kopia opisana poniżej.

## Dane i kopie zapasowe

Dane trwałe znajdują się poza wymiennym kontenerem. Wymiana lub aktualizacja kontenera zachowuje atlas.

### Szybka kopia atlasu

Użyj **Download Your Atlas** / **BACKUP ATLAS**, aby pobrać przenośną kopię atlasu w formacie JSON.

### Pełna kopia CTRoadmap

Zachowaj **`data/` i `exports/`**, aby odtworzyć atlas, przesłane zasoby, ustawienia i wygenerowane pliki. Uwzględnij ważne migawki z `imports/`, konfigurację Compose i ewentualny własny plik `.env`. Program może zwykle ponownie zainstalować narzędzia z `tools/`.

Poniższy przykład tworzy z domyślnego katalogu kopię ze znacznikiem czasu **poza folderem instalacji**.

```bash
cd ~/ctroadmap-beta
backup_dir="$HOME/ctroadmap-backups/$(date +%Y%m%d-%H%M%S)"
mkdir -p "$backup_dir"
cp -a data exports docker-compose.yml "$backup_dir/"
[ ! -d imports ] || cp -a imports "$backup_dir/"
[ ! -f .env ] || cp -a .env "$backup_dir/"
```

W razie potrzeby dostosuj pierwsze polecenie `cd`. Chroń kopie zawierające kod dostępu lub ustawienia prywatne. Przed odinstalowaniem lub usunięciem danych na hoście zachowaj ważne kopie poza instalacją.

Dane trwałe i narzędzia

- `data/atlas.json` — Główny atlas z kafelkami, relacjami, rodzinami, stosami, szafami, przepływami, ustawieniami podręcznika i warstwami
- `data/history/` — Historia cofania i ponawiania zmian
- `data/assets/icons/` — Ikony przesłane przez bibliotekę
- `data/assets/handbook/` — Logo podręcznika
- `data/auth.json` — Ustawienia kodu lokalnego i stan sesji po włączeniu ochrony
- `data/update_state.json` — Ustawienia aktualizacji i buforowane powiadomienia
- `data/host_updater_state.json` — Rejestracja programu, ostatni wynik i integracja migawek
- `exports/` — Eksporty Markdown, YAML, Mermaid, PDF i inne
- `imports/ctr-system-snapshot.json` — Ostatnia migawka z hosta, opcjonalnie do późniejszej analizy
- `tools/` — Zweryfikowane narzędzia hosta, zwykle możliwe do ponownego zainstalowania

Przenośny plik JSON nie zawiera przesłanych obrazów, ustawień uwierzytelniania, historii, stanu aktualizacji, migawek ani eksportów.

Na pasku narzędzi możesz cofać i ponawiać zmiany nawet po ponownym uruchomieniu przeglądarki lub kontenera. Plik `data/atlas.json` można niezależnie kopiować i importować.

# Funkcje

## Lokalny kod dostępu

Opcjonalne uwierzytelnianie w interfejsie internetowym jest wyłączone, dopóki nie ustawisz kodu.

W sekcji **Ustawienia → Passcode** możesz utworzyć lub zmienić kod, wylogować się w bieżącej przeglądarce lub we wszystkich aktywnych sesjach oraz usunąć ochronę.

Kod kontroluje dostęp do aplikacji lokalnej. Jeśli udostępniasz ją poza zaufaną siecią LAN lub VPN, zadbaj też o zabezpieczenia sieci i hosta.

## Przegląd funkcji

### Edytor kanwy

Na kanwie przedstawisz powiązania między systemami w laboratorium.

- Twórz, edytuj, duplikuj, usuwaj, przeciągaj, wyszukuj i filtruj kafelki.
- Opisuj węzły, usługi, kontenery, dyski, punkty montowania, skrypty, konfiguracje, odwołania do wpisów tajnych, przepływy, urządzenia IoT, adresy URL, testy i notatki.
- Wyznacz węzły główne i umieść pod nimi kafelki podrzędne.
- Określaj typy relacji i edytuj etykiety, notatki, punkty końcowe, porty i kierunek.
- Przeciągnij połączenie między kafelkami, aby otworzyć **Utwórz relację**. Wybierz strukturę z elementem nadrzędnym lub bez niego i typ łącznika. Dostępne są tylko opcje zgodne z hierarchią i rodziną.
- Prowadź linie przez kafelki lub wokół nich.
- Zablokuj kanwę podczas przeglądania, aby uniknąć przypadkowych zmian.
- Zapisuj polecenia testowe i oczekiwane wyniki bez wykonywania poleceń.
- Korzystaj z automatycznego zapisu lub wybierz **Zapisz**, aby zapisać od razu.

### Kafelki przepływów i tory

Opisuj procesy obok uczestniczących w nich systemów.

- Dodaj przepływ w sekcji **Paleta kafelków**, zaznacz go i wybierz **Otwórz obszar roboczy przepływów**.
- Utwórz edytowalne tory z procesami, decyzjami, oczekiwaniem, czynnościami użytkownika, początkiem, końcem i notatkami.
- Przeciągaj elementy między torami i łącz je w diagram.
- Powiąż tory z kafelkami lub rodzinami atlasu.
- Edytuj dokumentację, tory, elementy, łączniki i odwołania w obszarze roboczym przepływu.
- Wyświetl diagram torowy w podręczniku tylko do odczytu i wyeksportuj go w całości do pliku PNG.
- Przepływy zablokowane ze względu na etap cyklu życia otwierają się tylko do odczytu.

Starsze przepływy oparte na krokach nadal można edytować. Nowe korzystają z torów. CTRoadmap nie wykonuje opisanych procedur ani testów.

### Podręcznik

Podręcznik porządkuje dokumenty techniczne, notatki konfiguracyjne, informacje o sieci i sprzęcie bezpośrednio w atlasie, bez tworzenia osobnej kopii.

- **Nawigacja.** Przeglądaj węzły główne, rodziny, hierarchię i relacje. Przechodź między artykułami a kafelkami kanwy i sprawdzaj powiązane przepływy.
- **NotePages.** Dodawaj do kafelka wiele nazwanych stron z tekstem, Markdown, konfiguracją lub kodem. Zmieniaj kolejność kart i edytuj dokumentację z zaimportowanych migawek.
- **Edytor kodu.** Edytuj skrypty i konfiguracje w podręczniku lub na całej stronie. Korzystaj z wyróżniania składni dla 30 języków, wersji roboczych, porównywania kodu i kontroli konfiguracji. Przy zmianie wersji zachowasz pozycję i historię lokalną.
- **HyperNotes.** Użyj `@@` w Markdown, aby przechodzić między kafelkami lub wstawiać aktualne wartości pól do notatek i kodu. Linki działają w podręczniku i obsługiwanych plikach PDF.
- **Książka adresowa.** Zbierz adresy IP, domeny i adresy URL z atlasu. Otwieraj rozpoznane adresy z obsługiwanych pól i wracaj do dokumentów źródłowych.
- **Sprzęt.** Sprawdzaj urządzenia w szafach, porty, połączenia paneli krosowych, wykazy kabli, wnęki na dyski i pamięć masową serwerów.
- **Eksport.** Zapisuj strony i wersje robocze jako PDF, tekst, Markdown lub odpowiednie pliki kodu i konfiguracji. Generuj podręcznik PDF z okładką, nawigacją, hierarchicznym spisem treści, zakładkami oraz konfigurowalnymi tomami i sekcjami, w tym książką adresową, torami, okablowaniem i opcjonalnymi migawkami.
- **Personalizacja.** Dodaj logo i czytaj podręcznik w widoku mobilnym tylko do odczytu.

### Edytor widoku szafy rack

Odwzoruj fizyczny układ sprzętu, połączenia i pamięć masową bez zmiany logicznej hierarchii kanwy.

- **Rozmieszczenie.** Umieść urządzenia na określonych wysokościach w jednostkach U z przodu, z tyłu lub po obu stronach. Powiąż kafelki lub utwórz elementy lokalne szafy.
- **Dopasowanie.** Ustaw szerokość i głębokość, sprawdź dopasowanie podczas przeciągania i wykorzystaj wolne miejsce. Wybrane urządzenia można też umieścić nad zgodnymi szafami.
- **Okablowanie.** Zdefiniuj porty i połącz zgodne urządzenia dla DATA, VIDEO i POWER, w tym PoE. Śledź kable przez panele krosowe, płyty połączeniowe, obie strony szafy i wiele odcinków. Tymczasowe odłączenie końcówki nie usuwa dokumentacji.
- **Identyfikacja.** Przejrzyj połączenia i obwody w tabeli. Zaznacz urządzenie lub port, aby wyróżnić powiązane trasy kabli.
- **Dyski.** Powiąż z urządzeniami wnęki bezpośrednie lub z płytą połączeniową i numerowane gniazda dysków serwera. Opisz je w podręczniku.
- **Panele.** Użyj schematów lub obrazów, twórz zaślepki z ABS i dostosuj wentylatory i kratki.
- **Wygląd.** Dobierz kolory, tła, wykończenie, uchwyty, kółka, wygląd urządzeń i ilustracje.
- **Dokumentacja.** Oglądaj szafy na komputerze lub telefonie, generuj obrazy i sprawdzaj sprzęt, okablowanie i dyski w podręczniku oraz zgodnych plikach PDF.

### Warstwy

Twórz, edytuj, usuwaj i zmieniaj nazwy zapisanych widoków atlasu. Filtruj według typu kafelka, cyklu życia, rodziny i widoczności relacji. Przełączaj dostępne układy bez kopiowania lub usuwania infrastruktury.

### Tryb planowania

Twórz planowane kafelki i relacje oddzielnie od działających systemów. Odmienny wygląd rozróżnia oba stany. Po zakończeniu prac oznacz elementy jako aktywne.

### Rodziny

Grupuj kafelki w nazwanych, oznaczonych kolorami obszarach kanwy. Używaj rodzin w podręczniku i filtrach warstw. Zmieniaj rozmiar i położenie obszaru bez modyfikowania relacji.

### Stosy

Zwijaj kafelki na tym samym poziomie pod węzłem oraz obsługiwane elementy podrzędne punktów montowania. Rozwijaj stosy, skupiaj widok na elemencie i rozgrupowuj kafelki bez zmiany obiektów i ich relacji.

### Migawka systemu i INGEST

Na żądanie narzędzia hosta wykonują jedno skanowanie sieci LAN za pomocą **WhosThere** i **lokalną inwentaryzację systemu Linux** obejmującą usługi, kontenery, sieci, pamięć masową i montowania. Sprawdzają i scalają wyniki w trybie tylko do odczytu. Usługi i atlas pozostają bez zmian.

1. **Zbieranie.** W sekcji **Importuj → Migawka systemu** wybierz **COPY COMMAND** i samodzielnie wykonaj polecenie w terminalu hosta Linux lub przez SSH. Aplikacja go nie uruchamia.
2. **Przygotowanie.** Narzędzia tworzą `imports/ctr-system-snapshot.json`. Docker montuje plik tylko do odczytu. Okno czeka na nowszy poprawny plik i udostępnia **REVIEW SNAPSHOT**. Możesz też przejrzeć istniejącą migawkę później.
3. **Weryfikacja.** W panelu INGEST sprawdź szczegóły, wybierz elementy, skoryguj typy i hierarchię oraz rozstrzygnij możliwe dopasowania do istniejących kafelków.
4. **Import.** Wybierz **IMPORT SELECTIONS**, aby dodać zatwierdzone elementy. Aby zastąpić atlas, wyraźnie wybierz **Replace the current Atlas with this ingest**. Samo skanowanie niczego nie dodaje.

Do przekazywania danych służy wyłącznie **`ctr-system-snapshot.json`**. Kopie takie jak `ctr-system-snapshot (1).json` są pomijane. Narzędzie nie zapisuje historii skanowania ani nie monitoruje stale sieci. Tylko nowsza migawka zastępuje poprzednią. Kopie archiwalne przechowuj pod inną nazwą w innym miejscu. Po imporcie edytuj dokumentację na stronach NotePages podręcznika.

**Dostępność.** Program aktualizujący konfiguruje narzędzia i montowanie tylko do odczytu w systemie Linux. Do czasu weryfikacji, np. po aktualizacji samego obrazu, opcja **Importuj → Migawka systemu** pozostaje wyłączona i odsyła do instrukcji aktualizacji. Wersja beta v0.9 nie obsługuje migawek w trybie **Platform / NAS Managed**.

### Import i eksport

**Kopia i przywracanie atlasu**

- Pobierz atlas w przenośnym formacie JSON. Podczas importu sprawdź poprawność pliku i podgląd przed zastąpieniem atlasu.

**Migawka systemu i INGEST**

- Uruchom opcjonalne skanowanie, przejrzyj wyniki i dodaj wybrane elementy lub zastąp atlas. Zobacz [Migawka systemu i INGEST](#migawka-systemu-i-ingest).

**Import wspomagany przez model językowy**

- Wybierz **Importuj → Import wspomagany przez model językowy**, aby pobrać **przewodnik importu dla modeli językowych**.
- Przekaż przewodnik i spis zasobów lub dokumentację wybranemu zewnętrznemu modelowi. Poproś o plik `atlas.json`, a następnie zweryfikuj i zaimportuj wynik w sekcji **Importuj → Importuj atlas z pliku JSON**.
- CTRoadmap nie uruchamia modelu ani się z nim nie łączy. **Import JSON po potwierdzeniu zastępuje atlas.** Migawki domyślnie dodają elementy.

**Dokumenty**

- Eksportuj do Markdown, YAML i Mermaid. Generuj sformatowany podręcznik PDF z opcjonalną książką adresową, torami, migawkami i spisem treści.

**Obrazy**

- Ustaw tytuł i tabliczkę tytułową i wyeksportuj całą aktywną warstwę z formatowaniem jako PNG.
- Wyeksportuj pełny diagram przepływu jako PNG z artykułu w podręczniku.

Obrazy, uwierzytelnianie, historia, stan aktualizacji i wcześniejsze eksporty są przechowywane poza plikiem JSON. Aby je zachować, wykonaj pełną kopię danych.

### Widok mobilny

Na telefonie i tablecie możesz dotykowo przeglądać poniższe elementy w trybie tylko do odczytu, bez ryzyka przypadkowych zmian.

- Kanwa
- Podręcznik
- Szafa rack
- Przepływy i diagramy torowe

### Wygląd

W sekcji **Ustawienia → Appearance / Themes** wybierz **CLASSIC** lub **ZIMA**. Wyświetl podgląd motywów i tła kanwy. Przypisz kafelkom wbudowane lub przesłane ikony z biblioteki. Zmień wygląd kanwy i łączników bez zmiany atlasu.

### Ustawienia i administracja

Główne okno zawiera następujące sekcje.

- **APPEARANCE / THEMES** — Wygląd aplikacji, motywy i tła kanwy
- **UPDATES & APP DATA** — Stan aktualizacji, gotowość programu hosta, kontrole i metadane
- **PREFERENCES** — Interfejs i obsługa
- **DEBUG LOG** — Podgląd i eksport dziennika diagnostycznego
- **PASSCODE** — Kod dostępu i sesje

Znajdziesz tu też samouczki i materiały społeczności. Kroki, polecenia testowe i oczekiwane wyniki służą wyłącznie do dokumentowania.

## Rozwój

### Podział kodu źródłowego

CTRoadmap korzysta z modelu **open core**. Repozytorium publiczne obejmuje głównie kanwę i diagramy. Pełna aplikacja z podręcznikiem, szafami i widokiem mobilnym powstaje w prywatnym repozytorium i jest dostępna w publicznym obrazie platformy Docker.

Kod publiczny obejmuje część aplikacji, a diagramy mogą odbiegać od najnowszej wersji. Chcę stopniowo dostosować publiczną kanwę do wydanej wersji i zachować swobodę rozwijania dodatkowych funkcji.

**Współpraca.** Ze względu na różnice w kodzie przed większą zmianą przeznaczoną do włączenia do projektu utwórz zgłoszenie lub rozpocznij dyskusję.

### Metoda programowania RailCoding

Rozwijam CTRoadmap z pomocą agenta programistycznego CODEX metodą, którą nazywam **RailCoding**. Planuję i projektuję w projekcie ChatGPT, przekazuję gotowe specyfikacje agentowi CODEX i dokładnie testuję wyniki.

Określam wymagania, projekt, architekturę i ograniczenia, a następnie oceniam wykonanie poszczególnych zadań.

1. **Planowanie.** Spisuję zachowanie funkcji, zakres, ograniczenia i kryteria akceptacji.
2. **Zasady.** Korzystam z dokumentacji, materiałów o architekturze i `AGENTS.md`, aby chronić istniejące funkcje.
3. **Realizacja etapami.** Sprawdzam kod i wpływ zmian na architekturę.
4. **Testowanie.** Weryfikuję schematy, interfejsy i zgodność, kompiluję aplikację i wykonuję testy automatyczne oraz ręczne.
5. **Doskonalenie.** Badam błędy, usuwam regresje, sprawdzam działanie i dokumentuję zmiany przed kolejnym etapem.

CODEX pisze 99% kodu. **Ludzie decydują o projekcie, kierunku rozwoju, priorytetach testów i dopuszczeniu wersji do wydania.**

Powtarzalny proces uzupełnia klasyczne praktyki inżynierii oprogramowania. Nie wyklucza błędów, ale pomaga je wykryć przed wydaniem i zachować odpowiedzialność techniczną podczas korzystania z AI.

## Skróty klawiaturowe

| Skrót | Działanie |
| --- | --- |
| `Ctrl/Cmd + S` | Zapisz natychmiast |
| `Ctrl/Cmd + D` | Duplikuj zaznaczony kafelek |
| `Delete / Backspace` | Usuń zaznaczony kafelek lub relację |
| `/` | Przenieś fokus do wyszukiwania |
| `Escape` | Wyczyść zaznaczenie |

## API

<details>
<summary><strong>Zaawansowana dokumentacja interfejsu API</strong></summary>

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

Serwer eksportuje formaty `markdown`, `yaml` i `mermaid`. Podręcznik PDF korzysta z osobnych punktów końcowych. Przeglądarka generuje pliki PNG kanwy i przepływów bez użycia serwerowego eksportu. Punkty końcowe migawek odczytują lub sprawdzają dane lokalne i nie uruchamiają skanowania hosta.

</details>

## Licencja

CTRoadmap jest dostępny na licencji Apache License 2.0. Zobacz [LICENSE](../LICENSE).

## Współtwórcy

- NoobCity99
- OpenAi CODEX
