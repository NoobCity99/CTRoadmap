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
  <strong>語言</strong><br>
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
  <a href="#使用-docker-安裝-beta-版"><strong>安裝</strong></a>
  &nbsp;&nbsp; | &nbsp;&nbsp;
  <a href="#功能"><strong>功能</strong></a>
  &nbsp;&nbsp; | &nbsp;&nbsp;
  <a href="#開發"><strong>開發</strong></a>
</p>

CTRoadmap 是可自行架設的繪圖與文件工具。您可以為家用實驗室記錄節點、服務、儲存空間、指令碼、設定、網址及彼此的相依關係。除了用 PowerPoint 等工具繪製架構圖，您還能建立獨立的系統紀錄。這個 Web 應用程式在 Docker 中執行，透過瀏覽器操作，並將文件儲存到 atlas.json。

CTRoadmap 優先將資料保留在本機，沒有監控或遠端控制功能。只有您在 Linux 主機上執行新的選用工具**系統快照**時，工具才會以唯讀方式收集基礎結構資訊。Web 應用程式不會啟動掃描或自動新增項目。您必須先檢閱並核准變更，才會將結果儲存到圖集。

<table>
  <tr>
    <td><img src="../assets/v11 canvas.png" width="100%" alt="畫布"></td>
    <td><img src="../assets/v11 hbook.png" width="100%" alt="程式碼編輯器"></td>
  </tr>
  <tr>
    <td><img src="../assets/v11 prism.png" width="100%" alt="規劃模式"></td>
    <td><img src="../assets/v11 rack.png" width="100%" alt="機架"></td>
  </tr>
</table>

## 使用 Docker 安裝 Beta 版

在 Linux 上進行標準安裝時，**請使用下方的 CTRoadmap 安裝程式**。它會設定 Docker 應用程式，以及更新和系統快照所需的主機元件。

### Linux 與 Docker 標準安裝

系統需求

- Linux 伺服器
- Docker
- Docker Compose v2
- `curl`
- Bash、`sha256sum`、標準 Linux 公用程式和憑證授權單位的憑證
- 如需從其他裝置連線，必須能存取連接埠 8088。

建議的安裝方式

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_install.sh -o CTR_install.sh
chmod +x CTR_install.sh
./CTR_install.sh
```

安裝程式會下載並驗證受信任的主機更新程式 `ctr_update.sh`，再由更新程式建立目錄、安裝快照工具、設定 Docker Compose、啟動 CTRoadmap 並檢查執行狀況。**安裝期間不會掃描網路。**

使用單一命令安裝

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_install.sh | bash
```

自訂安裝目錄

```bash
CTR_INSTALL_DIR=/opt/ctroadmap-beta ./CTR_install.sh
```

安裝完成後，請開啟下列網址。

```text
http://YOUR-SERVER-IP:8088
```

預設安裝目錄

```text
~/ctroadmap-beta
```

安裝程式會部署官方的 CTRoadmap Beta 版 Docker 映像。

```text
ghcr.io/noobcity99/ctroadmap:beta
```

您不必複製存放庫，也不必自行安裝 Python、Node.js、npm 或 WhosThere。安裝程式和主機更新程式會處理所需的元件。

### 自 v0.9 起支援 AMD64 和 ARM64

自 **v0.9.0-beta** 起，CTRoadmap 支援 **AMD64 (x86-64)** 和 **ARM64 (64 位元 ARM)** Linux 系統，包括採用 ARM 的家用伺服器、單板電腦和相容的 NAS 裝置。

兩種架構的官方映像都使用 `:beta` 標籤。Docker 會自動選擇正確的版本，**不需要另外下載、改用其他標籤或變更安裝步驟**。

標準安裝也會設定符合主機架構的快照工具。NAS 和 Portainer 使用者請沿用各自平台的安裝與更新程序。

### 在 Synology、NAS 或 Portainer 上安裝

您可以在 NAS 或 Portainer 管理的 Docker 環境中部署 CTRoadmap。各平台有自己的安裝及容器管理程序。

從這些平台提取或更新映像，**不會**安裝或註冊 Linux 主機更新程式或快照工具。此 Beta 版的 [Platform / NAS Managed] 更新模式無法使用系統快照。

NAS 和 Portainer 安裝指南

**https://mariushosting.com/?s=ctroadmap**

### 常用管理命令

在標準 Linux 安裝中執行下列命令。如果安裝在其他位置，請先切換到該目錄。

