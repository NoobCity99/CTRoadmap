![CTRoadmap](readmebanner8.png)

<p align="center">
  <a href="https://github.com/NoobCity99/CTRoadmap/stargazers">
    <img src="https://img.shields.io/github/stars/NoobCity99/CTRoadmap?style=for-the-badge&logo=github&color=E53935">
  </a>
  <a href="https://github.com/NoobCity99/CTRoadmap/pkgs/container/ctroadmap">
    <img src="https://img.shields.io/badge/dynamic/json?url=https://ghcr-badge.elias.eu.org/api/NoobCity99/CTRoadmap/ctroadmap&query=downloadCount&label=DOWNLOADS&logo=docker&style=for-the-badge">
  </a>
  <a href="https://github.com/NoobCity99/CTRoadmap/releases">
    <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2FNoobCity99%2FCTRoadmap%2Fmain%2Flatest.json&amp;query=%24.latest_version&amp;label=release&amp;logo=github&amp;style=for-the-badge&amp;color=0078D4" alt="Latest CTRoadmap release">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Synology-UGreen-green?style=for-the-badge&logo=sega">
  <img src="https://img.shields.io/badge/ARM64-READY-yellow?style=for-the-badge">
  

</p>

<p align="center">
  <strong>Language</strong><br>
  <a href="README.md"><img src="frontend/public/assets/i18n/flags/en.svg" width="28" height="28" alt="English" title="English"></a>
  <a href="readlocal/README.es.md"><img src="frontend/public/assets/i18n/flags/es.svg" width="28" height="28" alt="Español" title="Español"></a>
  <a href="readlocal/README.it.md"><img src="frontend/public/assets/i18n/flags/it.svg" width="28" height="28" alt="Italiano" title="Italiano"></a>
  <a href="readlocal/README.bg.md"><img src="frontend/public/assets/i18n/flags/bg.svg" width="28" height="28" alt="Български" title="Български"></a>
  <a href="readlocal/README.de.md"><img src="frontend/public/assets/i18n/flags/de.svg" width="28" height="28" alt="Deutsch" title="Deutsch"></a>
  <a href="readlocal/README.en-GB.md"><img src="frontend/public/assets/i18n/flags/en-GB.svg" width="28" height="28" alt="English (United Kingdom)" title="English (United Kingdom)"></a>
  <a href="readlocal/README.fr.md"><img src="frontend/public/assets/i18n/flags/fr.svg" width="28" height="28" alt="Français" title="Français"></a>
  <a href="readlocal/README.nl-NL.md"><img src="frontend/public/assets/i18n/flags/nl-NL.svg" width="28" height="28" alt="Nederlands (Nederland)" title="Nederlands (Nederland)"></a>
  <a href="readlocal/README.pl.md"><img src="frontend/public/assets/i18n/flags/pl.svg" width="28" height="28" alt="Polski" title="Polski"></a>
  <a href="readlocal/README.pt-BR.md"><img src="frontend/public/assets/i18n/flags/pt-BR.svg" width="28" height="28" alt="Português (Brasil)" title="Português (Brasil)"></a>
  <a href="readlocal/README.ro.md"><img src="frontend/public/assets/i18n/flags/ro.svg" width="28" height="28" alt="Română" title="Română"></a>
  <a href="readlocal/README.zh-TW.md"><img src="frontend/public/assets/i18n/flags/zh-TW.svg" width="28" height="28" alt="繁體中文（台灣）" title="繁體中文（台灣）"></a>
</p>

<p align="center">
  <a href="#beta-docker-install"><strong>INSTALL</strong></a>
  &nbsp;&nbsp; | &nbsp;&nbsp;
  <a href="#features"><strong>FEATURES</strong></a>
  &nbsp;&nbsp; | &nbsp;&nbsp;
  <a href="#development"><strong>DEVELOPMENT</strong></a>
  &nbsp;&nbsp; | &nbsp;&nbsp;
  <a href="https://github.com/NoobCity99/CTRoadmap/wiki"><strong>WIKI</strong></a>
  &nbsp;&nbsp; | &nbsp;&nbsp;
  <a href="https://github.com/NoobCity99/CTRoadmap/releases"><strong>RELEASES</strong></a>
