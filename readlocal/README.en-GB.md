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
  <strong>Language</strong><br>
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
  <a href="#install-the-beta-with-docker"><strong>INSTALL</strong></a>
  &nbsp;&nbsp; | &nbsp;&nbsp;
  <a href="#features"><strong>FEATURES</strong></a>
  &nbsp;&nbsp; | &nbsp;&nbsp;
  <a href="#development"><strong>DEVELOPMENT</strong></a>
</p>

Right then, what’s that little box under the stairs actually doing? And why does half the house go offline whenever you unplug the ruddy thing?

If your answer’s “Hang on, mate, I’ve got a PowerPoint somewhere,” pop the kettle on. We’re going to sort this out.

CTRoadmap’s a cracking little self-hosted tool for documenting your **home lab**. Map your nodes, services, storage, scripts, configurations and URLs so you can see how the whole lot hangs together. Even that Raspberry Pi you set up “temporarily” in 2019.

Runs in Docker, opens in your browser and saves everything in `atlas.json`. Bob’s your uncle.

Your documentation stays local. CTRoadmap doesn’t monitor your kit or take the controls. Fancy a hand with the inventory? The new, optional **System Snapshot** tool gathers information in read-only mode when you run it on your Linux host. The web app never starts a scan or adds anything off its own bat. You get to look the lot over and approve changes before they go into your Atlas.

<table>
  <tr>
    <td><img src="../assets/canvasnew.png" width="100%" alt="Canvas"></td>
    <td><img src="../assets/codenew.png" width="100%" alt="Code editor"></td>
  </tr>
  <tr>
    <td><img src="../assets/PlanMode.png" width="100%" alt="Planning Mode"></td>
    <td><img src="../assets/racknew.png" width="100%" alt="Rack"></td>
  </tr>
</table>

## Install the beta with Docker

For a standard Linux installation, **use the CTRoadmap installer below**. It sorts out the Docker app and the bits on the host that handle updates and System Snapshot. Saves a fair bit of faff later on.

### Bits and bobs you’ll need

- A Linux server
- Docker
- Docker Compose v2
- `curl`
- Bash, `sha256sum`, the usual Linux utilities and CA certificates
- Access to port 8088 if you’re opening CTRoadmap from another machine

### The sensible way to go about it

Open a terminal on your Linux server. For the recommended installation, run these three commands. If you’d prefer a one-liner or a different installation directory, have a look at the alternatives below before you start.

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_install.sh -o CTR_install.sh
chmod +x CTR_install.sh
./CTR_install.sh
```

The installer downloads and verifies `ctr_update.sh`, the trusted Host Updater. The updater sets up the directories, installs the Snapshot tools, configures Docker Compose, starts CTRoadmap and checks the app’s in good nick.

**Installation does not scan your network.**

**Prefer a one-liner?** This runs the installer straight away.

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_install.sh | bash
```

**Got just the spot for it?** If you’ve downloaded the script, you can choose where it goes. Use this in place of the last command in the three-line version.

```bash
CTR_INSTALL_DIR=/opt/ctroadmap-beta ./CTR_install.sh
```

**Right, let’s have a look.** Open this address in your browser, swapping in your server’s IP address.

```text
http://YOUR-SERVER-IP:8088
```

**Where’s it put everything?** Unless you’ve told it otherwise, you’ll find the installation here.

```text
~/ctroadmap-beta
```

This is the official Docker image the installer uses for the beta.

```text
ghcr.io/noobcity99/ctroadmap:beta
```

That’s your lot for a standard Linux install. No need to clone the repository or spend the afternoon installing Python, Node.js, npm or WhosThere yourself. The installer and Host Updater take care of the required bits.

### Will it run on that little ARM box?

Quite possibly. Since **v0.9.0-beta**, CTRoadmap has supported Linux on both **AMD64 (x86-64)** and **ARM64 (64-bit ARM)**. That covers ARM home servers, single-board computers and compatible NAS devices.