```bash
cd ~/ctroadmap-beta
docker compose logs -f
docker compose down
docker compose up -d
./ctr_update.sh
```

### 解除安裝

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_uninstall.sh -o CTR_uninstall.sh
chmod +x CTR_uninstall.sh
./CTR_uninstall.sh
```

依預設，解除安裝程式會停止 CTRoadmap，保留安裝內容和永久資料。

自訂安裝路徑

```bash
CTR_INSTALL_DIR='/absolute/install/path' bash ./CTR_uninstall.sh
```

如要完全刪除，請先備份要保留的資料，再輸入下列文字確認。

```text
DELETE
```

<details>
<summary><strong>進階解除安裝與復原方式</strong></summary>

刪除前，程式會先確認 CTRoadmap 的確切安裝位置。程式先嘗試一般刪除，只有在容器建立的受保護檔案仍然存在時，才會使用 `sudo`。

如果 Compose 設定遺失或損毀，程式可透過本機 `data` 和 `exports` 目錄，或預期的容器及其繫結掛接來識別安裝內容。無法確定時就會停止刪除。

完全刪除只會移除已確認的安裝內容，以及可以明確識別且未使用的對應映像參考。其他標籤、無關的輔助檔案、網路和測試記錄都會保留。

</details>

應用程式資料、匯出檔案與快照交換檔的預設目錄

```text
~/ctroadmap-beta/data
~/ctroadmap-beta/exports
~/ctroadmap-beta/imports
```

更新程式也會在主機的 `~/ctroadmap-beta/tools/` 安裝快照工具。

## 使用 Docker 執行

下列 Docker Compose 命令適用於**已安裝**的執行個體。全新安裝 Linux 版時，請使用上方的安裝程式。單獨提取映像或執行 `docker compose up` 不會註冊主機更新程式或安裝快照工具。原始碼存放庫中的 `docker-compose.yml` 供開發組建使用。

```bash
docker compose up -d
```

在瀏覽器開啟

```text
http://localhost:8088
```

停止執行

```bash
docker compose down
```

檢視記錄

```bash
docker compose logs -f
```

**Web 應用程式**只會提供更新資訊和快照就緒狀態。它不會執行主機殼層或 Docker 命令、啟動更新程式或快照掃描，也不會掛接 Docker 通訊端。請自行在終端機執行主機命令。

## 更新 CTRoadmap

在標準 Linux 安裝中，**主機更新程式** (`ctr_update.sh`) 負責更新應用程式及維護快照整合。自 v0.2.0 起，它也可以在一般更新期間安全地更新本身。

CTRoadmap 會通知您有可用的更新。**何時在主機執行命令由您決定。** Web 應用程式不會代為更新。

選取頂端列上帶有動畫的更新按鈕，或開啟下列頁面。

[設定] → [Updates & App Data] → [Updates]

畫面會顯示執行中的版本、最新版本、更新方式、更新程式狀態、版本資訊和上次主機更新結果。

新版更新流程教學影片

**https://youtu.be/J1XttoXelqs**

### 標準 Linux 安裝

請執行下列命令。如果使用自訂目錄，請將第一行改為實際路徑。

```bash
cd ~/ctroadmap-beta
./ctr_update.sh
```

有可用的更新時，畫面可能會顯示 [BACKUP ATLAS + COPY UPDATE COMMAND]。應用程式會先儲存目前的圖集，開始下載附有時間戳記的 JSON 備份，再複製要在主機執行的命令。

主機上的 `ctr_update.sh` 會執行下列工作。

- 驗證安裝內容、Docker 和 Compose 設定，以及主機架構的相容性。
- 尋找相容且已驗證的更新程式版本，必要時先更新本身。
- 避免多個更新程序同時執行。
- 設定並驗證 `imports/` 的唯讀掛接，保留受支援的自訂資料和匯出掛接。
- 在 `tools/` 安裝或修復已驗證的快照工具，包括 WhosThere、本機清查及正規化工具。
- 提取最新版映像，視需要重建容器，並檢查 `/api/health`。
- 記錄更新程式和整合狀態，供應用程式顯示就緒狀態及歷次結果。

即使映像已是最新版，相同命令也能修復缺少的快照整合。更新程式不會修改圖集、清理 Docker 資源、安裝系統套件、在未告知的情況下使用 `sudo` 或移動安裝位置。

容器更新失敗時不會自動回復舊版。更新程式會保留圖集資料和匯出檔案，並提供診斷資訊供您在重試前查看。更新前請確認重要備份可用。

### 舊版更新程式的一次性轉換

**Host Updater v0.1.1** 無法自行更新。請完成一次性設定，改用與 v0.9 相容的 **v0.2.0**。一般更新按鈕的位置可能出現下列訊息。

- [FINISH UPDATE SETUP] — 完成更新設定
- [REPAIR REQUIRED] — 需要修復
- [UPDATER REFRESH REQUIRED] — 需要重新安裝更新程式
- [LEGACY UPDATE METHOD DETECTED] — 偵測到舊版更新方式

**您不必重新安裝 CTRoadmap。** 請執行更新畫面提供且已驗證的設定或修復命令。這個命令使用 `--register-only` 安裝並註冊相容的更新程式。此時不會提取新映像、重新啟動應用程式、修改 Compose 或安裝快照工具。

完成設定後，請依序操作。

1. 返回 [設定] → [Updates & App Data] → [Updates]，選取 [Check Now]。
2. 執行畫面上的一般主機更新命令，或在安裝目錄執行 `./ctr_update.sh`。
3. 等候程式完成更新，並安裝及驗證 `imports/` 整合和快照工具。之後可透過一般更新命令套用受支援的修補程式。

如果略過過渡版本或只更新過容器，也能使用這個方法。**只更新映像不會升級主機更新程式，也不會啟用系統快照。** 應用程式必須先確認主機整合已完成。

### 由 NAS 或 Portainer 管理的安裝

**請勿**將 NAS 或 Portainer 管理的堆疊切換到 Linux 主機更新程式。

在更新設定中選擇 [Platform / NAS Managed]，並繼續使用平台原有的更新程序。

**https://mariushosting.com/?s=ctroadmap**

更新對話方塊不會顯示 Linux 主機命令。單獨更新容器無法設定必要工具和掛接，因此 v0.9 的系統快照功能表也會停用。

### 檢查更新與提醒

[Check Now] 只會立即檢查一次，不會永久開啟背景檢查。

若無法取得更新資訊清單，舊版資訊可能仍會顯示。只有重新連線並成功檢查後，畫面才會再次提供可執行的命令。

[Remind Me Later] 會在此瀏覽器中將通知延後 24 小時。

如果主機更新失敗，畫面會優先顯示 [UPDATE FAILED]，讓您在重試前檢閱錯誤。

### 更新前備份圖集

執行命令前，您可以在更新對話方塊下載附時間戳記的 JSON 備份。這份檔案包含圖集結構和文件。如要保留所有永久檔案，請參閱下一節。

## 資料與備份

永久資料存放在可替換的應用程式容器之外。更新或更換容器時，圖集會保留。

### 快速備份圖集

使用 [Download Your Atlas] 或 [BACKUP ATLAS] 下載可攜式的圖集 JSON 複本。

### 完整備份 CTRoadmap

請保留 **`data/` 和 `exports/`**，以還原圖集、上傳的資源、設定和產生的檔案。也請備份 `imports/` 中的重要快照、Compose 設定和自訂的 `.env` 檔案。主機更新程式通常可以重新安裝 `tools/` 中的工具。

下列範例從預設安裝目錄開始，在**安裝資料夾外**建立附時間戳記的備份。

```bash
cd ~/ctroadmap-beta
backup_dir="$HOME/ctroadmap-backups/$(date +%Y%m%d-%H%M%S)"
mkdir -p "$backup_dir"
cp -a data exports docker-compose.yml "$backup_dir/"
[ ! -d imports ] || cp -a imports "$backup_dir/"
[ ! -f .env ] || cp -a .env "$backup_dir/"
```

自訂安裝時請調整開頭的 `cd`。妥善保護含有本機密碼或私人設定的備份。解除安裝或對主機進行破壞性變更前，請將重要備份放在安裝目錄外。

永久資料與工具

- `data/atlas.json` — 主要圖集，包括圖塊、關聯、家族、堆疊、機架、流程、手冊設定和已儲存的圖層
- `data/history/` — 持續保留的復原及重做記錄
- `data/assets/icons/` — 透過圖示庫上傳的圖示
- `data/assets/handbook/` — 手冊標誌
- `data/auth.json` — 啟用時的本機存取密碼設定及工作階段狀態
- `data/update_state.json` — 更新設定和快取的通知狀態
- `data/host_updater_state.json` — 更新程式註冊資訊、上次結果和快照整合狀態
- `exports/` — Markdown、YAML、Mermaid、PDF 等匯出檔案
- `imports/ctr-system-snapshot.json` — 上次執行主機命令產生的快照，可保留供日後檢閱
- `tools/` — 已驗證且通常可以重新安裝的主機快照工具

可攜式 JSON 不包含上傳的圖片、驗證設定、歷程記錄、更新狀態、快照或匯出檔案。

即使重新啟動瀏覽器或容器，仍可從工具列復原和重做圖集變更。您也可以單獨複製或匯入 `data/atlas.json`。

# 功能

## 本機存取密碼

Web 介面的身分驗證預設為停用，設定密碼後才會啟用。

在 [設定] → [Passcode] 中，您可以建立或變更密碼、登出目前瀏覽器或所有使用中的工作階段，或移除密碼保護。

密碼只控制本機應用程式的存取權。如果允許從受信任的區域網路或 VPN 以外連線，請另外保護網路及主機安全。

## 功能概覽

### 畫布編輯器

您可以在畫布上呈現家用實驗室各系統的運作關係。

- 建立、編輯、複製、刪除、拖曳、搜尋及篩選圖塊。
- 記錄節點、服務、容器、磁碟機、掛載點、指令碼、設定、機密參考、流程、IoT 裝置、網址、檢查和筆記。
- 指定主要節點，將子圖塊放在所屬系統下方。
- 定義關聯類型，編輯標籤、筆記、端點、連接埠和方向。
- 在兩個圖塊間拖曳連線以開啟 [建立關聯]。選擇是否建立父子關係及連接線類型。畫面只會列出符合階層和家族規則的選項。
- 讓連接線穿越或繞過圖塊。
- 瀏覽時鎖定畫布，避免誤改。
- 填寫檢查命令及預期結果，不執行命令。
- 使用自動儲存，或選取 [儲存] 立即儲存。

### 流程圖塊與泳道

您可以在相關系統旁記錄作業程序。

- 從 [圖塊面板] 新增流程，選取該圖塊，再選擇 [開啟流程工作區]。
- 建立可編輯的泳道，加入程序、決策、等候、使用者動作、開始、結束和筆記。
- 在泳道間拖曳元素並連接成流程。
- 將泳道連結到圖集中的圖塊或家族。
- 在流程工作區編輯文件、泳道、元素、連接線與圖集參考。
- 在手冊中以唯讀方式檢視泳道圖，或將完整圖表匯出為 PNG。
- 受生命週期狀態鎖定的流程只能以唯讀方式開啟。

舊版的步驟式流程仍可編輯。新流程使用泳道工作區。CTRoadmap 不會執行記錄的程序或檢查。

### 手冊

手冊直接從圖集整理技術文件、設定筆記、網路參考及實體設備紀錄，不必維護另一份複本。

- **瀏覽架構。** 依主要節點、家族、階層及關聯瀏覽。在手冊項目與畫布圖塊間切換，並檢視相關流程和泳道。
- **NotePages。** 每個圖塊可有多個命名頁面，支援純文字、Markdown、設定或程式碼。您可以重排索引標籤，並在匯入後編輯快照文件。
- **程式碼編輯器。** 在手冊或全頁編輯器中維護指令碼和設定檔。支援 30 種語言的語法醒目提示、草稿管理、程式碼比較和設定檢查。切換草稿時保留編輯位置及本機歷程記錄。
- **HyperNotes。** 在 Markdown 筆記中使用 `@@` 連結圖塊，或將目前的欄位值插入筆記與程式碼。手冊和相容的 PDF 都能使用圖塊連結。
- **通訊錄。** 彙整圖集中的 IP 位址、網域及網址。從支援的欄位開啟辨識出的位址，並連回原始文件。
- **實體設備。** 查閱機架設備、實體連接埠、配線架連線、纜線表、磁碟機槽和伺服器儲存空間。
- **匯出。** 將個別頁面和草稿另存為 PDF、純文字、Markdown 或適用的設定檔和程式碼檔案。完整手冊 PDF 支援封面、導覽、階層式目錄、書籤及自訂分冊和章節，可納入通訊錄、泳道、實體配線及選用的快照文件。
- **個人化。** 加入手冊標誌，並透過唯讀的行動版檢視瀏覽文件。

### 機架檢視編輯器

呈現實體配置、連線與儲存空間，同時保留畫布上的邏輯階層。

- **設備配置。** 將設備放在指定的機架單位，選擇正面、背面或兩面。連結現有的圖塊，或建立僅供機架使用的元件。
- **安裝位置。** 設定寬度和深度，拖曳時預覽是否放得下，依可用空間調整配置。符合條件的設備也可放在支援的機架頂端。
- **連接埠與纜線。** 定義連接埠，連接相容的裝置，並記錄 DATA、VIDEO 和 POWER 連線，包括 PoE。跨配線架、背板、機架正反面及多段纜線追蹤路徑。暫時拔除端點時仍會保留配線紀錄。
- **追蹤。** 在連線表中檢視連線和相關電路。選取設備或連接埠即可醒目提示相關連線及纜線路徑。
- **儲存設備。** 將直連式或背板式磁碟機槽及編號的伺服器插槽與設備關聯，並記錄在手冊中。
- **面板。** 使用示意圖或影像製作面板，建立 ABS 空白面板，自訂風扇和格柵。
- **外觀。** 調整色彩、背景、材質、把手、腳輪、設備外觀及圖案。
- **文件與匯出。** 在電腦或行動裝置上檢視機架，產生機架影像，並在手冊及相容的 PDF 中查閱設備、配線和儲存資訊。

### 圖層

建立、重新命名、編輯及刪除同一圖集的已儲存檢視。依圖塊類型、生命週期、家族和關聯可見度篩選。在支援的檢視切換版面配置，不必複製或刪除設備。

### 規劃模式

分開建立規劃中的圖塊和關聯，以不同外觀區別現有系統與未來變更。完成作業後，再將規劃項目改為使用中。

### 家族

將相關圖塊放入已命名並以色彩區分的家族區域。您可在手冊和圖層篩選條件中使用家族。移動區域或調整大小不會改變成員間的關聯。

### 堆疊

將同一節點下的同層圖塊和支援的掛載點子項目收合成堆疊，讓密集的配置更容易閱讀。展開、聚焦或解除堆疊都不會刪除或改寫圖集物件與關聯。

### 系統快照與 INGEST

您可以自行啟動**系統快照**。主機工具會透過 **WhosThere** 掃描區域網路一次，並在 **Linux 本機清查**服務、容器、網路、儲存空間和掛載點，再驗證並合併結果。整個過程都是唯讀操作，主機服務和圖集不會改變。

1. **收集。** 在 [匯入] → [系統快照] 選取 [COPY COMMAND]，自行在 Linux 主機終端機或 SSH 工作階段執行命令。Web 應用程式不會啟動命令。
2. **準備。** 工具會產生 `imports/ctr-system-snapshot.json`。應用程式透過 Docker 唯讀掛接讀取檔案。對話方塊會等候較新的有效檔案，再提供 [REVIEW SNAPSHOT] 選項。您也可以稍後檢閱現有快照。
3. **檢閱。** 在 INGEST 面板查看詳細資料，選取需要的項目，調整建議的類型和階層，並確認可能與現有圖塊相符的項目。
4. **匯入。** 選取 [IMPORT SELECTIONS] 新增已核准的項目。如要取代圖集，必須明確選取 [Replace the current Atlas with this ingest]。只執行掃描不會新增任何項目。

工具只會使用 **`ctr-system-snapshot.json`** 交換資料，不會自動選用 `ctr-system-snapshot (1).json` 等複本，也不保留掃描歷程或持續監控網路。只有較新的快照會取代舊檔。如要封存，請重新命名複本並另存到其他位置。匯入後可在手冊的 NotePages 檢視及編輯文件。

**可用性。** 在標準 Linux 安裝中，主機更新程式會設定工具及唯讀掛接。在完成驗證前，例如只手動更新了 Docker 映像時，選項 [匯入] → [系統快照] 會維持停用並提示您查看更新說明。v0.9 Beta 版的 [Platform / NAS Managed] 模式不支援快照。

### 匯入與匯出

**圖集備份與還原**

- 將圖集下載為可攜式 JSON。匯入時，請先驗證檔案並預覽，再取代目前的圖集。

**系統快照與 INGEST**

- 視需要啟動掃描並檢閱結果，然後新增所選項目或取代圖集。請參閱 [系統快照與 INGEST](#系統快照與-ingest)。

**大型語言模型輔助匯入**

- 選取 [匯入] → [大型語言模型（LLM）輔助匯入] 下載 **LLM 匯入指南**。
- 將指南及現有的清查清單或文件提供給您選擇的外部模型。請模型產生 `atlas.json`，再回到 [匯入] → [匯入圖集 JSON 檔案] 驗證並匯入。
- CTRoadmap 不會執行或連線到模型。快照預設會新增項目，**匯入 JSON 則會在確認後取代目前的圖集**。

**文件匯出**

- 產生 Markdown、YAML 或 Mermaid 檔案，或將完整手冊匯出為已排版的 PDF，可選擇包含通訊錄、泳道、快照文件和目錄。

**影像匯出**

- 設定標題與標題卡，將整個使用中的畫布圖層連同樣式匯出為 PNG。
- 從手冊文章將完整的流程泳道圖匯出為 PNG。

圖集 JSON 只含圖集本身。若要保留上傳的影像、驗證設定、永久歷程記錄、更新狀態和先前匯出的檔案，請完整備份永久資料。

### 行動版檢視

在手機或平板電腦上使用觸控介面，以唯讀方式查閱下列內容，避免意外變更。

- 畫布
- 手冊
- 機架
- 流程與泳道圖

### 外觀

在 [設定] → [Appearance / Themes] 選擇 [CLASSIC] 或 [ZIMA]。套用前可預覽畫布佈景主題和背景。從圖示庫將內建或自行上傳的圖示指派給圖塊。調整畫布和連接線外觀不會影響圖集。

### 設定與管理

設定對話方塊集中顯示下列控制項。

- [APPEARANCE / THEMES] — 應用程式外觀、畫布佈景主題和背景
- [UPDATES & APP DATA] — 更新狀態、主機更新程式就緒狀態、更新檢查及中繼資料
- [PREFERENCES] — 介面與互動偏好設定
- [DEBUG LOG] — 檢閱或匯出疑難排解記錄
- [PASSCODE] — 本機存取密碼和工作階段

您也可以從這裡開啟教學課程和社群資源。流程步驟、檢查命令和預期結果只供記錄，不會執行。

## 開發

### 分開維護原始碼

CTRoadmap 採用**開放核心模式**。公開存放庫以畫布和繪圖功能為主。包含手冊、機架及行動版檢視的完整應用程式在私人存放庫中開發，並透過公開的 Docker 映像發行。

公開存放庫只有部分原始碼，繪圖功能也可能落後於最新版本。我的目標是讓公開畫布逐步與發行版同步，並保留開發其他功能的彈性。

**參與開發。** 兩邊的程式碼有所差異。如果您希望專案納入大型變更，請在動工前先提出議題或發起討論。

### RailCoding 開發方法

我使用名為 **RailCoding** 的方法，在程式設計代理程式 CODEX 的協助下開發 CTRoadmap。我在 ChatGPT 專案中規劃與設計，將定稿的建置規格交給 CODEX，然後進行完整測試。

我會決定產品需求、設計、架構和限制，將工作拆分為可檢閱的任務並驗證成果。

1. **規劃。** 在規格中寫明功能行為、範圍、限制及驗收標準。
2. **設定界限。** 依據專案文件、架構參考和 `AGENTS.md` 保護現有功能。
3. **逐步實作。** 分階段檢閱程式碼變更及其對架構的影響。
4. **驗證與測試。** 檢查資料結構描述、介面與相容性，執行自動化測試、建置及手動功能測試。
5. **檢閱與改善。** 調查失敗原因、修正迴歸問題、確認行為並記錄變更，再進入下一階段。

CODEX 撰寫了 99% 的程式碼。**設計決策、開發方向、測試優先順序和發行驗收仍由人員負責。**

這套可重複執行的流程可配合傳統軟體工程實務，協助在發行前找出錯誤。它無法排除所有問題，但能讓團隊在使用 AI 時持續承擔技術責任。

## 鍵盤快速鍵

| 快速鍵 | 動作 |
| --- | --- |
| `Ctrl/Cmd + S` | 立即儲存 |
| `Ctrl/Cmd + D` | 複製選取的圖塊 |
| `Delete / Backspace` | 刪除選取的圖塊或關聯 |
| `/` | 將焦點移到搜尋欄 |
| `Escape` | 清除選取範圍 |

## API

<details>
<summary><strong>進階 API 參考</strong></summary>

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

伺服器支援的匯出格式為 `markdown`、`yaml`、`mermaid`。手冊 PDF 使用專用端點。畫布與流程的 PNG 由瀏覽器產生，不會使用伺服器匯出端點。快照端點只會讀取或檢閱本機資料，不會啟動主機掃描。

</details>

## 授權

CTRoadmap 採用 Apache License 2.0。請參閱 [LICENSE](../LICENSE)。

## 參與者

- NoobCity99
- OpenAi CODEX