</p>

CTRoadmap is a self-hosted, local-first diagramming and documentation platform built for homelabs. Map your infrastructure, document your services, preserve your configurations and recovery procedures, and record your physical rack layouts and connections. Everything lives in a shared Atlas, connecting your logical infrastructure, operational documentation and physical equipment.

CTRoadmap does not monitor, manage or control your infrastructure. Just Document.  It is a Docker-served browser webapp that saves your system documentation to an atlas.json file.

The **System Snapshot** tool collects read-only infrastructure information only when you choose to run it on your Linux host. The web app does not initiate scans or automatically add discoveries to your Atlas; you review and approve proposed changes before they are saved.


<table>
  <tr>
    <td><img src="assets/v11 canvas.png" width="100%" alt="Canvas"></td>
    <td><img src="assets/v11 hbook.png" width="100%" alt="Code editor"></td>
  </tr>
  <tr>
    <td><img src="assets/v11 prism.png" width="100%" alt="Planning Mode"></td>
    <td><img src="assets/v11 rack.png" width="100%" alt="Rack View"></td>
  </tr>
</table>

## Beta Docker Install

For standard Linux installations, **use the CTRoadmap installer below**. It sets up both the Docker application and the host-side components needed for updates and System Snapshot.

### Standard Linux / Docker install

Requirements:

- Linux server
- Docker
- Docker Compose v2
- `curl`
- Bash, `sha256sum`, standard Linux utilities, and CA certificates
- Port 8088 reachable if accessing CTRoadmap from another machine

Recommended install:

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_install.sh -o CTR_install.sh
chmod +x CTR_install.sh
./CTR_install.sh
```

The installer downloads and verifies the trusted host-side `ctr_update.sh` updater, then lets it handle the installation. The updater prepares the application directories, installs the Snapshot utilities, configures Docker Compose, starts CTRoadmap, and checks that the app is healthy. **No network scan is performed during installation.**

One-liner install:

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_install.sh | bash
```

Custom install directory:

```bash
CTR_INSTALL_DIR=/opt/ctroadmap-beta ./CTR_install.sh
```

After installation, open:

```text
http://YOUR-SERVER-IP:8088
```

The default installation directory is:

```text
~/ctroadmap-beta
```

**Behind the scenes:** The installer deploys the official CTRoadmap beta Docker image:

```text
ghcr.io/noobcity99/ctroadmap:beta
```

You do **not** need to clone this repository or install Python, Node.js, npm, or WhosThere yourself for a standard Linux installation. The installer and host updater handle the required application and Snapshot components.

- [!NOTE]
Looking for the full application? The official Docker image includes all CTRoadmap workspaces. This repository contains the open-source Canvas implementation and supporting deployment files. See Development for details.

- [!IMPORTANT]
CTRoadmap starts with open access and a shared Atlas. Keep your installation on a trusted network and configure a Local Access Passcode before entering sensitive information. Protect downloaded backups separately.

### AMD64 & ARM64 Support (New in v0.9)

Starting with **v0.9.0-beta**, CTRoadmap supports both **AMD64 (x86-64)** and **ARM64 (64-bit ARM)** Linux systems, expanding compatibility to ARM-based home servers, single-board computers, and compatible NAS devices.

The official Docker image supports both architectures under the same `:beta` tag. Docker automatically selects the correct version for your system, so **no separate download, image tag, or installation procedure is required**.

For standard Linux installations, the CTRoadmap installer and Host Updater also provision the appropriate architecture-specific Snapshot utilities. NAS and Portainer users should continue following their platform's normal deployment and update procedures.

### Synology / NAS / Portainer installs

CTRoadmap can also be deployed through NAS and Portainer-managed Docker environments.

