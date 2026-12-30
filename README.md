# Wiki Restored SMP

Le wiki du serveur Minecraft Restored SMP : rejoindre le serveur, règles,
staff, vote, boutique, Discord, rangs et commandes, gameplay et FAQ. Site en français, thème sombre, routage
par ancre (`#/regles`) pour fonctionner sur n'importe quel hébergement statique.

## À personnaliser avant publication

Dans `src/content.ts`, en haut du fichier :

- `server.ip` : l'adresse du serveur (affichée sur l'accueil, avec un bouton copier).
- `server.discord` : le lien d'invitation Discord. S'il est vide, le bouton
  d'en-tête pointe vers la page « Rejoindre le serveur ».
- `server.version` et `server.edition` : la version et l'édition du serveur.

## Lancer et construire

```sh
bun install
bun run dev        # http://localhost:5173 (Vite + le Worker en workerd)
bun run build      # dist/client (site statique) + dist/restored_smp_wiki/index.js (Worker)
bun run typecheck
bun run test
```

## Modifier le contenu

- `src/content.ts` contient tout : les infos du serveur, les textes de chaque
  page (blocs `p`, `h`, `list`, `callout`, `table`, `commands`), le pied de page.
- `src/pages/Home.tsx` et `src/pages/WikiPage.tsx` sont les deux gabarits de page.
- `src/components/Blocks.tsx` affiche les blocs de contenu.
- `src/sections/*` : barre de navigation et pied de page.
- `wiki/` : les mêmes pages au format Markdown pour le Wiki GitHub
  (`Home.md`, `_Sidebar.md`, `_Footer.md`, etc.). Après modification du wiki
  en ligne, clone `https://github.com/<pseudo>/<repo>.wiki.git` et pousse ce
  dossier dedans.

## Sécurité

- Le site est servi par le Worker Cloudflare (`src/worker/index.ts`) : redirection
  HTTPS, CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`,
  `X-Frame-Options` et `Permissions-Policy` sur toutes les réponses. Le fichier
  `public/_headers` donne les mêmes en-têtes aux hébergeurs statiques qui le
  supportent (Cloudflare, Netlify). GitHub Pages ne les applique pas.
- Aucune base de données, aucun compte, aucune administration : rien à voler.
- Pas de secret dans le dépôt ; `*.env*` et `.dev.vars*` sont ignorés.
- Police Inter hébergée sur le site (`public/fonts/`), aucune requête vers Google.
- `GET /api/status` renvoie le nombre de joueurs en ligne (source
  `api.mcsrvstat.us`, cache 60 s). L'adresse interrogée est
  `MINECRAFT_HOST` (variable non secrète de `wrangler.jsonc`).
- Guide de durcissement du serveur Minecraft : `docs/securite-serveur.md`.

## Publication

- **GitHub Pages (site)** : le workflow `.github/workflows/deploy.yml` construit
  le site et le publie à chaque push sur `main`. La source Pages est réglée sur
  **GitHub Actions**. Le site est servi sur
  `https://<pseudo>.github.io/<repo>/`.
- **GitHub Wiki** : pousse le dossier `wiki/` dans le dépôt `.wiki.git` du
  dépôt (onglet Wiki activé dans **Settings → Features → Wikis**).
- **Cloudflare (optionnel)** : `deploy.json` et `wrangler.jsonc` pointent
  toujours vers la sortie du build si tu préfères déployer sur Cloudflare.