The official Docker image uses the same `:beta` tag for both. Docker picks the right version for your machine, so **there’s no separate download, tag or installation routine**.

On a standard Linux install, the installer and Host Updater also pick the right Snapshot tools for your processor. If you’re using a NAS or Portainer, stick with your platform’s usual installation and update procedure.

### Running Synology, another NAS or Portainer?

You’re in the right place. You can run CTRoadmap in a Docker environment managed by your NAS or Portainer. Each has its own way of doing things, so the platform guide below is your best bet.

One important wrinkle. Pulling or updating the Docker image this way **doesn’t install or register the Linux Host Updater or the Snapshot tools**. System Snapshot is unavailable in this beta when you use **Platform / NAS Managed**.

**Installation guide for NAS and Portainer**

**https://mariushosting.com/?s=ctroadmap**

### Handy commands to keep up your sleeve

Start with the first line to get into the default installation directory. If you installed elsewhere, use that directory instead. Then pick the command you need. There’s no call to run the whole lot in sequence.

```bash
cd ~/ctroadmap-beta
docker compose logs -f
docker compose down
docker compose up -d
./ctr_update.sh
```

In order, the four commands after `cd` let you follow the logs, stop CTRoadmap, start it in the background or run the Host Updater.

### Had enough already? How to uninstall