Those platforms have their own install and container-management workflows, so this README does not duplicate platform-specific setup instructions. Pulling or updating the Docker image through NAS/Portainer does **not** install or register CTRoadmap's Linux host updater or Snapshot tools. In this beta, System Snapshot is unavailable under the Platform / NAS Managed update workflow.

For NAS / Portainer installation guidance, see:

**https://mariushosting.com/?s=ctroadmap**

### Common management commands

For the default Linux installation:

```bash
cd ~/ctroadmap-beta
docker compose logs -f
docker compose down
docker compose up -d
./ctr_update.sh
```

If CTRoadmap is installed somewhere else, use that installation directory instead.

### Uninstall

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_uninstall.sh -o CTR_uninstall.sh
chmod +x CTR_uninstall.sh
./CTR_uninstall.sh
```

By default, the uninstaller stops CTRoadmap while preserving the installation and persistent data.

For a custom installation:

```bash
CTR_INSTALL_DIR='/absolute/install/path' bash ./CTR_uninstall.sh
```

Full deletion requires an explicit confirmation by typing:

```text
DELETE
```

Back up anything you want to keep before choosing full deletion.

<details>
<summary><strong>Advanced uninstall / recovery behavior</strong></summary>

The uninstaller validates the exact CTRoadmap installation before deleting anything. It first attempts ordinary deletion and uses `sudo` only if protected container-created files remain.

Missing or damaged Compose configuration can use a recovery path when the installation can still be matched safely through the local `data` / `exports` directories or the expected CTRoadmap container and bind mounts. If the installation cannot be identified confidently, deletion stops rather than guessing.

Full deletion removes only the matched CTRoadmap installation and exact unused CTRoadmap image reference when safely identifiable. Other image tags, unrelated helper files, networks, and test logs are preserved.

</details>

The default installation keeps its application data, generated exports, and Snapshot handoff in:

```text
~/ctroadmap-beta/data
~/ctroadmap-beta/exports
~/ctroadmap-beta/imports
```

The updater also provisions `~/ctroadmap-beta/tools/` for host-side Snapshot utilities.

## Run With Docker

Use the following Docker Compose commands to manage an **already installed** CTRoadmap instance. For a complete new Linux installation, use the installer above: a standalone image pull or `docker compose up` does not register the Host Updater or provision Snapshot tools. The source repository's `docker-compose.yml` is intended for development builds.

```bash
docker compose up -d
```

Open:

```text
http://localhost:8088
```

Stop:

```bash
docker compose down
```

Logs:

```bash
docker compose logs -f
```

CTRoadmap's **web application** only advises you about updates and Snapshot readiness. It never runs host shell commands, Docker commands, the host updater, or a Snapshot scan, and it does not mount the Docker socket. You explicitly run host commands in your own terminal.

## Updating CTRoadmap

For standard Linux installations, the **Host Updater** (`ctr_update.sh`) handles application updates and maintains the host-side integration used by System Snapshot. Starting with updater v0.2.0, it can also securely refresh its own executable during a normal update run.

CTRoadmap tells you when an update is available, but **you remain in control of when anything runs on the host**. The web app never performs the update for you.

Open the animated TopBar update button or:

**Settings → Updates & App Data → Updates**

The update screen shows the running version, latest available version, update method, updater status, release notes, and the result of the last host update.

For a walkthrough of the new update process:

**https://youtu.be/J1XttoXelqs**

### Standard Linux installations

For a normal Linux installation, the supported update path is:

```bash
cd ~/ctroadmap-beta
./ctr_update.sh
```

If you used a custom installation directory, run the updater from that directory instead.

When an update is available, CTRoadmap can provide a **BACKUP ATLAS + COPY UPDATE COMMAND** action. The application first saves the current Atlas and starts a timestamped backup download, then copies the appropriate command for you to run on the host.

`ctr_update.sh` handles the host-side update work:

- validates the installation, Docker/Compose configuration, and supported host architecture;
- checks for a compatible, verified updater release and can update itself before performing the normal update;
- prevents overlapping updater runs;
- prepares and verifies the read-only `imports/` mount without discarding supported custom data and export mounts;
- installs or repairs the verified System Snapshot utilities under `tools/` (including WhosThere, local inventory, and normalization tools);
- pulls the current CTRoadmap release image, recreates the container when needed, and verifies `/api/health`;
- records updater and integration status so the application can report readiness and past results.

The same normal updater command can repair missing Snapshot integration even when the app image is already current. The updater does **not** edit your Atlas, prune Docker resources, install system packages, silently use `sudo`, or relocate your installation.

There is no automatic rollback of an application-container update. If an update fails, the updater preserves persistent Atlas data and exports and reports diagnostics before you retry. Verify important backups before updating.

### Existing users: one-time updater transition

A standard Linux installation using the older **Host Updater v0.1.1** needs a one-time setup/refresh to move to the v0.9-compatible **v0.2.0** updater. The older updater cannot update itself. CTRoadmap may show one of these states instead of the normal update action:

- **FINISH UPDATE SETUP**
- **REPAIR REQUIRED**
- **UPDATER REFRESH REQUIRED**
- **LEGACY UPDATE METHOD DETECTED**

**You do not need to reinstall CTRoadmap.** Follow the verified setup/repair/refresh command supplied by the update screen. That command uses `--register-only` to install/register the compatible updater; it **does not** pull a new application image, restart the app, change Compose, or provision the Snapshot tools yet.

After that one-time setup:

1. Return to **Settings → Updates & App Data → Updates** and choose **Check Now**.
2. Run the normal Host Updater command shown by CTRoadmap (or run `./ctr_update.sh` from your installation directory).
3. Let the updater complete the application update and verify/install the `imports/` integration and Snapshot tools. Future supported updater patches are handled through the normal update command.

This also provides a recovery path for users who skipped a transition release or previously updated only their Docker container. **Updating the Docker image alone does not upgrade the host updater or enable System Snapshot.** Snapshot remains disabled until the app can verify completed host integration.

### NAS / Portainer-managed installations

Do **not** switch a NAS / Portainer-managed CTRoadmap stack to the Linux host updater.

Choose **Platform / NAS Managed** in CTRoadmap's update settings and continue using the normal update process for your NAS or Portainer installation.

For platform-specific guidance, see:

**https://mariushosting.com/?s=ctroadmap**

The CTRoadmap update modal will not offer the Linux host-updater command when the installation is set to Platform / NAS Managed. The v0.9 System Snapshot menu is also disabled for this workflow; updating the NAS container alone does not provision the required host-side tools and mount.

### Update checks and reminders

**Check Now** performs a fresh update check without permanently enabling passive checks.

If CTRoadmap cannot reach the update manifest, it may continue showing historical release information, but it will not treat a stale command as safe to run. Actionable update commands return only after a successful live check.

**Remind Me Later** snoozes the update notice for 24 hours in that browser.

If the host updater reports a failed update, **UPDATE FAILED** takes priority so you can review the reported error before attempting another update.

### Atlas backup before updating

Check that the Atlas download finished, then make a [full installation backup](#full-ctroadmap-backup) before running the update command.

## Data And Backup

CTRoadmap stores persistent state outside the disposable application container so replacing or updating the container does not replace your Atlas.

### Quick Atlas backup

Save a portable copy with **Download Your Atlas** or the update screen's **BACKUP ATLAS** button. Check which file your browser saved.

- **JSON** contains your Atlas records and documentation. It omits uploaded images and separately stored Prism drawings.
- **[ZIP with assets](https://github.com/NoobCity99/CTRoadmap/wiki/Backing-Up-an-Atlas)**, when available, can include drawings and uploaded files. Select all items to keep the Atlas, all Prisms and their assets together.

Back up your current Atlas before [restoring a download](https://github.com/NoobCity99/CTRoadmap/wiki/Restoring-or-Replacing-an-Atlas). **Importing replaces your current records.** To preserve history, access settings and generated exports too, make a full installation backup.

### Full CTRoadmap backup

Before an upgrade, migration or uninstall, record the running version, image, port and host paths for every mount. Finish saving, pause edits and wait for any host tools to finish.

**Stop the project before copying files.** For the default Linux installation, these commands create a new timestamped directory outside the installation, stop CTRoadmap and copy the entire installation, including hidden files and permissions.

```bash
cd "$HOME/ctroadmap-beta" &&
  backup_dir="$HOME/ctroadmap-backups/$(date +%Y%m%d-%H%M%S)" &&
  mkdir -p "$HOME/ctroadmap-backups" &&
  mkdir "$backup_dir" &&
  docker compose down &&
  cp -a "$PWD/." "$backup_dir/"
