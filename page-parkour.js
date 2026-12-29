// Ce que la page du jeu fait de particulier pour Parkour Bleu (version navigateur).
// La page d'Unreal charge ce fichier grâce au réglage IntroShellScript de Platforms/Wasm/Config/WasmEngine.ini, avant de lancer
// le jeu. Il s'appuie sur les variables de cette page : cover (l'accueil), lifted (accueil parti) et failed (jeu arrêté).
(() => {
  const toile = document.getElementById('canvas');
  const accueil = document.getElementById('cover');
  const enJeu = () => lifted && !failed;
  const crochet = () => (window.Module && Module.ueWebPage) || null;

  // ---- Accueil : l'image du jeu bien visible, le titre en haut, le chargement en bas
  const style = document.createElement('style');
  style.textContent = `
    #art::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,#0b1a4a99 0%,#0b1a4a00 42%,#0b1a4a00 60%,#0b1a4acc 100%)}
    #art .title{top:9cqh;bottom:0;display:flex;flex-direction:column;align-items:center}
    #art h1{text-transform:uppercase;letter-spacing:.04em;color:#fff;text-shadow:0 .04em .12em #0b1a4acc}
    #art h1::after{content:'';display:block;width:1.3em;height:.055em;margin:.24em auto 0;background:var(--accent)}
    #loader{margin:auto auto 0;padding-bottom:7cqh}
    .bar{height:clamp(6px,1.1cqh,12px);background:#0b1a4a99;border:1px solid #ffffff59}
    #progress-text{margin-top:12px;font-size:clamp(15px,2.3cqh,22px);color:#fff;text-shadow:0 1px 4px #0b1a4a}
    #steps{display:none}
    #cover.click .bar{visibility:hidden}
    #cover.click #progress-text{font-size:clamp(19px,3.4cqh,36px);font-weight:700;animation:parkour-appel 1.6s ease-in-out infinite}
    @keyframes parkour-appel{50%{opacity:.55}}
    #plein-ecran{display:none;margin:1.8cqh auto 0;padding:.6em 1.1em;background:#0b1a4acc;border-color:#ffffff80;color:#fff;font:600 clamp(14px,2cqh,21px) system-ui,sans-serif}
    #cover.click #plein-ecran{display:block}
    #plein-ecran:hover{background:var(--accent)}
    #cover.unsupported #loader{display:none}
    @media (prefers-reduced-motion: reduce){#cover.click #progress-text{animation:none}}`;
  document.head.appendChild(style);

  // ---- Plein écran : bouton de l'accueil, puis touche F
  const pleinEcran = {
    possible: !!document.documentElement.requestFullscreen && document.fullscreenEnabled !== false,
    async ouvrir() {
      try {
        await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
        // En plein écran, Chrome et Edge peuvent laisser au jeu Échap, Ctrl et leurs combinaisons (sinon Ctrl + W ferme l'onglet)
        if (navigator.keyboard && navigator.keyboard.lock) await navigator.keyboard.lock().catch(() => {});
      } catch (e) { console.log('PAGE PLEIN_ECRAN refusé : ' + e); }
    },
    basculer() {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else this.ouvrir();
    },
  };
  if (pleinEcran.possible) {
    const bouton = document.createElement('button');
    bouton.id = 'plein-ecran';
    bouton.type = 'button';
    bouton.textContent = 'Jouer en plein écran';
    // Le clic remonte ensuite jusqu'à l'accueil, qui lance le jeu
    bouton.addEventListener('click', () => pleinEcran.ouvrir());
    document.getElementById('loader').appendChild(bouton);
  }

  // ---- Clavier : pendant le jeu, les raccourcis du navigateur ne doivent pas s'ouvrir (Ctrl pour glisser + D = marque-page…)
  const reservees = new Set(['F3', 'F10', ' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);
  window.addEventListener('keydown', (e) => {
    if (!enJeu()) return;
    const souris = !!document.pointerLockElement;
    if (reservees.has(e.key) || e.key === 'Alt' || (souris && (e.ctrlKey || e.altKey))) e.preventDefault();
    if (e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.code === 'KeyF' && pleinEcran.possible) pleinEcran.basculer();
    // P relance le jeu : la souris revient avec lui, sans clic
    if (e.code === 'KeyP' && !souris && crochet()) crochet().lock();
  }, { capture: true });
  // Ctrl + W ne peut pas être retenu hors du plein écran : le navigateur demande au moins confirmation pendant le jeu
  window.addEventListener('beforeunload', (e) => {
    if (enJeu() && document.pointerLockElement) { e.preventDefault(); e.returnValue = ''; }
  });

  // ---- Souris : juste après Échap, le navigateur refuse de la rendre au jeu pendant une seconde ; on la redemande
  let essais = 0;
  const redemander = () => {
    const page = crochet();
    if (document.pointerLockElement || !page || !page.wanted || !enJeu() || essais <= 0) { essais = 0; return; }
    essais--;
    page.lock();
    setTimeout(redemander, 400);
  };
  toile.addEventListener('mousedown', () => {
    const enCours = essais > 0;
    essais = 6;
    if (!enCours) setTimeout(redemander, 400);
  });

  // ---- Début : le jeu garde son écran d'ouverture jusqu'au clic du joueur (ModeJeuParkour.cpp lit window.parkourPage)
  const etat = window.parkourPage = { ouverte: false, prevenir: null };
  const guetteur = new MutationObserver(() => {
    if (etat.ouverte || !(accueil.hidden || accueil.classList.contains('lifting'))) return;
    etat.ouverte = true;
    guetteur.disconnect();
    if (etat.prevenir) etat.prevenir();
  });
  guetteur.observe(accueil, { attributes: true, attributeFilter: ['class', 'hidden'] });
})();
