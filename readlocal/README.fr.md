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
  <strong>Langue</strong><br>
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
  <a href="#installer-la-version-bêta-avec-docker"><strong>INSTALLATION</strong></a>
  &nbsp;&nbsp; | &nbsp;&nbsp;
  <a href="#fonctionnalités"><strong>FONCTIONNALITÉS</strong></a>
  &nbsp;&nbsp; | &nbsp;&nbsp;
  <a href="#développement"><strong>DÉVELOPPEMENT</strong></a>
</p>

CTRoadmap est une application auto-hébergée pour créer des schémas et documenter votre **laboratoire à domicile**. Pour aller au-delà des schémas PowerPoint, décrivez les nœuds, services, ressources de stockage, scripts, configurations et URL, ainsi que leurs dépendances. L’application web s’exécute dans Docker, s’utilise dans le navigateur et enregistre votre documentation dans atlas.json.

CTRoadmap conserve les données en local, sans surveiller ni piloter votre infrastructure. La nouvelle option **Instantané du système** recueille des informations en lecture seule lorsque vous lancez l’outil sur l’hôte Linux. L’application web ne lance aucune analyse. Vous examinez et approuvez les modifications proposées avant leur enregistrement dans l’atlas.

<table>
  <tr>
    <td><img src="../assets/v11 canvas.png" width="100%" alt="Canevas"></td>
    <td><img src="../assets/v11 hbook.png" width="100%" alt="Éditeur de code"></td>
  </tr>
  <tr>
    <td><img src="../assets/v11 prism.png" width="100%" alt="Mode planification"></td>
    <td><img src="../assets/v11 rack.png" width="100%" alt="Baie"></td>
  </tr>
</table>

## Installer la version bêta avec Docker

Pour une installation standard sous Linux, **utilisez le programme d’installation ci-dessous**. Il configure l’application Docker et les composants nécessaires aux mises à jour et aux instantanés sur l’hôte.

### Installation standard sous Linux avec Docker

Prérequis

- Serveur Linux
- Docker
- Docker Compose v2
- `curl`
- Bash, `sha256sum`, utilitaires Linux standard et certificats d’autorités de certification
- Port 8088 accessible pour les connexions depuis un autre appareil

Installation recommandée

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_install.sh -o CTR_install.sh
chmod +x CTR_install.sh
./CTR_install.sh
```

Le programme télécharge et vérifie l’utilitaire de mise à jour approuvé `ctr_update.sh` sur l’hôte. Celui-ci prépare les répertoires, installe les outils d’instantané, configure Docker Compose, démarre CTRoadmap et vérifie son fonctionnement. **L’installation ne lance aucune analyse du réseau.**

Installation en une commande

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_install.sh | bash
```

Choisir un autre répertoire

```bash
CTR_INSTALL_DIR=/opt/ctroadmap-beta ./CTR_install.sh
```

Après l’installation, ouvrez cette adresse.

```text
http://YOUR-SERVER-IP:8088
```

Répertoire par défaut

```text
~/ctroadmap-beta
```

Le programme déploie l’image Docker officielle de la version bêta.

```text
ghcr.io/noobcity99/ctroadmap:beta
```

Vous n’avez pas à cloner le dépôt ni à installer Python, Node.js, npm ou WhosThere. Les utilitaires d’installation et de mise à jour s’en chargent.

### Prise en charge des architectures AMD64 et ARM64 depuis la v0.9

Depuis la **v0.9.0-beta**, CTRoadmap fonctionne sous Linux sur **AMD64 (x86-64)** et **ARM64 (ARM 64 bits)**, y compris les serveurs domestiques ARM, les ordinateurs monocartes et les NAS compatibles.

Docker choisit la bonne variante de l’image sous la même étiquette `:beta`. **Le téléchargement, l’étiquette et la procédure restent identiques.**

Sous Linux, les utilitaires installent aussi les outils d’instantané adaptés à l’architecture. Sur NAS ou Portainer, suivez les procédures d’installation et de mise à jour de la plateforme.

### Installation sur Synology, NAS ou Portainer

Vous pouvez déployer CTRoadmap dans un environnement Docker géré par un NAS ou Portainer. Les étapes de déploiement et de gestion dépendent de la plateforme.

