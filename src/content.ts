// Tout le contenu du wiki Restored SMP lives here. Change les textes, les
// pages et les infos du serveur dans ce fichier ; la mise en page s'adapte.

export const brand = {
  name: 'Restored SMP',
  tagline: 'Le wiki du serveur Minecraft',
}

// ⚠️ À PERSONNALISER : remplace ces valeurs par les vraies infos de ton
// serveur. Elles s'affichent sur l'accueil, dans la navigation et le pied de page.
export const server = {
  edition: 'Java Edition',
  version: '1.21.x',
  ip: 'À compléter',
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
    description: 'Le point de départ du wiki Restored SMP.',
    blocks: [],
  },
  {
    slug: 'rejoindre',
    title: 'Rejoindre le serveur',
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
          'Un compte **Minecraft Java Edition**. Le serveur n’est pas ouvert à Bedrock pour le moment.',
          'Minecraft **1.21.x**. Une autre version affiche « Version incompatible ».',
          'Un pseudo Minecraft définitif : ton inventaire et tes homes sont liés à ton compte.',
          'Aucun mod interdit (la liste des mods autorisés est dans la FAQ).',
        ],
      },
      { type: 'h', text: 'Ajouter le serveur' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Lance Minecraft, puis clique sur **Multijoueur**.',
          'Clique sur **Ajouter un serveur**.',
          'Nom du serveur : `Restored SMP`. Adresse du serveur : l’IP affichée sur l’accueil.',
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
        title: 'En résumé',
        text: 'Sois respectueux, joue fair-play, ne touche pas à ce qui n’est pas à toi et signale les problèmes au staff au lieu de te faire justice toi-même.',
      },
      { type: 'h', text: '1. Respect' },
      {
        type: 'list',
        items: [
          'Reste courtois avec tous les joueurs. Pas d’insultes, de harcèlement ni de discriminations.',
          'Pas de spam, de flood ni de majuscules à répétition.',
          'Pas de publicité pour un autre serveur, un site ou un produit.',
          'Ne partage pas d’informations personnelles, les tiennes comme celles des autres.',
        ],
      },
      { type: 'h', text: '2. Fair-play' },
      {
        type: 'list',
        items: [
          'Aucun cheat, hack, client modifié ou macro : X-Ray, kill aura, fly, autoclicker et compagnie.',
          'Les bugs et les failles servent à être signalés, pas à être exploités. Un bug exploité est sanctionné, même si tu l’as trouvé par hasard.',
          'Pas de machines à lag ni de fermes qui ralentissent le serveur.',
          'Seuls les mods listés dans la FAQ sont autorisés.',
        ],
      },
      { type: 'h', text: '3. Constructions' },
      {
        type: 'list',
        items: [
          'Ne casse pas, ne vole pas et ne fouille pas ce qui ne t’appartient pas.',
          'Construis à distance raisonnable des autres bases, sauf accord de ton voisin.',
          'Pas de pièges ni de constructions qui bloquent les chemins ou le spawn.',
          'Le staff peut recycler les constructions abandonnées depuis longtemps.',
        ],
      },
      { type: 'h', text: '4. Sanctions' },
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
        text: 'Le serveur tourne sur **Java Edition**. Si une passerelle Bedrock est mise en place, elle sera annoncée sur le Discord.',
      },
      { type: 'h', text: 'Puis-je utiliser des mods ?' },
      {
        type: 'p',
        text: 'Oui, tant qu’ils ne donnent aucun avantage déloyal. **Autorisés** : Sodium, OptiFine, un zoom, une minimap sans affichage des joueurs ni des entités, les shaders et les resource packs. **Interdits** : X-Ray, fly, kill aura, autoclicker et tout client de triche.',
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
