// Tout le contenu du wiki Restored SMP lives here. Change les textes, les
// pages et les infos du serveur dans ce fichier ; la mise en page s'adapte.

export const brand = {
  name: 'Restored SMP',
  tagline: 'Le wiki du serveur Minecraft',
}

// ⚠️ À PERSONNALISER : remplace ces valeurs par les vraies infos de ton
// serveur. Elles s'affichent sur l'accueil, dans la navigation et le pied de page.
export const server = {
  edition: 'Java et Bedrock',
  version: '1.21.x',
  ip: 'restored.serveminecraft.net',
  bedrock: { ip: 'substrate-large.tun.ply.gg', port: '19132' },
  discord: '', // colle ici le lien d'invitation, ex. https://discord.gg/xxxxxxx
  mode: 'Survie multijoueur',
}

export type CommandItem = { cmd: string; desc: string }

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'callout'; tone?: 'info' | 'warn'; title?: string; text: string }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'commands'; items: CommandItem[] }

export type Page = {
  slug: string
  title: string
  nav?: string
  description: string
  blocks: Block[]
}

export const home = {
  badge: 'Wiki officiel · Restored SMP',
  title: 'Tout ce qu’il faut savoir pour jouer sur',
  highlight: 'Restored SMP',
  description:
    'Règles, commandes, rangs et astuces : le guide complet pour rejoindre le serveur, trouver ton terrain et t’installer avec les autres joueurs.',
  primary: { label: 'Rejoindre le serveur', href: '#/rejoindre' },
  secondary: { label: 'Lire les règles', href: '#/regles' },
  quickstart: [
    {
      title: 'Rejoins le Discord',
      text: 'Les annonces, les événements et le support passent par le Discord du serveur.',
      command: '/discord',
    },
    {
      title: 'Ajoute le serveur',
      text: 'Dans Minecraft, ouvre Multijoueur, clique sur Ajouter un serveur et colle l’adresse.',
      command: 'ip',
    },
    {
      title: 'Lis les règles',
      text: 'Quelques minutes de lecture évitent la plupart des problèmes.',
      command: '/rules',
    },
    {
      title: 'Installe-toi',
      text: 'Trouve un terrain loin des autres avec /rtp, puis pose ton point de retour avec /sethome.',
      command: '/rtp',
    },
  ],
}