Le téléchargement ou la mise à jour de l’image **n’installe et n’enregistre ni l’utilitaire de l’hôte Linux ni les outils d’instantané**. Dans cette bêta, le mode **Platform / NAS Managed** ne propose pas les instantanés.

Guide pour NAS et Portainer

**https://mariushosting.com/?s=ctroadmap**

### Commandes de gestion courantes

Pour une installation Linux standard

```bash
cd ~/ctroadmap-beta
docker compose logs -f
docker compose down
docker compose up -d
./ctr_update.sh
```

Si vous avez choisi un autre répertoire, utilisez-le à la première ligne.

### Désinstallation

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_uninstall.sh -o CTR_uninstall.sh
chmod +x CTR_uninstall.sh
./CTR_uninstall.sh
```

Par défaut, la désinstallation arrête CTRoadmap et conserve l’installation et les données persistantes.

Pour une installation personnalisée

```bash
CTR_INSTALL_DIR='/absolute/install/path' bash ./CTR_uninstall.sh
```

Sauvegardez vos données avant toute suppression complète. Pour confirmer, saisissez le mot suivant.

```text
DELETE
```

<details>
<summary><strong>Désinstallation avancée et récupération</strong></summary>

L’utilitaire identifie précisément l’installation avant toute suppression. Il essaie d’abord avec les droits habituels et utilise `sudo` uniquement s’il reste des fichiers protégés créés par le conteneur.

Si la configuration Compose manque ou est endommagée, il peut retrouver l’installation à partir des répertoires locaux `data` et `exports` ou du conteneur attendu et de ses montages liés. En cas de doute, la suppression s’arrête.

La suppression complète retire uniquement l’installation identifiée et la référence exacte à l’image inutilisée si elle est identifiable sans ambiguïté. Les autres étiquettes, fichiers annexes indépendants, réseaux et journaux de test restent intacts.

</details>

Répertoires par défaut des données, des exportations et du transfert des instantanés

```text
~/ctroadmap-beta/data
~/ctroadmap-beta/exports
~/ctroadmap-beta/imports
```

L’utilitaire de mise à jour installe les outils d’instantané de l’hôte dans `~/ctroadmap-beta/tools/`.

## Exécuter CTRoadmap avec Docker

Gérez une instance **déjà installée** avec Docker Compose. Pour une nouvelle installation Linux, utilisez le programme ci-dessus. Le téléchargement de l’image ou `docker compose up` ne suffit pas à enregistrer l’utilitaire de mise à jour ni à installer les outils d’instantané. Le fichier `docker-compose.yml` du dépôt sert aux versions de développement.

```bash
docker compose up -d
```

Adresse à ouvrir

```text
http://localhost:8088
```

Arrêter l’application

```bash
docker compose down
```

Afficher les journaux

```bash
docker compose logs -f
```

L’**application web** indique seulement la disponibilité des mises à jour et des instantanés. Elle ne monte pas le socket Docker et n’exécute ni commandes shell ou Docker, ni mise à jour, ni analyse sur l’hôte. Vous lancez les commandes dans votre terminal.

## Mettre à jour CTRoadmap

Sous Linux, **l’utilitaire de mise à jour de l’hôte** (`ctr_update.sh`) met à jour CTRoadmap et assure l’intégration des instantanés. Depuis la v0.2.0, il peut aussi se mettre à jour en toute sécurité pendant la procédure habituelle.

CTRoadmap vous prévient. **Vous décidez quand intervenir sur l’hôte.** L’application web n’installe jamais la mise à jour à votre place.

Sélectionnez le bouton animé de la barre supérieure ou ouvrez

**Paramètres → Updates & App Data → Updates**

Vous y trouverez la version en cours et la dernière version disponible, le mode de mise à jour, l’état de l’utilitaire, les notes de publication et le résultat de la dernière mise à jour.

Présentation de la procédure

**https://youtu.be/J1XttoXelqs**

### Installation Linux standard

Exécutez ces commandes depuis le répertoire d’installation, en adaptant le chemin si nécessaire.

```bash
cd ~/ctroadmap-beta
./ctr_update.sh
```

Lorsqu’une mise à jour est disponible, **BACKUP ATLAS + COPY UPDATE COMMAND** peut s’afficher. L’application enregistre l’atlas, lance le téléchargement d’une sauvegarde JSON horodatée et copie la commande à exécuter sur l’hôte.

Sur l’hôte, `ctr_update.sh` effectue les opérations suivantes.

- Vérification de l’installation, de la configuration Docker et Compose et de l’architecture.
- Recherche d’une version vérifiée et compatible de l’utilitaire et, si nécessaire, mise à jour de celui-ci au préalable.
- Blocage des mises à jour simultanées.
- Préparation et contrôle du montage en lecture seule de `imports/` en conservant les montages personnalisés pris en charge pour les données et les exportations.
- Installation ou réparation des outils vérifiés dans `tools/`, dont WhosThere, l’inventaire local et la normalisation.
- Téléchargement de l’image actuelle, recréation du conteneur si nécessaire et vérification de `/api/health`.
- Enregistrement de l’état de l’utilitaire et de l’intégration pour afficher la disponibilité et les résultats précédents.

La même commande répare l’intégration des instantanés même si l’image est à jour. Elle ne modifie pas l’atlas, ne nettoie pas Docker, n’installe aucun paquet système, n’utilise jamais `sudo` en silence et ne déplace pas l’installation.

Il n’y a pas de retour automatique à la version précédente du conteneur. En cas d’échec, les données de l’atlas et les exportations sont conservées. Consultez le diagnostic avant de réessayer. Vérifiez vos sauvegardes importantes avant la mise à jour.

### Migration unique de l’ancien utilitaire

**Host Updater v0.1.1** ne peut pas se mettre à jour seul. Installez une fois la **v0.2.0**, compatible avec CTRoadmap v0.9. Un des messages suivants peut remplacer l’action habituelle.

- **FINISH UPDATE SETUP** — Terminez la configuration
- **REPAIR REQUIRED** — Réparation requise
- **UPDATER REFRESH REQUIRED** — Renouvelez l’utilitaire
- **LEGACY UPDATE METHOD DETECTED** — Ancienne méthode détectée

**Inutile de réinstaller CTRoadmap.** Exécutez la commande vérifiée de configuration ou de réparation affichée. Avec `--register-only`, elle installe et enregistre seulement l’utilitaire compatible, sans télécharger d’image, redémarrer l’application, modifier Compose ni installer les outils d’instantané.

Ensuite, procédez comme suit.

1. Revenez à **Paramètres → Updates & App Data → Updates** et sélectionnez **Check Now**.
2. Exécutez la commande proposée ou `./ctr_update.sh` dans le répertoire d’installation.
3. Laissez l’utilitaire terminer la mise à jour et installer ou vérifier `imports/` et les outils d’instantané. Les prochains correctifs compatibles passeront par la commande habituelle.

Cette procédure convient aussi si vous avez sauté une version de transition ou mis à jour le conteneur seul. **L’image seule ne met pas à jour l’utilitaire et n’active pas les instantanés.** L’application doit d’abord vérifier l’intégration sur l’hôte.

### Installations gérées par NAS ou Portainer

**Ne passez pas** une pile gérée par NAS ou Portainer à l’utilitaire Linux.

Choisissez **Platform / NAS Managed** dans les paramètres de mise à jour et conservez la procédure de votre plateforme.

**https://mariushosting.com/?s=ctroadmap**

La boîte de dialogue masque alors la commande Linux. Le menu des instantanés de la v0.9 reste désactivé, car la mise à jour du conteneur seul ne prépare ni les outils ni le montage nécessaires.

### Recherche de mises à jour et rappels

**Check Now** lance une recherche ponctuelle sans activer durablement les contrôles en arrière-plan.

Si le manifeste est inaccessible, les anciennes informations peuvent rester visibles. Les commandes ne réapparaissent qu’après une vérification en ligne réussie.

**Remind Me Later** reporte la notification de 24 heures dans ce navigateur.

En cas d’échec signalé par l’utilitaire, **UPDATE FAILED** s’affiche en priorité. Consultez l’erreur avant de réessayer.

### Sauvegarder l’atlas avant la mise à jour

La boîte de dialogue permet de télécharger au préalable un fichier JSON horodaté. Il contient la structure et la documentation de l’atlas. Pour les autres fichiers persistants, suivez la procédure de sauvegarde complète ci-dessous.

## Données et sauvegardes

Les données persistantes résident hors du conteneur. Vous pouvez donc remplacer ou mettre à jour celui-ci sans remplacer l’atlas.

### Sauvegarde rapide de l’atlas

Utilisez **Download Your Atlas** / **BACKUP ATLAS** pour télécharger une copie JSON portable.

### Sauvegarde complète de CTRoadmap

Conservez **`data/` et `exports/`** pour restaurer l’atlas, les ressources importées, les paramètres et les fichiers générés. Ajoutez les instantanés importants de `imports/`, la configuration Compose et votre éventuel fichier `.env`. L’utilitaire peut généralement réinstaller le contenu de `tools/`.

Depuis le répertoire par défaut, cet exemple crée une sauvegarde horodatée **en dehors de l’installation**.

```bash
cd ~/ctroadmap-beta
backup_dir="$HOME/ctroadmap-backups/$(date +%Y%m%d-%H%M%S)"
mkdir -p "$backup_dir"
cp -a data exports docker-compose.yml "$backup_dir/"
[ ! -d imports ] || cp -a imports "$backup_dir/"
[ ! -f .env ] || cp -a .env "$backup_dir/"
```

Adaptez la commande `cd` au besoin. Protégez les sauvegardes contenant le code d’accès ou des paramètres privés. Avant toute désinstallation ou modification destructive de l’hôte, gardez les copies importantes ailleurs.

Fichiers persistants et utilitaires

- `data/atlas.json` — Atlas de référence avec tuiles, relations, familles, piles, baies, flux, paramètres du manuel et calques
- `data/history/` — Historique glissant des annulations et rétablissements
- `data/assets/icons/` — Icônes ajoutées à la bibliothèque
- `data/assets/handbook/` — Logos du manuel
- `data/auth.json` — Configuration du code local et état des sessions si la protection est active
- `data/update_state.json` — Paramètres et notifications en cache
- `data/host_updater_state.json` — Enregistrement de l’utilitaire, dernier résultat et intégration des instantanés
- `exports/` — Fichiers Markdown, YAML, Mermaid, PDF et autres exportations
- `imports/ctr-system-snapshot.json` — Dernier instantané produit sur l’hôte, à conserver si vous souhaitez le consulter
- `tools/` — Outils vérifiés de l’hôte, généralement réinstallables

Le JSON portable exclut les images chargées, les paramètres d’authentification, l’historique, l’état des mises à jour, les instantanés et les exportations.

La barre d’outils permet d’annuler et de rétablir les modifications même après le redémarrage du navigateur ou du conteneur. Vous pouvez copier ou importer `data/atlas.json` séparément.

# Fonctionnalités

## Code d’accès local

L’authentification facultative de l’interface web reste désactivée tant que vous n’avez pas défini de code.

Dans **Paramètres → Passcode**, créez ou modifiez le code, déconnectez ce navigateur ou toutes les sessions actives, ou retirez la protection.

Ce contrôle agit au niveau de l’application locale. Sécurisez aussi le réseau et l’hôte pour tout accès au-delà d’un réseau local ou VPN de confiance.

## Tour des fonctionnalités

### Éditeur du canevas

Le canevas montre comment les éléments de votre laboratoire interagissent.

- Créez, modifiez, dupliquez, supprimez, déplacez, recherchez et filtrez les tuiles.
- Représentez les nœuds, services, conteneurs, disques, points de montage, scripts, configurations, références aux secrets, flux, appareils IoT, URL, vérifications et notes.
- Désignez les nœuds principaux et placez les tuiles enfants sous leur système.
- Définissez le type des relations, les libellés, notes, extrémités, ports et sens.
- Tracez un lien entre deux tuiles pour ouvrir **Créer une relation**. Choisissez la structure, avec ou sans lien parent-enfant, puis le connecteur. Seuls les choix compatibles avec la hiérarchie et la famille sont proposés.
- Faites passer les lignes à travers les tuiles ou contournez-les.
- Verrouillez le canevas pour le parcourir sans risque de modification.
- Documentez les commandes de vérification et les résultats attendus sans les exécuter.
- Laissez l’enregistrement automatique agir ou sélectionnez **Enregistrer** pour enregistrer immédiatement.

### Tuiles de flux et couloirs

Décrivez vos procédures à côté des systèmes concernés.

- Ajoutez un flux depuis **Palette de tuiles**, sélectionnez-le et choisissez **Ouvrir l’espace de travail des flux**.
- Insérez dans les couloirs modifiables des processus, décisions, attentes, actions utilisateur, débuts, fins et notes.
- Déplacez les éléments entre les couloirs et reliez-les.
- Associez les couloirs aux tuiles ou aux familles de l’atlas.
- Modifiez la documentation, les couloirs, les éléments, les connecteurs et les références dans cet espace.
- Consultez le diagramme en lecture seule dans le manuel et exportez-le en entier au format PNG.
- Les flux verrouillés par leur état de cycle de vie s’ouvrent en lecture seule.

Les anciens flux par étapes restent modifiables. Les nouveaux utilisent les couloirs. CTRoadmap n’exécute ni les procédures ni les vérifications décrites.

### Manuel

Le manuel organise les documents techniques, les notes de configuration, les références réseau et les équipements physiques directement à partir de l’atlas, sans copie séparée.

- **Navigation.** Parcourez les nœuds principaux, familles, hiérarchies et relations. Passez des articles aux tuiles correspondantes du canevas et consultez les flux associés.
- **NotePages.** Créez plusieurs pages nommées par tuile en texte brut, Markdown, configuration ou code. Réorganisez les onglets et modifiez les documents issus d’instantanés importés.
- **Éditeur de code.** Travaillez sur les scripts et configurations dans le manuel ou en pleine page. Profitez de la coloration syntaxique pour 30 langages, des brouillons, de la comparaison de code et des contrôles de configuration. Chaque brouillon conserve la position et l’historique local.
- **HyperNotes.** Utilisez `@@` pour relier des tuiles en Markdown ou insérer les valeurs actuelles de leurs champs dans des notes et du code. Suivez les liens dans le manuel et les PDF compatibles.
- **Carnet d’adresses.** Rassemblez les adresses IP, domaines et URL de l’atlas. Ouvrez les adresses reconnues depuis les champs compatibles et retrouvez le document source.
- **Infrastructure physique.** Consultez les équipements en baie, ports, panneaux de brassage, plans de câblage, logements de disques et espaces de stockage des serveurs.
- **Exportation.** Enregistrez pages et brouillons en PDF, texte brut, Markdown ou fichier de code ou de configuration adapté. Créez un manuel PDF avec couverture, navigation, sommaire hiérarchique, signets, volumes et sections configurables, dont le carnet d’adresses, les couloirs, le câblage et les instantanés facultatifs.
- **Personnalisation.** Ajoutez votre logo et consultez le manuel en lecture seule sur mobile.

### Éditeur de baies

Représentez la disposition physique, les connexions et le stockage sans modifier la hiérarchie logique du canevas.

- **Disposition.** Placez les équipements aux unités voulues, à l’avant, à l’arrière ou des deux côtés. Associez-les aux tuiles existantes ou créez des composants propres à la baie.
- **Dimensions.** Réglez la largeur et la profondeur, vérifiez l’encombrement en faisant glisser l’appareil et adaptez le placement à la place disponible. Certains appareils peuvent se monter au-dessus des baies compatibles.
- **Câblage.** Définissez les ports et reliez les appareils compatibles pour DATA, VIDEO et POWER, y compris PoE. Suivez les câbles entre les faces, les panneaux de brassage et les fonds de panier, même sur plusieurs segments. Un débranchement provisoire conserve la documentation.
- **Traçage.** Identifiez connexions et circuits dans le tableau des connexions. Sélectionnez un appareil ou un port pour mettre les chemins associés en évidence.
- **Stockage.** Associez aux équipements des logements directs ou sur fond de panier et des emplacements de disques numérotés. Retrouvez-les dans le manuel.
- **Façades.** Utilisez des schémas ou images, créez des panneaux obturateurs en ABS et personnalisez les ventilateurs et grilles.
- **Aspect.** Adaptez couleurs, fonds, finitions, poignées, roulettes, appareils et illustrations.
- **Documents.** Consultez les baies sur ordinateur ou mobile, produisez des images et retrouvez le matériel, le câblage et le stockage dans le manuel et les PDF compatibles.

### Calques

Créez, renommez, modifiez et supprimez des vues enregistrées du même atlas. Filtrez par type de tuile, cycle de vie, famille et visibilité des relations. Changez la disposition si possible sans dupliquer ni supprimer les éléments.

### Mode planification

Créez des tuiles et relations prévues à part. Leur apparence les distingue des systèmes en service. Activez-les une fois les travaux terminés.

### Familles

Regroupez les tuiles dans des zones nommées et colorées du canevas. Utilisez les familles dans le manuel et les filtres de calque. Déplacez ou redimensionnez la zone sans modifier les relations.

### Piles

Regroupez les tuiles de même niveau sous un nœud, y compris les enfants de points de montage compatibles. Développez la pile, ciblez un élément ou désempilez les tuiles sans modifier les objets ni leurs relations.

### Instantané du système et INGEST

À votre demande, les outils de l’hôte combinent une analyse unique du réseau local par **WhosThere** et un **inventaire Linux local** des services, conteneurs, réseaux, ressources de stockage et montages. Ils vérifient et regroupent les résultats en lecture seule sans modifier les services ni l’atlas.

1. **Collecter.** Dans **Importer → Instantané du système**, sélectionnez **COPY COMMAND** et exécutez vous-même la commande dans un terminal de l’hôte Linux ou via SSH. L’application web ne la lance pas.
2. **Préparer.** Les outils produisent `imports/ctr-system-snapshot.json`. Docker monte le fichier en lecture seule. La boîte de dialogue attend une version valide plus récente et propose alors **REVIEW SNAPSHOT**. Vous pouvez aussi examiner le fichier existant plus tard.
3. **Vérifier.** Dans INGEST, examinez les détails, sélectionnez les éléments, ajustez les types et la hiérarchie et résolvez les rapprochements possibles avec les tuiles existantes.
4. **Importer.** Choisissez **IMPORT SELECTIONS** pour ajouter les éléments approuvés ou explicitement **Replace the current Atlas with this ingest** pour remplacer l’atlas. L’analyse seule n’ajoute rien.

Seul **`ctr-system-snapshot.json`** est pris en compte. Les copies comme `ctr-system-snapshot (1).json` sont ignorées. Aucun historique ni surveillance continue du réseau. Seul un fichier plus récent remplace le précédent. Archivez les copies renommées ailleurs. Après importation, modifiez les documents dans les NotePages du manuel.

**Disponibilité.** Sous Linux, l’utilitaire installe les outils et le montage en lecture seule. Tant que cette étape reste à vérifier, par exemple après une simple mise à jour de l’image, **Importer → Instantané du système** reste désactivé et renvoie aux instructions de mise à jour. La bêta v0.9 exclut le mode **Platform / NAS Managed**.

### Importation et exportation

**Sauvegarder et restaurer l’atlas**

- Téléchargez l’atlas au format JSON portable. Avant de le remplacer, validez le fichier importé et consultez l’aperçu.

**Instantané du système et INGEST**

- Lancez l’analyse facultative, vérifiez les résultats puis complétez ou remplacez l’atlas. Consultez [Instantané du système et INGEST](#instantané-du-système-et-ingest).

**Import assisté par un modèle de langage**

- Téléchargez le **guide d’importation pour LLM** via **Importer → Import assisté par un grand modèle de langage (LLM)**.
- Fournissez le guide et votre inventaire ou documentation au modèle externe de votre choix. Demandez un fichier `atlas.json` puis validez-le et importez-le via **Importer → Importer un atlas JSON**.
- CTRoadmap ne lance ni ne contacte de modèle. **L’importation JSON remplace l’atlas après confirmation.** Les instantanés ajoutent des éléments par défaut.

**Documents**

- Exportez en Markdown, YAML ou Mermaid, ou créez un manuel PDF mis en forme avec carnet d’adresses, couloirs, instantanés et sommaire au choix.

**Images**

- Configurez le titre et le cartouche puis exportez tout le calque actif du canevas en PNG avec sa mise en forme.
- Exportez le diagramme complet d’un flux en PNG depuis son article du manuel.

Les images, paramètres d’authentification, historiques, états de mise à jour et anciennes exportations restent séparés du JSON. Pour les conserver, faites une sauvegarde complète.

### Vue mobile

Sur téléphone ou tablette, parcourez les éléments suivants dans une interface tactile en lecture seule pour éviter toute modification accidentelle.

- Canevas
- Manuel
- Baie
- Flux et diagrammes en couloirs

### Apparence

Dans **Paramètres → Appearance / Themes**, choisissez **CLASSIC** ou **ZIMA**. Affichez un aperçu des thèmes et fonds du canevas. Attribuez aux tuiles des icônes intégrées ou ajoutées à la bibliothèque. Modifiez le rendu des connecteurs et du canevas sans toucher à l’atlas.

### Paramètres et administration

La boîte de dialogue centrale regroupe les commandes suivantes.

- **APPEARANCE / THEMES** — Apparence, thèmes et fonds du canevas
- **UPDATES & APP DATA** — État des mises à jour, disponibilité de l’utilitaire, vérifications et métadonnées
- **PREFERENCES** — Interface et interactions
- **DEBUG LOG** — Consultation et exportation du journal de diagnostic
- **PASSCODE** — Code d’accès et sessions

Vous y trouverez également les tutoriels et les ressources de la communauté. Les étapes, commandes de vérification et résultats attendus restent purement documentaires.

## Développement

### Modèle à code source partagé entre deux dépôts

CTRoadmap suit le modèle **open core**. Le dépôt public couvre surtout le canevas et les schémas. L’application complète avec manuel, baies et vue mobile est développée dans un dépôt privé et distribuée via l’image Docker publique.

Les sources publiques sont partielles et les fonctions de dessin peuvent être en décalage avec la version diffusée. Je souhaite aligner progressivement le canevas public sur celle-ci en gardant de la souplesse pour les autres fonctions.

**Contributions.** Avant tout travail important destiné au projet, ouvrez un ticket ou une discussion pour tenir compte des différences entre dépôts.

### Méthode de développement RailCoding

Je développe CTRoadmap avec l’aide de l’agent de programmation CODEX selon ma méthode **RailCoding**. Je planifie et conçois dans un projet ChatGPT, transmets les spécifications finales à CODEX puis effectue des tests approfondis.

Je définis les exigences, les choix de conception et d’architecture et les contraintes, puis je valide chaque tâche délimitée.

1. **Planifier.** Décrire le comportement, le périmètre, les contraintes et les critères d’acceptation.
2. **Encadrer.** Suivre la documentation, les références d’architecture et `AGENTS.md` pour préserver l’existant.
3. **Procéder par étapes.** Examiner le code et ses effets sur l’architecture à chaque étape.
4. **Tester.** Vérifier les schémas, interfaces et compatibilités, compiler et effectuer des tests automatisés et manuels.
5. **Affiner.** Analyser les échecs, corriger les régressions, vérifier et documenter avant de poursuivre.

CODEX écrit 99 % du code. **Les décisions de conception, l’orientation, les priorités de test et la validation des versions restent humaines.**

Cette méthode reproductible complète les pratiques classiques du génie logiciel. Elle aide à repérer des erreurs avant diffusion sans garantir leur absence et préserve la responsabilité technique avec l’IA.

## Raccourcis clavier

| Raccourci | Action |
| --- | --- |
| `Ctrl/Cmd + S` | Enregistrer immédiatement |
| `Ctrl/Cmd + D` | Dupliquer la tuile sélectionnée |
| `Delete / Backspace` | Supprimer la tuile ou la relation sélectionnée |
| `/` | Placer le curseur dans la recherche |
| `Escape` | Effacer la sélection |

## API

<details>
<summary><strong>Référence avancée de l’API</strong></summary>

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

Le serveur exporte les formats `markdown`, `yaml` et `mermaid`. Le PDF du manuel utilise des points de terminaison dédiés. Le navigateur génère les PNG du canevas et des flux sans passer par l’exportation du serveur. Les points de terminaison des instantanés lisent ou examinent les données locales sans lancer d’analyse sur l’hôte.

</details>

## Licence

CTRoadmap est distribué sous licence Apache 2.0. Consultez [LICENSE](../LICENSE).

## Contributions

- NoobCity99
- OpenAi CODEX