```

For a custom installation, adjust the source and destination paths. On NAS or Portainer, stop the project through its manager and copy the installation using the host's backup tools. **Copy any externally mounted folders separately** while the project is stopped.

Check for copy errors and unreadable files. To resume service, run `docker compose up -d` from the original installation directory or restart the project in its manager.

Keep a protected copy off the host. Follow the [installation recovery guide](https://github.com/NoobCity99/CTRoadmap/wiki/Backing-Up-and-Recovering-an-Installation) to restore to an isolated location and verify your Atlas, history and uploaded assets before discarding the original.

Persistent data includes:

- `data/atlas.json` — your canonical Atlas containing tiles, relationships, families, stacks, racks, Flows, Handbook settings, and saved Layers.
- `data/history/` — persistent rolling Undo/Redo history.
- `data/assets/icons/` — icons uploaded through the Icon Library.
- `data/assets/handbook/` — Handbook logo assets.
- `data/auth.json` — Local Access Passcode configuration and session state when enabled.
- `data/update_state.json` — update settings and cached advisory state.
- `data/host_updater_state.json` — Host Updater registration, last result, and Snapshot integration state.
- `exports/` — generated Markdown, YAML, Mermaid, PDF, and other exported files.
- `imports/ctr-system-snapshot.json` — the latest System Snapshot, if you have run the host command; optional to retain for later review.
- `tools/` — verified host-side Snapshot utilities supplied by the updater, which can normally be re-provisioned.

The toolbar provides persistent Undo and Redo for Atlas edits. History survives browser and container restarts and is stored separately from `data/atlas.json`.

# FEATURES

All three workspaces in the full Docker app share one **Atlas**. The optional [Local Access Passcode](https://github.com/NoobCity99/CTRoadmap/wiki/Managing-Local-Access) is off by default. Protect the host and network even when sign-in is enabled.

*(Links below redirect to CTR WIKI)*

## [Canvas](https://github.com/NoobCity99/CTRoadmap/wiki/Canvas)

[Create your first Atlas](https://github.com/NoobCity99/CTRoadmap/wiki/Creating-Your-First-Atlas) by mapping a server and the services it hosts. See which services share storage and use [Planning Mode](https://github.com/NoobCity99/CTRoadmap/wiki/Planning-Changes) to sketch a migration alongside your current setup.

Review a [System Snapshot](https://github.com/NoobCity99/CTRoadmap/wiki/System-Snapshot) in [INGEST](https://github.com/NoobCity99/CTRoadmap/wiki/Reviewing-a-Snapshot-in-INGEST) to add selected items. [Importing Atlas JSON](https://github.com/NoobCity99/CTRoadmap/wiki/Restoring-or-Replacing-an-Atlas) **replaces the current Atlas** after confirmation.

**NEW PRISM FEATURE** Create additional views of your infrastructure with Prism, using interactive infrastructure maps and freeform whiteboards without rearranging your primary Canvas.

## [Handbook](https://github.com/NoobCity99/CTRoadmap/wiki/Handbook)

Look up a service to find its [configuration files](https://github.com/NoobCity99/CTRoadmap/wiki/Working-with-Code-Notes) and [recovery notes](https://github.com/NoobCity99/CTRoadmap/wiki/Writing-Notes-and-HyperNotes). Document who handles each step with [Flows and Swimlanes](https://github.com/NoobCity99/CTRoadmap/wiki/Flows-and-Swimlanes), then [export a PDF](https://github.com/NoobCity99/CTRoadmap/wiki/Exporting-the-Handbook) for offline use. CTRoadmap never runs the procedures or checks you document.

## [Rack View](https://github.com/NoobCity99/CTRoadmap/wiki/Rack-View)

Find that server by rack unit, identify its [drive bays](https://github.com/NoobCity99/CTRoadmap/wiki/Drive-Bays-and-Server-Slots), and [trace a cable](https://github.com/NoobCity99/CTRoadmap/wiki/Connecting-and-Tracing-Cables) through a patch panel to the switch port. Check the layout beside the rack in [read-only Mobile View](https://github.com/NoobCity99/CTRoadmap/wiki/Using-a-Phone).

## Development

### Split-Source Model

CTRoadmap follows an intentional **split-source / open-core development model**. The publicly available source focuses on the Canvas and diagramming functionality, while the full application—including Handbook, Rack View, and Mobile View—is developed in a private repository and distributed through the public Docker image.

The public repository is not currently a source-complete representation of the distributed application, and its diagramming code may lag behind the latest release. My goal is to progressively bring the public Canvas implementation into alignment with the shipping version while retaining flexibility around the development of additional features.

**Contributors:** Because the public and private codebases differ, please open an issue or discussion before undertaking substantial development intended for upstream integration. 

### Development Method — RailCoding

CTRoadmap is built with substantial assistance from the CODEX coding agent using a structured development methodology I call **RailCoding**. All planning and design is done in a ChatGPT project, and finalized buildspec instructions are provided to CODEX, followed by extensive testing. 

Rather than delegating entire features to an agent without direction, I approach development as a series of defined, reviewable engineering tasks. My role is to establish product requirements, make design and architectural decisions, define constraints, and validate the resulting implementation.

The process generally follows:

1. **Plan & Specify** — Define feature behavior, scope, constraints, and acceptance criteria in written build specifications.
2. **Establish Guardrails** — Use project documentation, architectural references, and `AGENTS.md` instructions to guide implementation and protect existing functionality.
3. **Implement Incrementally** — Break work into focused stages, reviewing code changes and architectural implications rather than attempting large, uncontrolled revisions.
4. **Validate & Test** — Check data schemas, interfaces, and compatibility; run relevant automated tests, builds, and hands-on functional testing.
5. **Review & Refine** — Investigate failures, correct regressions, verify behavior, and document completed changes before progressing.

CODEX does 99% code writing, but **the design decisions, development direction, testing priorities, and release acceptance remain human-directed**.

This approach does not eliminate bugs or replace conventional software engineering practices, but increases the odds of catching bugs before anything is shipped.  It provides a repeatable framework for applying AI-assisted development while maintaining technical accountability as the project evolves.

## Keyboard Shortcuts

| Shortcut             | Action                               |
| -------------------- | ------------------------------------ |
| `Ctrl/Cmd + S`       | Save immediately                     |
| `Ctrl/Cmd + D`       | Duplicate selected tile              |
| `Delete / Backspace` | Delete selected tile or relationship |
| `/`                  | Focus search                         |
| `Escape`             | Clear selection                      |

## API

<details>
<summary><strong>Advanced API reference</strong></summary>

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

Supported server export formats are `markdown`, `yaml`, and `mermaid`; Handbook PDF uses its dedicated endpoints. Canvas and Flow PNG exports are generated in the browser and do not use the server export endpoint. The Snapshot endpoints read or review local evidence; they do **not** initiate host scans.

</details>


## License

CTRoadmap is licensed under the Apache License 2.0. See [LICENSE](LICENSE).

## Contributors
- NoobCity99
- OpenAi CODEX