export const pages: Page[] = [
  {
    slug: 'accueil',
    title: 'Accueil',
    nav: 'Accueil',
    description: 'Le point de départ du wiki Restored SMP.',
    blocks: [],
  },
  {
    slug: 'rejoindre',
    title: 'Rejoindre le serveur',
    nav: 'Rejoindre',
    description: 'Les prérequis, les étapes de connexion et les solutions aux problèmes courants.',
    blocks: [
      {
        type: 'callout',
        title: 'Avant de commencer',
        text: 'Garde sous les yeux l’adresse du serveur et la version indiquées sur la page d’accueil. Colle l’adresse sans espace ni caractère en trop.',
      },
      { type: 'h', text: 'Prérequis' },
      {
        type: 'list',
        items: [
          'Un compte **Minecraft Java Edition ou Bedrock Edition** : les deux éditions sont acceptées sur le serveur.',
          'Minecraft **1.21.x** (Java ou Bedrock). Une autre version peut afficher « Version incompatible ».',
          'Un pseudo Minecraft définitif : ton inventaire et tes homes sont liés à ton compte.',
          'Aucun mod interdit (la liste des mods autorisés est dans la FAQ).',
        ],
      },
      { type: 'h', text: 'Ajouter le serveur' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Lance Minecraft. Sur **Java**, clique sur **Multijoueur**. Sur **Bedrock**, va dans **Jouer** puis **Serveurs**.',
          'Clique sur **Ajouter un serveur**.',
          'Nom du serveur : `Restored SMP`. Adresse Java : `restored.serveminecraft.net`. Adresse Bedrock : `substrate-large.tun.ply.gg`, port `19132`.',
          'Clique sur **Terminé**, puis rejoins le serveur.',
        ],
      },
      { type: 'h', text: 'Première connexion' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Lis les règles affichées à l’arrivée. Tape `/rules` pour les relire à tout moment.',
          'Tu apparais au spawn. Prends le temps de visiter les lieux.',
          'Tape `/rtp` pour être téléporté loin des autres joueurs et trouver ton terrain.',
          'Tape `/sethome` pour enregistrer ta base, puis `/home` pour y revenir.',
        ],
      },
      { type: 'h', text: 'Problèmes courants' },
      {
        type: 'table',
        head: ['Problème', 'Solution'],
        rows: [
          [
            '« Serveur introuvable » ou délai dépassé',
            'Vérifie l’adresse, sans espace ni caractère en trop. Le serveur est peut-être en maintenance : regarde les annonces sur le Discord.',
          ],
          ['« Version incompatible »', 'Utilise la version indiquée sur la page d’accueil.'],
          [
            'Tu es expulsé dès la connexion',
            'Ton pseudo est peut-être banni ou le serveur redémarre. Contacte le staff sur le Discord.',
          ],
          ['Le jeu plante au chargement', 'Désactive tes mods et resource packs, puis réessaie en vanilla.'],
        ],
      },
    ],
  },
  {
    slug: 'regles',
    title: 'Règles',
    description: 'Les règles s’appliquent au chat du serveur, au Discord et à toutes les interactions entre joueurs.',
    blocks: [
      {
        type: 'callout',
        tone: 'info',
        title: 'Règles de Restored SMP (serveur et Discord)',
        text: 'En rejoignant Restored SMP, tu acceptes ces règles. Elles s’appliquent sur le serveur et sur le Discord.',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Reste respectueux** : ni harcèlement ni toxicité.',
          '**Utilise chaque salon pour son sujet.**',
          '**Ne ping pas le staff sans permission**, ouvre un ticket.',
          '**Aucune triche** : hacks, macros, autoclickers ou mods avantageux.',
          '**Deux comptes maximum.** Connexion partagée : préviens le staff.',
          '**Aucun racisme, discrimination ou propos haineux.**',
          '**Respecte les conditions de Discord et l’EULA de Minecraft.**',
          '**Pseudo, skin, constructions et messages doivent rester corrects.**',
          '**Ne mens pas au staff.**',
          '**Ne contourne pas une sanction.**',
          '**N’exploite pas les bugs**, signale-les.',
          '**Pas de grief, de vol ni d’arnaque.** Ne vends que ce que tu possèdes.',
          '**Ne partage aucune information personnelle.**',
          '**Pas d’échange contre de l’argent réel**, des comptes ou des biens externes.',
          '**Pas de pub pour d’autres serveurs** ni de liens non officiels.',
          '**N’usurpe l’identité de personne.**',
          '**Pas de spam** (annonces espacées d’au moins 5 minutes). Français ou anglais dans le chat public.',
          '**Ne provoque pas de lag** et ne perturbe pas le serveur.',
          '**Ne contourne pas le filtre du chat.**',
          '**Évite la politique et la religion en public.**',
          '**Pas de mendicité.**',
          '**Pas de trolling ni de gêne volontaire.**',
          '**Laisse 50 à 100 blocs** entre ton claim et celui d’un autre. Ne demande pas la suppression d’un claim sans projet dans la zone ou permission.',
          '**Pas de flirt en public.**',
          '**Ne manipule pas les joueurs** et ne mens pas sur la valeur d’un objet.',
        ],
      },
      { type: 'p', text: 'Le staff décide des sanctions et des exceptions. Les règles peuvent évoluer.' },
      { type: 'h', text: 'Sanctions' },
      {
        type: 'p',
        text: 'Le staff choisit la sanction selon la gravité et la répétition des faits. Un même écart peut passer directement à l’étape suivante en cas de récidive.',
      },
      {
        type: 'table',
        head: ['Étape', 'Exemple'],
        rows: [
          ['Avertissement', 'Petit écart de comportement, rappel des règles'],
          ['Mute ou kick', 'Spam, flood, insultes légères'],
          ['Bannissement temporaire', 'Grief, vol, exploitation d’un bug'],
          ['Bannissement définitif', 'Cheat, récidive, harcèlement, attaque du serveur'],
        ],
      },
      { type: 'h', text: 'Signaler un problème' },
      {
        type: 'list',
        items: [
          'Signale un grief, un vol ou un joueur au staff via le Discord, avec des captures d’écran si possible.',
          'Ne te fais pas justice toi-même : un grief commis en retour est aussi sanctionné.',
        ],
      },
    ],
  },
  {
    slug: 'commandes',
    title: 'Rangs et commandes',
    nav: 'Rangs',
    description: 'Les rangs du serveur et les commandes utiles au quotidien.',
    blocks: [
      { type: 'h', text: 'Les rangs' },
      {
        type: 'p',
        text: 'Les rangs de joueur sont attribués par le staff. Ils ne donnent aucun avantage déloyal en jeu.',
      },
      {
        type: 'table',
        head: ['Rang', 'Comment l’obtenir'],
        rows: [
          ['Joueur', 'Dès ta première connexion'],
          ['Vétéran', 'Ancienneté et participation régulière à la vie du serveur, attribué par le staff'],
          ['Soutien', 'Soutien du serveur ou participation aux événements, détails sur le Discord'],
          ['Helper', 'Recruté par le staff pour aider les joueurs'],
          ['Modérateur', 'Recruté par le staff pour faire respecter les règles'],
          ['Administrateur', 'Gère le serveur et ses mises à jour'],
        ],
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Attention à l’usurpation',
        text: 'Le personnel ne te demandera jamais ton mot de passe ni tes identifiants Minecraft. Signale toute tentative d’usurpation au staff.',
      },
      { type: 'h', text: 'Commandes utiles' },
      {
        type: 'commands',
        items: [
          { cmd: '/spawn', desc: 'Retourne au point d’apparition.' },
          { cmd: '/sethome [nom]', desc: 'Enregistre ta position actuelle comme point de retour.' },
          { cmd: '/home [nom]', desc: 'Te téléporte à ton point de retour.' },
          { cmd: '/delhome [nom]', desc: 'Supprime un point de retour.' },
          { cmd: '/rtp', desc: 'Te téléporte à un endroit aléatoire loin des autres joueurs.' },
          { cmd: '/tpa <joueur>', desc: 'Demande à te téléporter vers un joueur.' },
          { cmd: '/tpaccept', desc: 'Accepte une demande de téléportation.' },
          { cmd: '/tpdeny', desc: 'Refuse une demande de téléportation.' },
          { cmd: '/msg <joueur> <message>', desc: 'Envoie un message privé.' },
          { cmd: '/r <message>', desc: 'Répond au dernier message privé reçu.' },
          { cmd: '/rules', desc: 'Affiche les règles du serveur.' },
          { cmd: '/help', desc: 'Liste les commandes disponibles en jeu.' },
        ],
      },
      {
        type: 'callout',
        title: 'Les commandes peuvent varier',
        text: 'La liste exacte dépend de la configuration du serveur. Tape /help en jeu pour voir les commandes actives.',
      },
    ],
  },
  {
    slug: 'gameplay',
    title: 'Gameplay',
    description: 'Comment se joue Restored SMP et comment bien démarrer.',
    blocks: [
      {
        type: 'p',
        text: 'Restored SMP est un serveur de **survie multijoueur** : un seul monde, partagé par tous les joueurs, où chacun construit sa base et évolue à son rythme.',
      },
      { type: 'h', text: 'Ce qui t’attend' },
      {
        type: 'table',
        head: ['Sujet', 'Ce qu’il faut savoir'],
        rows: [
          ['Survie', 'Un monde partagé, en survie. Tout se gagne en jeu, sans commandes de création.'],
          ['Mondes', 'Le monde principal, le Nether et l’End sont communs à tous les joueurs.'],
          ['Protection', 'Sécurise ta base avec un point de retour (`/sethome`) et construis à l’écart des autres.'],
          ['Téléportation', '`/rtp` pour t’installer, `/tpa` pour rejoindre un ami avec son accord.'],
          ['Communauté', 'Événements, annonces et entraide sur le Discord du serveur.'],
          ['Saisons', 'Le serveur peut connaître des saisons. Les dates sont annoncées sur le Discord.'],
        ],
      },
      { type: 'h', text: 'Bonnes pratiques pour bien démarrer' },
      {
        type: 'list',
        items: [
          'Pose ton home dès que tu as trouvé ton terrain, avant de trop t’éloigner.',
          'Note les coordonnées de ta base : elles servent si tu te perds.',
          'Range tes objets de valeur dans des coffres avant de partir explorer.',
          'Évite de t’installer collé au spawn ou au bord de la carte.',
          'Demande de l’aide dans le salon d’entraide du Discord : personne n’est obligé de se débrouiller seul.',
        ],
      },
    ],
  },
  {
    slug: 'faq',
    title: 'FAQ',
    description: 'Les questions les plus fréquentes sur le serveur.',
    blocks: [
      { type: 'h', text: 'Comment rejoindre le serveur ?' },
      { type: 'p', text: 'Suis les étapes de la page **Rejoindre le serveur**.' },
      { type: 'h', text: 'Le serveur est-il gratuit ?' },
      { type: 'p', text: 'Oui, jouer sur Restored SMP est gratuit. Aucun achat n’est nécessaire pour profiter du serveur.' },
      { type: 'h', text: 'Java ou Bedrock ?' },
      {
        type: 'p',
        text: 'Oui, le serveur accepte **Java Edition** et **Bedrock Edition**. Java : `restored.serveminecraft.net`. Bedrock : `substrate-large.tun.ply.gg`, port `19132`. Utilise Minecraft **1.21.x**.',
      },
      { type: 'h', text: 'Quels mods sont autorisés ?' },
      {
        type: 'p',
        text: 'Les mods sont classés en trois listes. En cas de doute, ouvre un ticket sur le Discord avant de jouer.',
      },
      { type: 'h', text: 'Autorisés' },
      {
        type: 'list',
        items: [
          'Mods de performance (OptiFine, Sodium, Indium, Lithium). Ouvre un ticket si le tien n’est pas dans la liste.',
          'Packs de texture ou mods cosmétiques personnels (shaders, capes, Visuality, Effective). Ouvre un ticket si le tien n’est pas dans la liste.',
          'Just Enough Items (JEI)',
          'Mods de zoom (Zoomify, OptiFine et similaires)',
          'Fullbright (Gamma Utils)',
          'Mods de chat (Chat Heads, Compact Chat, Stendhal et similaires)',
          'Mods de son (Ambient Sounds et similaires)',
          'Ambient Environment',
          'Shulker Box Tooltips',
          'Talk Bubbles',
          'Mod Menu',
          'Essentials',
          'MouseTweaks',
          'AutoRelog',
          'Distant Horizons',
          'Affichage des FPS',
          'Customizable Crosshairs',
          'Chest Tracker',
          'Apple Skin',
          'Coordinates Displayer',
          'BetterF3',
        ],
      },
      { type: 'h', text: 'Avec restrictions' },
      {
        type: 'list',
        items: [
          '**MacroKeybinds** : une seule action à la fois (exemple : `/home`). Pas d’enchaînement d’actions (exemple : `/spawn` puis `/home`).',
          '**Minimap** : le radar des entités et les fonctions de grotte ou de sous-sol doivent être désactivés.',
          '**Xaero’s Map** : Block map settings → Cave mode : OFF. Entity Radar Settings → Display Radar : OFF.',
          '**Litematica** : Printer et EasyPlace / Air Place ne sont pas autorisés.',
          '**Autosorters (coffres ou inventaires)** : autorisés, mais peuvent déclencher l’anticheat. À utiliser à tes risques.',
        ],
      },
      { type: 'h', text: 'Interdits' },
      {
        type: 'list',
        items: [
          'StepUp',
          'Autoclickers et tout mod qui automatise les clics',
          'Tout mod qui copie la pose d’échafaudage de Bedrock',
          'FreeCam et tout mod de caméra qui détache la vue de ton joueur',
          'Cut Through',
          'Inventory Move',
          'Tout mod qui retire le brouillard sous la lave',
          'World Downloader',
          'Do A Barrel Roll (déclenche l’anticheat)',
          'Tout mod qui vise automatiquement à ta place (arcs, épées et similaires)',
          'Baritone et tout outil de minage AFK',
          'Accurate Block Placement',
        ],
      },
      { type: 'h', text: 'Puis-je inviter des amis ?' },
      {
        type: 'p',
        text: 'Oui. Chaque joueur est responsable du comportement de ses invités : ils doivent aussi respecter les règles.',
      },
      { type: 'h', text: 'J’ai été grief ou volé, que faire ?' },
      {
        type: 'p',
        text: 'Préviens le staff sur le Discord avec tes captures d’écran et les coordonnées. Ne rends pas la pareille.',
      },
      { type: 'h', text: 'Comment signaler un bug ?' },
      {
        type: 'p',
        text: 'Signale-le au staff sur le Discord, sans l’exploiter. Un bug exploité est sanctionné.',
      },
      { type: 'h', text: 'Comment changer de pseudo ?' },
      {
        type: 'p',
        text: 'Change ton pseudo directement sur le site de Minecraft. Ton inventaire et tes homes restent liés à ton compte. Prévient le staff si tu veux garder ton rang.',
      },
      { type: 'h', text: 'Comment contacter le staff ?' },
      {
        type: 'p',
        text: 'Via le Discord du serveur, ou tape `/help` en jeu pour voir les commandes disponibles.',
      },
    ],
  },
  {
    slug: 'staff',
    title: 'Staff',
    description: 'L’équipe qui gère Restored SMP et comment la contacter.',
    blocks: [
      {
        type: 'callout',
        tone: 'warn',
        title: 'Contenu provisoire',
        text: 'Remplace les noms et rôles ci-dessous par ceux de la vraie équipe dans `src/content.ts`.',
      },
      { type: 'h', text: 'L’équipe' },
      {
        type: 'table',
        head: ['Rôle', 'Pseudo', 'Contact'],
        rows: [
          ['Fondateur · Administrateur', 'À compléter', 'Discord'],
          ['Modérateur', 'À compléter', 'Discord'],
          ['Helper', 'À compléter', 'Discord'],
          ['Builder', 'À compléter', 'Discord'],
        ],
      },
      { type: 'h', text: 'Rejoindre l’équipe' },
      {
        type: 'p',
        text: 'Les recrutements sont annoncés sur le Discord. Un joueur actif, respectueux et qui connaît les règles a ses chances : **aucun achat ne donne de rôle dans le staff**.',
      },
      { type: 'h', text: 'Signaler un abus' },
      {
        type: 'p',
        text: 'Ouvre un **ticket** sur le Discord. Ne ping pas un membre du staff en privé sans permission : les tickets servent justement à garder une trace de chaque demande.',
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Le staff ne demande jamais tes identifiants',
        text: 'Personne de l’équipe ne te demandera ton mot de passe Minecraft ou Discord. Signale toute tentative d’usurpation.',
      },
    ],
  },
  {
    slug: 'vote',
    title: 'Vote',
    description: 'Soutiens Restored SMP en votant chaque jour pour le serveur.',
    blocks: [
      {
        type: 'callout',
        tone: 'warn',
        title: 'Contenu provisoire',
        text: 'Ajoute les vrais liens de vote dans `src/content.ts`. Ne mets que des sites de vote officiels.',
      },
      { type: 'h', text: 'Pourquoi voter ?' },
      {
        type: 'p',
        text: 'Voter fait connaître le serveur et rapporte des récompenses en jeu. Tu peux voter une fois par site et par jour (toutes les 24 heures).',
      },
      { type: 'h', text: 'Sites de vote' },
      {
        type: 'table',
        head: ['Site', 'Lien', 'Récompense'],
        rows: [
          ['À compléter', 'À compléter', 'À compléter'],
        ],
      },
      { type: 'h', text: 'Récompenses' },
      {
        type: 'list',
        items: [
          'Une récompense à chaque vote, attribuée automatiquement ou par le staff.',
          'Les récompenses ne donnent aucun avantage de combat : le serveur reste équitable.',
          'Un vote non crédité ? Ouvre un ticket sur le Discord avec ton pseudo et l’heure du vote.',
        ],
      },
      {
        type: 'callout',
        title: 'Attention aux faux sites',
        text: 'N’entre jamais tes identifiants Minecraft sur un site de vote. Un vote ne demande que ton pseudo.',
      },
    ],
  },
  {
    slug: 'boutique',
    title: 'Boutique',
    description: 'La boutique officielle de Restored SMP : ce qui est proposé et les règles d’achat.',
    blocks: [
      {
        type: 'callout',
        tone: 'warn',
        title: 'Contenu provisoire',
        text: 'Ajoute le lien officiel de la boutique et la liste des articles dans `src/content.ts`.',
      },
      { type: 'h', text: 'La boutique officielle' },
      {
        type: 'p',
        text: 'La boutique est **facultative** : jouer sur Restored SMP reste entièrement gratuit. Les achats servent à soutenir l’hébergement du serveur.',
      },
      { type: 'h', text: 'Ce qui est proposé' },
      {
        type: 'list',
        items: [
          'Rangs cosmétiques et tags de chat.',
          'Cosmétiques et apparence : particules, chapeaux, préfixes.',
          'Aucun avantage de combat : pas de stuff, pas d’argent en jeu, pas d’avantage déloyal.',
        ],
      },
      { type: 'h', text: 'Règles d’achat' },
      {
        type: 'list',
        items: [
          'N’achète que sur le lien officiel indiqué sur cette page ou sur le Discord.',
          'Les achats sont définitifs et liés à ton compte : vérifie bien ton pseudo Minecraft.',
          'Le staff ne te contactera jamais en privé pour te vendre quelque chose.',
          'Remboursement ou problème de livraison : ouvre un ticket sur le Discord avec ta preuve d’achat.',
        ],
      },
      {
        type: 'callout',
        title: 'Échanges entre joueurs',
        text: 'Les échanges contre de l’argent réel, des comptes ou des biens externes sont interdits sur le serveur.',
      },
    ],
  },
  {
    slug: 'discord',
    title: 'Discord',
    description: 'Rejoins la communauté Restored SMP sur Discord : annonces, support, tickets et événements.',
    blocks: [
      {
        type: 'callout',
        tone: 'warn',
        title: 'Contenu provisoire',
        text: 'Colle le lien d’invitation du Discord dans `server.discord` au début de `src/content.ts`. Le bouton du menu s’ouvrira alors directement sur le Discord.',
      },
      { type: 'h', text: 'Rejoindre le Discord' },
      {
        type: 'p',
        text: 'Le Discord est le centre de la communauté : annonces du serveur, support, signalements, événements et entraide entre joueurs. Clique sur le bouton ci-dessous pour le rejoindre.',
      },
      { type: 'h', text: 'À quoi sert chaque salon' },
      {
        type: 'table',
        head: ['Salon', 'Usage'],
        rows: [
          ['Annonces', 'Mises à jour, maintenances et événements du serveur.'],
          ['Discussion', 'Échanges généraux, en français ou en anglais.'],
          ['Entraide', 'Questions sur le serveur, commandes, connexion.'],
          ['Tickets', 'Signalements, problèmes avec un joueur ou un achat, candidatures staff.'],
        ],
      },
      { type: 'h', text: 'Règles du Discord' },
      {
        type: 'list',
        items: [
          'Les mêmes règles s’appliquent sur le serveur et sur le Discord : reste respectueux.',
          'Utilise chaque salon pour son sujet et ne ping pas le staff sans permission.',
          'Ouvre un ticket pour contacter l’équipe : ne les ajoute pas en ami sans invitation.',
          'Pas de publicité pour un autre serveur ni de liens non officiels.',
          'Le Discord suit les conditions d’utilisation de Discord.',
        ],
      },
      { type: 'p', text: 'La liste complète des règles est sur la page **Règles**.' },
    ],
  },
]

export const footer = {
  blurb: 'Le wiki du serveur Minecraft Restored SMP : règles, commandes, rangs et astuces.',
  columns: [
    {
      title: 'Wiki',
      links: [
        { label: 'Accueil', href: '#/' },
        { label: 'Rejoindre le serveur', href: '#/rejoindre' },
        { label: 'Règles', href: '#/regles' },
        { label: 'Rangs et commandes', href: '#/commandes' },
        { label: 'Gameplay', href: '#/gameplay' },
        { label: 'FAQ', href: '#/faq' },
      ],
    },
    {
      title: 'Communauté',
      links: [
        { label: 'Staff', href: '#/staff' },
        { label: 'Vote', href: '#/vote' },
        { label: 'Boutique', href: '#/boutique' },
        { label: 'Discord', href: '#/discord' },
      ],
    },
    {
      title: 'Serveur',
      links: [
        { label: `${server.edition}`, href: '#/rejoindre' },
        { label: `Version ${server.version}`, href: '#/rejoindre' },
        { label: 'Adresse du serveur', href: '#/' },
      ],
    },
  ],
  legal: `© ${new Date().getFullYear()} Restored SMP. Non affilié à Mojang Studios ni à Microsoft.`,
}