Fair enough. By default, the uninstaller stops CTRoadmap and **keeps your installation and persistent data**.

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_uninstall.sh -o CTR_uninstall.sh
chmod +x CTR_uninstall.sh
./CTR_uninstall.sh
```

**Installed it somewhere else?** Once you’ve downloaded the script, use this in place of the last line above. Substitute the absolute path to your installation.

```bash
CTR_INSTALL_DIR='/absolute/install/path' bash ./CTR_uninstall.sh
```

**Back up anything you want to keep before choosing full deletion.** To confirm full deletion, type the following word exactly as shown.

```text
DELETE
```

<details>
<summary><strong>What gets deleted, what stays put and how recovery works</strong></summary>

The uninstaller identifies the exact CTRoadmap installation before deleting anything. It tries ordinary deletion first and uses `sudo` only if protected files created by the container remain.

If the Compose configuration is missing or damaged, the uninstaller can still identify the installation from the local `data` and `exports` directories or the expected CTRoadmap container and its bind mounts. If it can’t make a reliable match, deletion stops.

Full deletion removes only the matched installation and the exact unused CTRoadmap image reference when it can be identified safely. Other image tags, unrelated helper files, networks and test logs stay put.

</details>

**Looking for your files?** In a default installation, these directories hold your app data, exports and incoming System Snapshots, in that order.

```text
~/ctroadmap-beta/data
~/ctroadmap-beta/exports
~/ctroadmap-beta/imports
```

The Host Updater also puts the Snapshot utilities in `~/ctroadmap-beta/tools/`.

## The day-to-day Docker bits

Already installed CTRoadmap? Splendid. Open a terminal in the installation directory and use the commands below as and when you need them.

If you’re starting from scratch on Linux, go back to [the installer](#install-the-beta-with-docker). Pulling the image or running `docker compose up` on its own won’t register the Host Updater or install the Snapshot tools. The `docker-compose.yml` in the source repository is for development builds.

**Fire it up**

```bash
docker compose up -d
```

**Have a look in the browser on the same machine**

```text
http://localhost:8088
```

**Call it a day**

```bash
docker compose down
```

**Find out what it’s been up to**

```bash
docker compose logs -f
```

The **web app** tells you when an update’s available and whether System Snapshot is ready. It never runs shell or Docker commands, launches the Host Updater or starts a Snapshot scan. It doesn’t mount the Docker socket either. Anything that needs doing on the host, you do in your own terminal.

## Keeping CTRoadmap up to date

That animated button on the top bar is trying to get your attention. Give it a click, or head to **Settings → Updates & App Data → Updates**.

You’ll see the version you’re running, the latest release, what’s changed, how your installation gets its updates, whether the updater’s ready and how the last host update went.

**You decide when to update.** The web app won’t get cracking halfway through your film.

On a standard Linux installation, the **Host Updater** (`ctr_update.sh`) updates CTRoadmap and keeps the System Snapshot integration in working order. From v0.2.0 onwards, it can securely update itself as part of the same job.

**Fancy a walkthrough?**

**https://youtu.be/J1XttoXelqs**

### The usual drill on Linux

Before you start, check your [backups](#data-and-backups). **There’s no automatic rollback if the application container update fails.**

When an update’s available, look out for **BACKUP ATLAS + COPY UPDATE COMMAND**. It saves your current Atlas, starts downloading a time-stamped JSON copy and puts the command on your clipboard. You still need to run it on the host.

For a standard Linux installation, these are the commands. If you chose a different directory, change the first line to match.

```bash
cd ~/ctroadmap-beta
./ctr_update.sh
```

**What’s going on under the bonnet?**

While you’re getting on with your day, `ctr_update.sh` does the following.

- Checks your installation, Docker and Compose configuration and host architecture.
- Looks for a compatible, verified release of the updater itself and can install that first.
- Makes sure two updates can’t run at once.
- Sets up and checks the read-only `imports/` mount, keeping supported custom mounts for your data and exports.
- Installs or repairs the verified Snapshot utilities in `tools/`, including WhosThere and the tools for local inventory and normalisation.
- Pulls the current CTRoadmap image, recreates the container if needed and checks `/api/health`.
- Records how the update went and whether the host integration is ready, so you can see the results in the app.

Already on the latest image but missing the Snapshot integration? Run the same update command to repair it.

The updater leaves your Atlas alone. It doesn’t prune Docker resources, install system packages, quietly use `sudo` or move the installation. If an update fails, it preserves your persistent Atlas data and exports. Read the diagnostic information before you have another go.

### Still on the old Host Updater?

**Host Updater v0.1.1** has one small snag. It can’t update itself. You’ll need a one-off switch to **v0.2.0** for compatibility with CTRoadmap v0.9.

You might see one of these messages where you’d usually find the update button.

- **FINISH UPDATE SETUP**
- **REPAIR REQUIRED**
- **UPDATER REFRESH REQUIRED**
- **LEGACY UPDATE METHOD DETECTED**

**You don’t need to reinstall CTRoadmap.** Run the verified setup, repair or refresh command shown on the update screen. Its `--register-only` option installs and registers the compatible updater. At this point it doesn’t pull a new application image, restart the app, change Compose or install the Snapshot tools.

There’s one more job to do. The first command put the updater in place. Now let it update the application.

1. Go back to **Settings → Updates & App Data → Updates** and choose **Check Now**.
2. Run the normal Host Updater command CTRoadmap gives you, or run `./ctr_update.sh` from your installation directory.
3. Let it finish updating the app and setting up or checking the `imports/` mount and Snapshot tools. Future supported updater patches come through the usual update command.

Missed a release along the way? Updated just the Docker container last time? This procedure works in both cases. **Updating the Docker image alone doesn’t upgrade the Host Updater or enable System Snapshot.** Snapshot stays off until the app can verify the host integration.

### Let your NAS or Portainer do the honours

**Do not switch a NAS or Portainer-managed stack to the Linux Host Updater.** Choose **Platform / NAS Managed** in CTRoadmap’s update settings and carry on updating through your platform as usual.

**A hand with your particular setup**

**https://mariushosting.com/?s=ctroadmap**

With that setting, the update window won’t offer you the Linux command. The v0.9 System Snapshot menu stays disabled too. Updating the NAS container alone doesn’t put the required host tools and mount in place.

### Have a gander now or leave it till tomorrow

- **Check Now** checks once, there and then. It won’t switch on regular background checks.
- **Remind Me Later** gives you 24 hours’ peace in that browser.
- **UPDATE FAILED** takes priority if the Host Updater reports a problem. Check the error before trying again.

If CTRoadmap can’t reach the update manifest, you might still see details of an earlier release. It withholds the update commands until a fresh check succeeds. Nobody wants to run last Thursday’s instructions by mistake.

### A quick backup before you press on

You can download a time-stamped Atlas JSON file from the update window before you run the command. That covers the structure of your Atlas and the documentation in it. If you want the uploaded images, settings and everything else as well, read on.

## Data and backups

You can swap out the container and keep your Atlas. CTRoadmap stores your persistent data outside the container, which is jolly handy come update day.

### Just the Atlas, cheers

Use **Download Your Atlas** or choose **BACKUP ATLAS** on the update screen. You’ll get a portable JSON copy of your current Atlas.

That file doesn’t include uploaded images, authentication settings, history, update state, Snapshot files or previous exports.

### The whole lot, please

To get your Atlas, uploaded files, settings and generated files back, you’ll need **`data/` and `exports/`**. Keep any important Snapshot in `imports/`, your Compose configuration and your custom `.env` file if you have one. The Host Updater can usually put the utilities in `tools/` back for you.

This example creates a time-stamped backup **outside the CTRoadmap installation directory**. If you installed elsewhere, adjust the initial `cd` before running it.

```bash
cd ~/ctroadmap-beta
backup_dir="$HOME/ctroadmap-backups/$(date +%Y%m%d-%H%M%S)"
mkdir -p "$backup_dir"
cp -a data exports docker-compose.yml "$backup_dir/"
[ ! -d imports ] || cp -a imports "$backup_dir/"
[ ! -f .env ] || cp -a .env "$backup_dir/"
```

**Protect backups that contain local passcode settings or other private configuration.** Keep important backups outside the installation directory before you uninstall CTRoadmap or make destructive changes on the host.

### Where did I put that again?

- `data/atlas.json` — the master copy of your Atlas, including tiles, relationships, Families, Stacks, Racks, Flows, Handbook settings and saved Layers.
- `data/history/` — the rolling history behind Undo and Redo.
- `data/assets/icons/` — the icons you’ve uploaded through the Icon Library.
- `data/assets/handbook/` — the logos you’ve added to your Handbook.
- `data/auth.json` — your Local Access Passcode configuration and session state when protection is on.
- `data/update_state.json` — update settings and the last update information kept in the cache.
- `data/host_updater_state.json` — Host Updater registration, the last result and the state of the Snapshot integration.
- `exports/` — your Markdown, YAML, Mermaid, PDF and other exported files.
- `imports/ctr-system-snapshot.json` — the latest System Snapshot, if you’ve run the host command. Keep it if you fancy another look later.
- `tools/` — the verified Snapshot utilities the Host Updater installs on your machine.

Accidentally moved half the lab while trying to shift one tile? The toolbar’s **Undo** and **Redo** history survives browser and container restarts. You can still copy or import `data/atlas.json` on its own.

# Features

Remember that little box under the stairs? Let’s give it a name, work out what relies on it and leave a few decent notes for the poor soul who has to fix it. In all likelihood, that’ll be you in six months’ time.

## Local Access Passcode — who’s allowed a look?

If you’d like a bit of privacy, head to **Settings → Passcode**. Passcode protection is optional and stays off until you set a code.

From there you can do any of the following.

- Set a passcode or change the one you’ve got.
- Sign out of the current browser.
- Sign out of all active sessions. Handy if you left the Atlas open on the family tablet.
- Remove passcode protection.

The passcode controls access to the web app on a local installation. If you make CTRoadmap accessible beyond a trusted LAN or VPN, make sure you secure the network and host as well.

## A whistle-stop tour of the place

### Canvas — what’s connected to what?

Start with a tile for that Raspberry Pi. Make it a primary node, tuck its services underneath and draw in the connections. If it turns out the entire household relies on it for DNS, you’ve just answered the question at the top of the page.

- Create, edit, duplicate, delete and drag tiles about. Search and filter them when the collection gets a bit lively.
- Add nodes, services, containers, drives, mounts, scripts, configs, secret references, Flows, IoT devices, URLs, checks and notes.
- Mark the main machines as primary nodes and arrange their child tiles beneath them.
- Drag a connection between two tiles to open **Create Relationship**. Choose whether one is the parent of the other or there’s no parent link, then pick the connector type. You’ll only see choices that fit the hierarchy and Family rules.
- Give each relationship a type and edit its label, notes, endpoints, ports and direction. Run lines through tiles or send them round the outside.
- Lock the Canvas when you’re just having a nosey. Particularly useful if your trackpad has a mind of its own.
- Record a check command and the result you’d expect. CTRoadmap won’t run it.
- Let autosave handle everyday edits, or use **Save** when you want the change written straight away.

### Flows and Swimlanes — who does what, and when?

“Restart it” is a perfectly good instruction until there are four things called “it” and they need restarting in a particular order. A Flow lets you spell out the job alongside the systems involved.

1. Add a Flow from the **Tile Palette**, select it and choose **Open Flow Workspace**.
2. Set up your lanes. Link each one to a tile or Family in the Atlas so it’s clear which bit of kit you’re talking about.
3. Add **Start**, **Process**, **Decision**, **Wait**, **User Action**, **End** and **Note** elements as needed. Drag them between lanes and join them up.
4. Edit the instructions, lanes, elements, connectors and Atlas references in the same workspace.
5. Open the Handbook to see the read-only Swimlane diagram. You can export the whole thing as a PNG.

Got an older Flow made up of steps? You can still edit it. New Flows use the Swimlane workspace, and any Flow locked by its lifecycle opens read-only.

You’re writing down the procedure. CTRoadmap doesn’t carry it out or run the checks for you.

### Handbook — something a bit more useful than a sticky note

A sticky note saying “ASK DAVE” is all very well until Dave’s on holiday. The **Handbook** gives you somewhere to put the answer, right alongside the kit it belongs to.

It draws straight from your Atlas, so there’s only one set of infrastructure details to keep up to date.

- **Find your way round.** Browse by primary node, Family, hierarchy or relationship. Hop between a Handbook entry and its Canvas tile, with the relevant Flows and Swimlane diagrams close to hand.
- **Give each job its own page.** With **NotePages**, a tile can have several named pages. Try one for the setup, one for the config and one for “What fixed it last time”. Choose Plain Text, Markdown or Config / Code, rearrange the tabs and edit any documentation brought in by System Snapshot.
- **Get stuck into the code.** Work on scripts and configuration files in the Handbook or open the full-page **Code Editor**. It offers syntax highlighting for 30 languages, drafts, code comparison and configuration checks. Switch drafts and you’ll keep your editing position and local history.
- **Save yourself a bit of typing.** Use `@@` in **HyperNotes** to link to another Atlas tile in Markdown or insert a tile’s current field value into notes and code. Linked tile references work in the Handbook and compatible PDF exports.
- **Look up an address.** The **Address Book** gathers IP addresses, domains and URLs from your documentation. Open recognised addresses from supported fields or follow the link back to the page where you wrote them down.
- **Follow the wire.** Look up Rack equipment, physical ports, patch-panel connections, cable schedules, Drive Bays and server storage alongside the logical setup.
- **Take a copy with you.** Export individual NotePages and code drafts as PDF, plain text, Markdown or the appropriate code or configuration file. For the full Handbook PDF, choose volumes and sections, add a cover, navigation, a hierarchical Table of Contents and bookmarks, and include the Address Book, Swimlanes, Physical Wiring or Snapshot documentation as needed.
- **Put your stamp on it.** Add your own Handbook logo and browse the finished article in the read-only **Mobile View**.

### Rack View Builder — round the back with a torch

The Canvas tells you which services depend on the switch. **Rack View Builder** helps you work out which of the twelve identical blue cables is the one you’re after.

- **Choose a spot.** Create a Rack and put the kit in the right rack units. Choose **Front**, **Rear** or **Both**. Link equipment to existing Atlas tiles or add components that live only in the Rack. Your Canvas hierarchy stays as it was.
- **See if it’ll fit.** Set the supported widths and depths, preview the fit as you drag and let placement adapt to the space available. Suitable kit can sit on top of supported Racks as well.
- **Wire it up.** Define ports, connect compatible devices and document DATA, VIDEO and POWER connections, including PoE. Trace a route through patch panels and backplanes, from one face of the Rack to the other and along several lengths of cable. Disconnect an end temporarily and the cable notes stay put.
- **Find the other end.** Use the **Connect Table** to look up documented connections and identify the circuits involved. Select a port or a piece of equipment to highlight the connections and cable paths that go with it.
- **Keep tabs on the drives.** Model Direct and Backplane Drive Bays and numbered server Drive slots. The storage layout stays linked to the equipment, ready to document in the Handbook.
- **Sort out the front panels.** Use a schematic or an image for a faceplate, make ABS blanking panels and customise the fans, grilles and other details.
- **Make it look like yours.** Choose colours, backgrounds, material finishes, handles, castors, equipment styling and artwork. You can be quite particular about the castors. We shan’t judge.
- **Take it to the cupboard.** Check the layout on your desktop or mobile, generate Rack images and look up the equipment, wiring and storage in the Handbook and supported PDF exports.

### Layers — clear the decks

Looking for the storage layout and finding every smart plug in the house? Save a Layer for the job.

Create, rename, edit or delete Layers and filter by tile type, lifecycle, Family and relationship visibility. Switch layouts where supported. Each Layer gives you another view of the same Atlas, so you can tuck the smart plugs out of sight without deleting or duplicating a thing.

### Planning Mode — the kit you’ve got your eye on

You’ve measured the gap, checked the price and closed the tab very quickly. You can still plan where the new server would go.

Create planned tiles and relationships separately from your live infrastructure. **Planning Mode** makes it clear what’s running and what’s still on the wish list. Once the kit’s in and working, promote the planned items to live.

### Families — keep the gang together

Give related tiles a Family name and a colour. Your media server, storage and streaming services can share a patch of the Canvas, and you can use that same Family in the Handbook and Layer filters.

Move the Family or resize its boundary as you please. The relationships between its members stay intact.

### Stacks — a tidy-up without the bin bags

One node, thirty containers and barely an inch of Canvas left? Collapse sibling tiles into a compact Stack. Supported mount and child combinations can stack too.

Expand a Stack, focus on one item or unstack the lot. The underlying Atlas objects and their relationships stay exactly where you left them.

### System Snapshot & INGEST

**Fancy taking stock without spending Sunday typing it all in?**

Run **System Snapshot** on your Linux host when you’re ready. It combines one **WhosThere** scan of your LAN with CTRoadmap’s **local Linux inventory** of services, containers, networks, storage and mounts. The host tools check the findings and bundle them into a single Snapshot.

Collection is read-only. It leaves your host services and Atlas untouched. Here’s how to get from “What on earth is that?” to a useful entry in the Handbook.

1. **Take stock.** Go to **Import → System Snapshot** and select **COPY COMMAND**. Run the command yourself in a terminal on the Linux host or over SSH. The web app won’t start it.
2. **Wait for the results.** The host tools write `imports/ctr-system-snapshot.json`. CTRoadmap reads it through a read-only Docker mount. When the Snapshot window spots a newer valid file, it offers **REVIEW SNAPSHOT**. You can also come back to the existing Snapshot later.
3. **Give it the once-over.** In **INGEST**, inspect the details, choose what to bring in, adjust the proposed types and hierarchy and sort out any matches with tiles you’ve already got. That mystery box might well be the Pi you’ve just drawn.
4. **Decide what goes in.** Choose **IMPORT SELECTIONS** to add the approved items to your current Atlas. Only choose **Replace the current Atlas with this ingest** if you intend to replace it. Running the scan alone adds nothing.

**A word about filenames.** CTRoadmap looks for exactly **`ctr-system-snapshot.json`**. It won’t pick up `ctr-system-snapshot (1).json` just because your browser’s helpfully put a number on the end.

Only a newer Snapshot replaces the previous file. There’s no scan history or continuous network monitoring. If you want an archive, keep renamed copies elsewhere. Once you’ve imported the results, you can read and edit the generated documentation in the Handbook’s NotePages.

**Greyed out?** On a standard Linux installation, the Host Updater sets up the Snapshot tools and read-only imports mount. Until the app can verify that setup, **Import → System Snapshot** stays disabled and points you towards the update instructions. This can happen after updating just the Docker image. The v0.9 beta doesn’t offer Snapshot under **Platform / NAS Managed**.

### Import and export — getting things in and out

**Bringing an Atlas home**

Download your current Atlas as a portable JSON file. To put an Atlas back, import the JSON, let CTRoadmap validate it and check the preview before you confirm.

**Importing Atlas JSON replaces your current Atlas when you confirm.** If you’re looking to add a few discoveries to what’s already there, use [System Snapshot & INGEST](#system-snapshot--ingest). Run the optional scan on the host and review the results. By default, you add the items you’ve picked. You can also choose to replace the Atlas if that’s the plan.

**Giving a language model the paperwork**

1. Choose **Import → LLM Assisted Import** to download the **LLM Ingest Guide**.
2. Give the guide and your existing inventory or documentation to an external LLM of your choice. Ask it to prepare an import-ready `atlas.json`.
3. Come back to **Import → Import Atlas JSON**. Validate the result and give the preview a proper look before confirming replacement.

CTRoadmap doesn’t run a language model or contact one on your behalf. You decide what you share with the external service.

**Sending someone the write-up**

Export Markdown, YAML or Mermaid, or generate the complete Handbook as a formatted PDF. You can include the Address Book, Swimlanes, Snapshot documentation and a Table of Contents. Rather handy when someone asks for “a quick overview” of the lab.

**Just the picture, thanks**

- Export the whole active Canvas layer as a styled PNG. Choose the title and title-card options before downloading.
- Open a Flow’s Handbook article to export the complete Flow / Swimlane diagram as a PNG.

If you’re moving the entire installation, take [a full backup](#data-and-backups). The Atlas JSON leaves uploaded images, authentication settings, persistent history, update state and earlier exports behind.

### Mobile View — for when you’re wedged behind the rack

It’s a long way back to the desk when you’ve just spotted a cable labelled “SPARE” that’s plugged in at both ends.

Open **Mobile View** on your phone or tablet to check the Canvas, Handbook, Rack View and Flow / Swimlane diagrams. It’s touch-friendly and read-only, so you can follow the cable on screen without accidentally rearranging the lab with your thumb.

### Appearance — give the place a lick of paint

Head to **Settings → Appearance / Themes** and take your pick of **CLASSIC** or **ZIMA**.

- Preview Canvas themes and backgrounds before you settle on one.
- Pick built-in icons from the **Icon Library** or upload your own and assign them to tiles.
- Tweak the look of the Canvas and its connectors without changing the Atlas underneath.

### Settings and administration — where’s that switch again?

Open **Settings** and you’ll find five sections.

- **APPEARANCE / THEMES** — change the app’s look, Canvas themes, backgrounds and other visual details.
- **UPDATES & APP DATA** — check for updates, see whether the Host Updater is ready and look up the app’s status and metadata.
- **PREFERENCES** — set up the interface and controls the way you like them.
- **DEBUG LOG** — have a rummage through the diagnostic information or export it for troubleshooting.
- **PASSCODE** — set the Local Access Passcode and manage signed-in sessions.

There are also handy links to CTRoadmap tutorials and the community.

One thing you won’t find is a switch to run the procedures in your notes. Flow steps, check commands and expected results are there for reference. CTRoadmap never executes them.

## Development

### Hang on, where’s the rest of the code?

If you’ve cloned this repository and spent ten minutes looking for the Handbook, you can call off the search.

CTRoadmap uses a **split-source / open-core** model. This public repository focuses on the Canvas and diagramming tools. I develop the full application, including the Handbook, Rack View and Mobile View, in a private repository and distribute it through the public Docker image.

The public repository contains only part of what ships, and its diagramming code can lag behind the latest release. My aim is to bring the public Canvas into line with the version you’re running, a bit at a time, while keeping some flexibility over how I develop the extra features.

**Fancy lending a hand?** Please open an issue or start a discussion before tackling a substantial change you’d like merged. The two codebases differ, and I’d hate for you to spend a bank holiday solving a problem I’ve already fixed at my end.

### RailCoding — how I go about building the thing

I do the planning and design in a ChatGPT project, turn the decisions into written build specifications and hand those to the CODEX coding agent. Then comes a fair bit of testing. I call the whole routine **RailCoding**.

“Sort out the Rack View” would leave rather a lot to the imagination. I’d sooner start with a question like “If I unplug one end of a cable, what happens to the notes I made about it?” That gives me something specific to build and check.

Here’s the usual drill.

1. **Write down the job.** I spell out what the feature should do, what’s in scope, which constraints apply and how I’ll know it’s fit to ship.
2. **Mind the existing plumbing.** The project docs, architecture notes and `AGENTS.md` tell CODEX how things fit together and what needs to keep working.
3. **Take it a bit at a time.** I split the work into small changes and review the code and its effect on the wider design as we go.
4. **Give it a proper workout.** I check data schemas, interfaces and compatibility, build the application, run the relevant automated tests and try the feature by hand.
5. **Sort out the snags.** I investigate failures, fix regressions, check the behaviour again and write up what changed before moving on.

CODEX writes 99% of the code. **People make the design decisions, set the direction and testing priorities, and decide when a release is ready.**

Do bugs still sneak through? Of course they do. A repeatable process gives me a better chance of catching them before release. The usual software engineering practices still apply, and the responsibility for what ships stays with me.

## Keyboard shortcuts — save yourself a few clicks

That little shiver of satisfaction when you press `Ctrl/Cmd + S` even though autosave’s on? Perfectly normal.

| Shortcut             | Action                               |
| -------------------- | ------------------------------------ |
| `Ctrl/Cmd + S`       | Save immediately                     |
| `Ctrl/Cmd + D`       | Duplicate selected tile              |
| `Delete / Backspace` | Delete selected tile or relationship |
| `/`                  | Focus search                         |
| `Escape`             | Clear selection                      |

## API

**After a particular endpoint?** Open the reference below for the HTTP methods and paths.

<details>
<summary><strong>API reference — all the gory details</strong></summary>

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

The server exports `markdown`, `yaml` and `mermaid`. Handbook PDFs have their own endpoints.

Looking for the Canvas or Flow PNG endpoint? You can stop scrolling. Your browser draws those images locally, so they never go through the server’s export endpoint.

The Snapshot endpoints read or review local data. **They don’t start a scan on the host.**

</details>

## Licence — the small print

CTRoadmap is licensed under the Apache License 2.0. You’ll find the full terms in [LICENSE](../LICENSE).

## Contributors — cheers to the pair of them

- NoobCity99
- OpenAi CODEX

Right, that’s the tour. Go and label that Raspberry Pi while you still remember what it does.
