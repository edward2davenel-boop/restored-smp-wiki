# Wiki Restored SMP

Le wiki du serveur Minecraft Restored SMP : rejoindre le serveur, règles,
rangs et commandes, gameplay et FAQ. Site en français, thème sombre, routage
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
bun run pages      # construit le site et met à jour docs/ pour GitHub Pages
```

```sh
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

## Publication

- **GitHub Pages (site)** : le dossier `docs/` contient le site déjà
  construit. Après un changement de contenu : `bun run pages`, puis commit et
  push. Dans **Settings → Pages**, la source est la branche `main`, dossier
  `/docs`. Le site est servi sur `https://<pseudo>.github.io/<repo>/`.
- **GitHub Wiki** : pousse le dossier `wiki/` dans le dépôt `.wiki.git` du
  dépôt (onglet Wiki activé dans **Settings → Features → Wikis**).
- **Cloudflare (optionnel)** : `deploy.json` et `wrangler.jsonc` pointent
  toujours vers la sortie du build si tu préfères déployer sur Cloudflare.
