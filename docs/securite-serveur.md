# Sécurité du serveur Minecraft (root)

Ce guide couvre un hébergement géré ou un panel (Pterodactyl, etc.). Sur ce
type d'hébergement, tu ne contrôles ni SSH, ni le pare-feu, ni l'utilisateur
système : c'est l'hébergeur qui les gère. Le guide liste ce que tu dois
vérifier chez lui, puis ce que tu dois faire dans ton panel.

> **Avant toute commande serveur** : ouvre une deuxième session (SSH ou
> console du panel) et garde-la ouverte. Si tu perds l'accès dans la première,
> tu peux annuler le changement depuis la seconde. Ne ferme jamais la
> première session avant d'avoir testé une nouvelle connexion.

---

## 1. Ce qui dépend de l'hébergeur (à lui demander par ticket)

Pose ces questions au support, sans rien changer toi-même :

1. **SSH** : est-il activé ? Par clé uniquement ? `PermitRootLogin no` et
   `PasswordAuthentication no` sont-ils réglés ?
2. **Pare-feu** : seuls les ports utiles sont-ils ouverts ? Sur un serveur
   Minecraft : `25565` (Java), port Bedrock si activé, et rien d'autre. Pas de
   port de panel, de base de données ni de RCON ouvert sur Internet.
3. **Protection contre le brute force** : Fail2ban ou équivalent est-il actif
   sur SSH et le panel ?
4. **Mises à jour automatiques** du système et de l'image du serveur ?
5. **Sauvegardes** : fréquence, rétention, et surtout : sont-elles stockées
   **hors du serveur** (autre machine ou stockage objet) ? Une sauvegarde sur
   le même disque ne protège pas d'une panne.
6. **Test de restauration** : demande comment restaurer une sauvegarde et
   fais-le une fois sur un serveur de test, pas le jour de l'incident.

Si l'hébergeur ne fournit pas les sauvegardes hors serveur, fais-les
toi-même depuis le panel (voir section 4).

## 2. Dans le panel : le minimum à vérifier

- **Aucun secret dans les fichiers du serveur** : pas de mot de passe RCON ni
  de jeton dans un fichier partagé, un ticket ou une capture d'écran. Les
  valeurs sensibles vont dans les variables d'environnement du panel.
- **RCON** : s'il est actif, garde un mot de passe long et aléatoire
  (`openssl rand -base64 32`), n'ouvre pas son port sur Internet et accède-y
  uniquement depuis le serveur lui-même. Le mieux : le désactiver si tu n'en
  as pas besoin.
- **Base de données** (si le serveur en utilise une) : interne au serveur,
  jamais exposée sur un port public. Si l'hébergeur fournit une base externe,
  limite l'accès à l'IP du serveur uniquement.
- **Compte du panel** : mot de passe long et unique, double authentification
  (2FA) activée dans les réglages du compte. C'est ton vrai compte « root »
  ici.
- **Utilisateur du serveur** : le processus Minecraft doit tourner sous un
  utilisateur dédié, pas root. C'est normalement le cas sur un panel ; si tu
  as un accès shell, vérifie avec `ps -eo user,comm | grep -i java` (la
  première colonne ne doit pas être `root`).
- **Mises à jour du serveur** : garde le logiciel (Paper, Fabric, etc.), le
  Java et les plugins à jour, et retire les plugins que tu n'utilises plus.

## 3. Si tu as un accès SSH (VPS ou dédié)

À n'appliquer qu'avec une deuxième session ouverte et après avoir vérifié
chaque ligne. Les commandes sont données pour Debian/Ubuntu.

### a) Créer un utilisateur dédié (jamais lancer le serveur en root)

```sh
sudo adduser --system --group --home /srv/minecraft --shell /usr/sbin/nologin minecraft
```

`--system` crée un compte sans mot de passe ni connexion interactive : le
serveur tourne avec, personne ne s'y connecte.

### b) SSH par clé uniquement

1. Vérifie que ta clé publique fonctionne **avant** de changer la configuration :
   ```sh
   ssh -i ~/.ssh/ma_cle utilisateur@serveur
   ```
2. Ouvre `/etc/ssh/sshd_config.d/99-durcissement.conf` et ajoute :
   ```
   PermitRootLogin no
   PasswordAuthentication no
   KbdInteractiveAuthentication no
   PubkeyAuthentication yes
   ```
3. Teste la configuration. `sshd -t` relit les fichiers sans couper les
   sessions ouvertes :
   ```sh
   sudo sshd -t
   ```
   S'il n'y a aucune erreur :
   ```sh
   sudo systemctl reload ssh
   ```
4. **Sans fermer ta session actuelle**, ouvre une nouvelle fenêtre et teste une
   connexion par clé. Si elle échoue, corrige depuis la session encore ouverte.

### c) Pare-feu

```sh
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow 22/tcp        # SSH : à restreindre à ton IP si tu peux
sudo ufw allow 80,443/tcp    # site web (si le site tourne sur cette machine)
sudo ufw allow 25565/tcp     # Minecraft Java
sudo ufw enable
sudo ufw status verbose
```

Active d'abord la règle SSH (`allow 22/tcp`) avant `ufw enable`, sinon tu
perds l'accès. N'ouvre ni RCON, ni base de données, ni port de panel.

### d) Fail2ban et mises à jour automatiques

```sh
sudo apt install fail2ban unattended-upgrades
sudo systemctl enable --now fail2ban
sudo dpkg-reconfigure --priority=low unattended-upgrades   # activer les mises à jour
```

### e) Sauvegardes hors serveur et test de restauration

Avec restic vers un stockage externe (S3, Backblaze, etc.) :

```sh
sudo apt install restic
export RESTIC_REPOSITORY=s3:https://...
export RESTIC_PASSWORD=...          # stocké hors de cette machine
restic init
restic backup /srv/minecraft/world /srv/minecraft/plugins
```

Mets ces trois lignes dans un cron quotidien (dépôt avec mot de passe dans un
fichier lisible par root seulement, `chmod 600`). Puis **teste la
restauration** au moins une fois par mois, dans un dossier temporaire :

```sh
restic restore latest --target /tmp/restauration-test
ls /tmp/restauration-test/srv/minecraft
```

Un sauvegarde jamais restaurée n'est pas une sauvegarde.

## 4. Sans accès SSH : sauvegardes depuis le panel

- Programme une sauvegarde complète quotidienne dans le panel (monde,
  plugins, configuration).
- Télécharge-la régulièrement sur ton PC ou un stockage cloud, ou configure
  l'envoi automatique si l'hébergeur le propose.
- Fais un test : télécharge une sauvegarde, lance-la sur un serveur local ou
  un second serveur du panel, et vérifie que le monde s'ouvre.

## 5. Signaler un incident

Si tu penses que le serveur ou le panel est compromis : change le mot de passe
du panel, révoque les sessions, préviens l'hébergeur, et restaure depuis une
sauvegarde saine. Ne redémarre pas en boucle un serveur infecté.
