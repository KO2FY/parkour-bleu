// Premier fichier chargé par la page du jeu (version navigateur) : le choix du rendu, puis les textes français.

// ---- Choix du rendu : ce que les réglages d'Unreal (Platforms/Wasm/Config/WasmEngine.ini) ne proposent pas
(() => {
  const regler = (nom, valeur) => {
    const reglage = document.querySelector('meta[name=' + nom + ']');
    if (reglage) reglage.content = valeur;
  };
  // La page chronomètre la carte graphique, puis choisit. Jusqu'à 4 ms : rendu complet, celui de la version Windows (une RTX 5060
  // portable met 0,6 ms). Au-delà, donc surtout les puces intégrées (20 ms pour un Intel UHD) : rendu allégé, sans l'ombre douce
  // au pied des murs. « ?tier=deferred » ou « ?tier=forward » dans l'adresse impose l'un ou l'autre.
  regler('ue-desktop-tiers', '4=Medium');
  // Sans cette ligne, les cartes les plus rapides recevraient une qualité inférieure à celle du jeu : aucune n'atteint ce temps
  regler('ue-mobile-tiers', '0.000001=Epic');
  // Netteté de l'écran jusqu'à 1440 lignes ; sur un écran 4K, le navigateur agrandit
  regler('ue-max-dpr', String(Math.min(2, 1440 / (Math.min(screen.width, screen.height) || 1080))));
  // Le jeu est essayé dans Chrome et dans Edge : la page ne propose de changer de navigateur que dans les autres
  if (/\sEdg\//.test(navigator.userAgent)) regler('ue-browser-advice', 'none');
})();

// ---- Textes français
// Ce fichier remplace celui d'Unreal, qui est vide : la page affiche normalement ses textes en anglais. Le jeu est en français,
// donc la page l'est aussi, quelle que soit la langue du navigateur.
// À gauche, le texte anglais exact écrit par Unreal (index.html, wasm-play.js, wasm-loader.js, wasm-compat.js) ; à droite, sa
// traduction. Un texte absent reste en anglais : rien ne peut casser si une mise à jour d'Unreal en change un.
(() => {
  const textes = {
    // Chargement
    'Starting...': 'Démarrage…',
    'Checking the browser': 'Vérification du navigateur',
    'Finding the graphics card': 'Recherche de la carte graphique',
    'Picking the settings': 'Choix des réglages',
    'Downloading the game': 'Téléchargement du jeu',
    'Starting the engine': 'Démarrage du moteur',
    'Loading the level': 'Préparation du parcours',
    'Downloading the game...': 'Téléchargement du jeu…',
    'Downloading...': 'Chargement…',
    'Starting the engine...': 'Démarrage du moteur…',
    'Loading the level...': 'Préparation du parcours…',
    'Ready: preparing shaders...': 'Presque prêt…',
    'Ready: click to play': 'Prêt : clique pour jouer',
    'Ready': 'Prêt',
    'Restarting...': 'Redémarrage…',
    'Switching to the forward renderer...': 'Passage au rendu allégé…',
    'Tap to start': 'Touche l\'écran pour commencer',
    'Turn your phone sideways to play': 'Tourne ton téléphone pour jouer',
    'Click or press a key for sound': 'Clique ou appuie sur une touche pour le son',
    'Back to the game': 'Retour au jeu',
    'Loading': 'Chargement',
    'Start-up steps': 'Étapes du démarrage',
    'Dismiss': 'Fermer',

    // Fin de partie
    'Thanks for playing': 'Merci d\'avoir joué',
    'The game has ended.': 'La partie est terminée.',
    'Play again': 'Rejouer',
    'Open the link': 'Ouvrir le lien',

    // Arrêts et erreurs
    'The game stopped.': 'Le jeu s\'est arrêté.',
    'The game stopped with an error.': 'Le jeu s\'est arrêté sur une erreur. Recharge la page pour rejouer.',
    'Reload': 'Recharger',
    'Download the log': 'Télécharger le journal',
    'Send a report': 'Envoyer un rapport',
    'Copy the link for Chrome': 'Copier le lien pour Chrome',
    'Copied: paste it into Chrome': 'Copié : colle-le dans Chrome',
    'Get Chrome': 'Télécharger Chrome',
    'The connection was lost.': 'La connexion a été coupée.',
    'The connection to the game server was lost while the game was downloading. Reload to continue the download.':
      'La connexion a été coupée pendant le téléchargement du jeu. Recharge la page : le téléchargement reprendra où il en était.',
    'The graphics device stopped (the GPU driver reset or the browser took the GPU back). Reload the page to play on.':
      'La carte graphique a cessé de répondre (pilote redémarré, ou carte reprise par le navigateur). Recharge la page pour rejouer.',
    'The game ran out of memory in this tab. Close other tabs or programs and reload; a computer with more memory helps.':
      'Le jeu n\'a plus assez de mémoire dans cet onglet. Ferme d\'autres onglets ou d\'autres programmes, puis recharge la page.',
    'The game files on this site do not match their list, so the game was not started. Reload the page; if this repeats, the site has an incomplete or mixed upload.':
      'Les fichiers du jeu sur ce site ne correspondent pas à leur liste : le jeu n\'a pas été lancé. Recharge la page. Si cela recommence, la mise en ligne est incomplète.',
    'Some game files on this site do not match their list, so parts of the game may be missing or wrong. Reload the page later; if this repeats, tell the site.':
      'Certains fichiers du jeu sur ce site ne correspondent pas à leur liste : il peut manquer des éléments. Recharge la page plus tard.',
    'A file of the game is missing (or incomplete) on this site: %s. Upload it again.':
      'Un fichier du jeu manque (ou est incomplet) sur ce site : %s. Il faut le remettre en ligne.',
    'Also missing or incomplete: %s': 'Manquent aussi ou sont incomplets : %s',
    '%s of %s bytes': '%s octets sur %s',
    'incomplete': 'incomplet',
    'its .wasm file': 'son fichier .wasm',
    'The game\'s module is incomplete on this site: %s. Upload it again.':
      'Le programme du jeu est incomplet sur ce site : %s. Il faut le remettre en ligne.',
    'The graphics device was lost, so the game restarted.': 'La carte graphique a cessé de répondre : le jeu a redémarré.',
    'The graphics device was lost, so the game restarted on the forward renderer.':
      'La carte graphique a cessé de répondre : le jeu a redémarré avec un rendu allégé.',
    'The graphics device ran out of memory, so the game now runs on the forward renderer.':
      'La carte graphique manquait de mémoire : le jeu tourne maintenant avec un rendu allégé.',
    'Switched to the forward renderer: this GPU couldn\'t run the deferred one.':
      'Rendu allégé : cette carte graphique ne pouvait pas afficher le rendu complet.',
    'This browser won\'t let the game store files here (private browsing), so saved games, settings and the game\'s log are kept only until this tab closes.':
      'Navigation privée : les réglages du jeu seront oubliés à la fermeture de cet onglet.',
    'This browser has no room to keep the game, so it downloads again on the next visit.':
      'Ce navigateur n\'a plus de place pour garder le jeu : il le retéléchargera à la prochaine visite.',

    // Ordinateur ou navigateur qui ne convient pas
    '%s can\'t run in this browser': '%s ne peut pas tourner dans ce navigateur',
    '%s can\'t run on this GPU': '%s ne peut pas tourner avec cette carte graphique',
    '%s can\'t run on this device': '%s ne peut pas tourner sur cet appareil',
    '%s can\'t run on this site': '%s ne peut pas démarrer depuis ce site',
    '%s can\'t run from a file on disk': '%s doit être ouvert depuis son adresse Internet',
    '%s needs the browser\'s hardware acceleration': '%s a besoin de l\'accélération matérielle du navigateur',
    '%s can\'t use the GPU in this browser': '%s n\'a pas accès à la carte graphique dans ce navigateur',
    'The browser stopped giving %s a GPU': 'Le navigateur ne donne plus de carte graphique à %s',
    'This game needs a desktop or laptop computer: phones and tablets are not supported.':
      'Ce jeu se joue sur un ordinateur, avec un clavier et une souris ou une manette. Il n\'a pas de commandes tactiles : ouvre cette adresse sur un PC.',
    'Open the game over https or from localhost: browsers turn off WebGPU and shared memory on plain http pages.':
      'Ouvre le jeu avec une adresse qui commence par https.',
    'The browser compiles shaders with FXC here (no DXC), so the first start compiles about 6x slower.':
      'Le premier démarrage sera plus long que d\'habitude dans ce navigateur.',
    'WebGPU is running on a software renderer (no GPU), so the game will be very slow.':
      'Le navigateur n\'utilise pas la carte graphique : le jeu sera très lent. Active l\'accélération matérielle dans ses réglages.',
    'WebGPU is off in this Firefox. Firefox has it on Windows from version 141; elsewhere, try it in Chrome.':
      'Ce Firefox ne permet pas de jouer. Ouvre cette adresse dans Chrome ou Edge.',
  };

  // Textes qui contiennent un nombre ou un nom : le motif anglais, puis la phrase française
  const nombre = (n) => String(n).replace('.', ',');
  const motifs = [
    [/^Downloading ([\d.]+) of ([\d.]+) MB$/, (m) => `Téléchargement : ${nombre(m[1])} sur ${nombre(m[2])} Mo`],
    [/^Downloading ([\d.]+) of ([\d.]+) MB \(from this browser\)$/, (m) => `Chargement : ${nombre(m[1])} sur ${nombre(m[2])} Mo`],
    [/^Loading the level\.\.\. (\d+) (s|%)$/, (m) => `Préparation du parcours… ${m[1]} ${m[2]}`],
    [/^Preparing shaders (\d+) \/ (\d+)$/, (m) => `Préparation de l'image : ${m[1]} sur ${m[2]}`],
    [/^Loading textures \((\d+) left\)$/, (m) => `Chargement des images (encore ${m[1]})`],
    // Détails des étapes, entre parenthèses
    [/^\(([\d.]+) of ([\d.]+) MB(, from this browser)?\)$/, (m) => `(${nombre(m[1])} sur ${nombre(m[2])} Mo${m[3] ? ', déjà dans ce navigateur' : ''})`],
    [/^\(([\d.]+) MB\)$/, (m) => `(${nombre(m[1])} Mo)`],
    [/^\((.*), WebGPU on\)$/, (m) => `(${m[1]})`],
    [/^\(none usable\)$/, () => '(aucune utilisable)'],
    [/^\(not supported\)$/, () => '(ne convient pas)'],
    [/^\(opened from disk\)$/, () => '(ouvert depuis le disque)'],
    [/^\(the defaults\)$/, () => '(par défaut)'],
    [/^\(the browser does not name it(, integrated)?\)$/, (m) => `(trouvée${m[1] ? ', intégrée au processeur' : ''})`],
    [/^\((.+), integrated\)$/, (m) => `(${m[1]}, intégrée au processeur)`],
    [/^\(([\d.]+) s\)$/, (m) => `(${nombre(m[1])} s)`],
    [/^\((\d+) textures left\)$/, (m) => `(encore ${m[1]} images)`],
    [/^\((?:.*?: )?(forward|deferred|desktop) renderer(?:, \w+)?(?:, (\d+) % resolution)?(?:, \w+ textures)?\)$/,
      (m) => `(${m[1] === 'forward' ? 'rendu allégé' : 'rendu complet'}${m[2] ? ', résolution ' + m[2] + ' %' : ''})`],
    // Conseils
    [/^(.+) plays much better in Chrome: try it there\. Firefox compiles .*$/, (m) => `${m[1]} est bien plus fluide dans Chrome ou Edge : ouvre plutôt cette adresse avec l'un d'eux.`],
    [/^(.+) plays best in Chrome: try it there\.$/, (m) => `${m[1]} a été vérifié dans Chrome et Edge : en cas de souci, essaie l'un des deux.`],
    [/^This device reports ([\d.]+) GB of memory; the game is made for (\d+) GB or more, so it may run out\.$/,
      (m) => `Cet ordinateur annonce ${nombre(m[1])} Go de mémoire, le jeu en demande ${m[2]} : il peut en manquer.`],
    [/^This device reports (\S+) logical CPUs; the game is made for (\d+) or more, so it may not keep up\.$/,
      () => 'Le processeur de cet ordinateur est un peu juste pour le jeu : il peut manquer de fluidité.'],
    [/^The game is running on the integrated GPU\. If this computer also has an NVIDIA or AMD graphics card, open Windows Settings > System > Display > Graphics, add (.+), set it to High performance, and restart the browser\.$/,
      (m) => `Le jeu utilise la petite carte graphique du processeur. Si ce PC a aussi une carte NVIDIA ou AMD : Paramètres de Windows > Système > Affichage > Graphiques, ajoute ${m[1]}, choisis « Hautes performances », puis redémarre le navigateur.`],
    [/^(This browser has no (?:WebGPU|WebAssembly|64-bit WebAssembly memory \(Memory64\)|WebAssembly SIMD)\.|This browser cannot share WebAssembly memory between threads\.)( .*)?$/,
      () => 'Ce navigateur est trop ancien ou ne permet pas ce type de jeu. Ouvre cette adresse dans Chrome ou Edge, à jour, sur un ordinateur.'],
    [/^This browser is too old for the game .*$/, () => 'Ce navigateur est trop ancien pour le jeu. Mets-le à jour, ou ouvre cette adresse dans Chrome.'],
    [/^The page is not cross-origin isolated.*$/s, () => 'Le site qui héberge le jeu n\'est pas réglé comme il faut (option « SharedArrayBuffer support » ou en-têtes d\'isolation).'],
    [/^The game runs in a frame.*$/s, () => 'Le site qui affiche le jeu n\'est pas réglé comme il faut (option « SharedArrayBuffer support »).'],
    [/^(The browser's hardware acceleration is off|WebGPU has no GPU to use here).*$/s,
      () => 'Le navigateur n\'a pas accès à la carte graphique. Dans Chrome : Paramètres > Système > « Utiliser l\'accélération graphique si disponible », puis Relancer. '
        + 'Dans Edge : Paramètres > Système et performances. Si c\'est déjà activé, mets à jour le pilote de la carte graphique.'],
    [/^The browser stopped giving this page a GPU after repeated GPU failures.*$/s,
      () => 'Après plusieurs pannes de la carte graphique, le navigateur ne la donne plus à cette page. Ferme toutes ses fenêtres, puis rouvre le jeu.'],
    [/^This GPU('s WebGPU limits| lacks| has no BC).*$/s, () => 'La carte graphique de cet ordinateur ne sait pas afficher ce jeu dans un navigateur. Essaie sur un PC plus récent.'],
    [/^The game ended with code (-?\d+)\.([\s\S]*)$/, (m) => `Le jeu s'est arrêté (code ${m[1]}).${m[2]}`],
    [/^The game could not start: ([\s\S]*)$/, (m) => `Le jeu n'a pas pu démarrer : ${m[1]}`],
    [/^The game script could not be loaded: (.*)$/, (m) => `Le programme du jeu n'a pas pu être chargé : ${m[1]}`],
  ];

  const table = new Map(Object.entries(textes));
  function traduire(texte) {
    if (typeof texte !== 'string') return undefined;
    const propre = texte.trim();
    if (!propre) return undefined;
    const exact = table.get(propre);
    if (exact !== undefined) return exact;
    for (const [motif, phrase] of motifs) {
      const m = motif.exec(propre);
      if (m) return phrase(m);
    }
    // Un message d'arrêt porte souvent une seconde partie technique sous la première
    const coupure = propre.indexOf('\n\n');
    if (coupure > 0) {
      const debut = traduire(propre.slice(0, coupure));
      if (debut !== undefined) return debut + propre.slice(coupure);
    }
    return undefined;
  }

  // La page demande ueStrings[<langue du navigateur>][<texte anglais>] : la réponse est française pour toutes les langues
  const francais = new Proxy({}, { get: (_, texte) => traduire(texte), has: () => true });
  window.ueStrings = new Proxy({}, { get: () => francais, has: () => true });

  // Certains textes sont écrits sans passer par cette table (détails des étapes, conseils, notes) : ils sont traduits à l'écran
  function corriger(noeud) {
    if (noeud.nodeType === Node.TEXT_NODE) {
      const fr = traduire(noeud.data);
      if (fr !== undefined && fr !== noeud.data) noeud.data = fr;
      return;
    }
    if (noeud.nodeType !== Node.ELEMENT_NODE) return;
    const nom = noeud.getAttribute('aria-label');
    if (nom) { const fr = traduire(nom); if (fr !== undefined && fr !== nom) noeud.setAttribute('aria-label', fr); }
    for (const enfant of noeud.childNodes) corriger(enfant);
  }
  document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.lang = 'fr';
    document.documentElement.setAttribute('translate', 'no');
    corriger(document.body);
    new MutationObserver((changements) => {
      for (const c of changements) {
        if (c.type === 'characterData') corriger(c.target);
        else for (const n of c.addedNodes) corriger(n);
      }
    }).observe(document.body, { subtree: true, childList: true, characterData: true });
  });
})();
