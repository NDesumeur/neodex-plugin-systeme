// Mon PC : l'état du PC en un coup d'œil (ce qui le ralentit et quoi faire), ses mesures en direct, les programmes ouverts,
// ceux du démarrage, la connexion, les coupures et les Wi-Fi enregistrés. Réunit Système, Réseau, Processus et Démarrage.
// Tout se mesure seulement quand la page est affichée (sauf la surveillance des coupures, si tu l'as cochée : main.js).
const CSS = `
.smLay{--ok:#4fe08a;--mid:#ffd84a;--bad:#ff5a72} .pcTop{display:flex;align-items:center;gap:10px 18px;flex-wrap:wrap} .pcTop .smT{margin-right:auto} .pcTop .f{width:300px;font-size:17px;padding:11px 14px;margin:0} .pcTop select.f{width:auto;max-width:300px} .pcRow>img:not([src]),.suRow>img:not([src]){visibility:hidden} .pcTop .btn{margin:0}
.pcPage{display:flex;flex-direction:column;gap:14px;min-width:0} .pcPage>.hint:empty,.pcOk[hidden]{display:none}
.pcBox{background:var(--win);box-shadow:inset 0 0 0 3px var(--line);padding:18px 20px;display:flex;flex-direction:column;gap:12px;min-width:0} .pcBox h2{margin:0;font:14px/1.4 var(--title);font-weight:400;color:var(--shell)}
.pcHead{display:flex;align-items:center;gap:8px 16px;flex-wrap:wrap} .pcHead h2{margin-right:auto} .pcHead .btn{margin:0;height:auto;padding:6px 12px;font-size:15px}
/* le résumé : le boîtier ouvert à gauche, ce qui se passe à droite */
.pcHero{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(320px,1fr);background:var(--win);box-shadow:inset 0 0 0 3px var(--line2)} .pcCase{position:relative;height:376px;margin:3px 0 3px 3px;overflow:hidden;background:#0a0d18} .pcCase canvas{display:block;image-rendering:pixelated;position:absolute;left:0;top:0}
.pcTag{all:unset;position:absolute;transform:translate(-50%,-50%);padding:4px 9px;white-space:nowrap;font:15px/1.2 var(--text);color:#fff;background:#05070ee0;box-shadow:inset 0 0 0 2px #ffffff30;cursor:var(--cp,pointer)} .pcTag b{font-weight:400;color:#9fb0d0;margin-right:7px} .pcTag:hover,.pcTag:focus-visible{box-shadow:inset 0 0 0 2px var(--pink)} .pcTag.mid{color:var(--mid)} .pcTag.bad{color:var(--bad)}
.pcSay{padding:22px 24px;display:flex;flex-direction:column;gap:12px;min-width:0;max-height:var(--h,382px);box-sizing:border-box;overflow-y:auto;scrollbar-width:thin;scrollbar-color:var(--line2) transparent} .pcSay h1{margin:0;font:19px/1.45 var(--title);font-weight:400;color:var(--shell)} .pcSay h1::before{content:'';display:inline-block;width:14px;height:14px;margin-right:14px;background:var(--e,var(--muted))} .pcSay p{margin:0;font:17px/1.45 var(--text);color:var(--lilac)}
.pcFind{display:flex;flex-direction:column;gap:6px;padding:12px 14px 14px 18px;background:var(--btn,var(--field));box-shadow:inset 4px 0 var(--e)} .pcFind b{font:600 17px/1.3 var(--text);color:var(--shell)} .pcFind span{font:16px/1.4 var(--text);color:var(--lilac)} .pcFind .btn{align-self:flex-start;margin:4px 0 0;height:auto;padding:7px 14px;font-size:15px}
.e-ok{--e:var(--ok)} .e-mid{--e:var(--mid)} .e-bad{--e:var(--bad)}
/* les cartes de mesures */
.pcCards{display:grid;grid-template-columns:repeat(auto-fit,minmax(max(170px,26%),1fr));gap:12px} .pcCard{all:unset;box-sizing:border-box;min-width:0;padding:15px 18px 17px;background:var(--win);box-shadow:inset 0 0 0 3px var(--line);display:flex;flex-direction:column;gap:3px} button.pcCard{cursor:var(--cp,pointer)} button.pcCard:hover,button.pcCard:focus-visible{box-shadow:inset 0 0 0 3px var(--pink)}
.pcCard small{font:16px/1.3 var(--text);color:var(--lilac)} .pcCard strong{font:600 26px/1.3 var(--text);color:var(--shell);white-space:nowrap;overflow:hidden;text-overflow:ellipsis} .pcCard em{font:normal 15px/1.35 var(--text);color:var(--muted);overflow-wrap:anywhere} .pcCard i,.pcBar i{display:block;height:10px;margin-top:8px;background:linear-gradient(var(--e,var(--magenta)),var(--e,var(--magenta))) 0 0/var(--p,0%) 100% no-repeat var(--field)} .pcCard[class*=e-] strong{color:var(--e)}
.pcCards.quatre{grid-template-columns:repeat(auto-fit,minmax(125px,1fr))} .pcOk{display:flex;flex-direction:column;gap:11px;margin:6px 0 0;padding:0;list-style:none;font:17px/1.35 var(--text);color:var(--shell)} .pcOk li::before{content:'';display:inline-block;width:10px;height:10px;margin-right:12px;background:var(--ok)}
.pcTwo{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:14px}
.pcBar{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 14px;font:16px/1.35 var(--text);color:var(--shell)} .pcBar span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .pcBar em{font-style:normal;color:var(--lilac)} .pcBar i{grid-column:1/-1;margin-top:4px}
/* les graphiques */
.pcChart{position:relative;height:clamp(170px,25vh,300px)} .pcChart canvas{width:100%;height:100%;display:block} .pcTip{position:absolute;top:4px;pointer-events:none;display:none;padding:8px 10px;background:var(--win);box-shadow:0 0 0 2px var(--line2);font:15px/1.5 var(--text);color:var(--shell);white-space:nowrap;z-index:1} .pcTip b{display:block;font-weight:400;color:var(--muted)} .pcTip i,.pcLeg i{display:inline-block;width:10px;height:10px;margin-right:7px;background:var(--c)} .pcLeg{display:flex;gap:16px;font:15px var(--text);color:var(--lilac)}
.pcCores{display:flex;align-items:flex-end;gap:3px;height:clamp(120px,18vh,220px)} .pcCores div{flex:1;background:var(--violet);min-height:3px} .pcCores div.hot{background:var(--bad)}
/* les listes : programmes, plugins, démarrage, Wi-Fi */
.pcList{display:flex;flex-direction:column;gap:8px} .pcList.deux{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(480px,100%),1fr));gap:12px} .pcList.deux>.hint{grid-column:1/-1}
.pcRow.smRow{grid-template-columns:40px minmax(0,1fr) 88px 96px auto;padding:12px 18px} .pcRow .tn{overflow:hidden} .pcRow .tn small{white-space:nowrap} .pcRow small.why{white-space:normal;color:var(--lilac)} .pcRow .v{text-align:right;font:18px var(--text);color:var(--lilac);white-space:nowrap} .pcRow .v.hot{color:var(--pink)} .pcRow .btn{height:38px;font-size:16px;padding:0 14px;justify-content:center} .pcRow>img{width:40px;height:40px} .pcTop5 .pcRow.smRow{padding:8px 12px;grid-template-columns:32px minmax(0,1fr) 80px 90px;background:none;box-shadow:none;clip-path:none} .pcTop5 .pcRow>img{width:32px;height:32px} .pcTop5 .pcList{gap:0}
.pcDot{width:16px;height:16px;margin:12px;background:var(--line2)} .pcDot.on{background:var(--pink)}
.prTag{display:inline-block;width:auto;padding:0 7px;margin-right:8px;box-shadow:inset 0 0 0 2px currentColor} .prTag.win{color:#7aa8e0} .prTag.winok{color:#7ee07a} .prTag.drv{color:#c9a0ff} .prTag.warn{color:#ff8a3a}
.suRow.smRow{grid-template-columns:40px minmax(0,1fr) auto} .suRow.off .tn,.suRow.off>img{opacity:.55} .suRow .tn,.suRow small{white-space:nowrap} .suSwitch{display:flex;align-items:center;gap:12px;font:16px var(--text);color:var(--lilac);cursor:var(--cp,pointer)}
.wiRow.smRow{grid-template-columns:minmax(0,1fr) auto auto;gap:10px} .wiRow code{display:block;margin-top:4px;font:17px Consolas,monospace;color:var(--mid);user-select:all;overflow-wrap:anywhere;white-space:normal} .wiRow code:empty{display:none} .wiRow .btn{height:38px;padding:0 14px;font-size:16px}
/* la connexion : le trajet, du PC au serveur de jeu */
.pcPath{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));background:var(--win);box-shadow:inset 0 0 0 3px var(--line);padding:26px 14px} .pcHop{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;min-width:0} .pcHop::before{content:'';position:absolute;right:calc(50% + 42px);left:calc(-50% + 42px);top:30px;height:6px;background:linear-gradient(90deg,var(--e,var(--line2)) 60%,transparent 0) 0/18px 100%} .pcHop:first-child::before{display:none} .pcPath.run .pcHop::before{animation:pcRun .5s steps(3) infinite} @keyframes pcRun{to{background-position-x:18px}}
.pcHop canvas{width:64px;height:64px;image-rendering:pixelated} .pcHop b{font:600 17px/1.3 var(--text);color:var(--shell);max-width:100%;overflow-wrap:anywhere} .pcHop strong{font:20px/1.4 var(--title);font-weight:400;color:var(--e,var(--muted))} .pcHop span{font:15px/1.35 var(--text);color:var(--muted)}
.pcVerdict{padding:16px 20px;font:18px/1.45 var(--text);color:var(--shell);background:var(--win);box-shadow:inset 0 0 0 3px var(--line),inset 8px 0 var(--e,var(--line2))}
.pcOn{display:flex;align-items:center;gap:12px;font:17px var(--text);color:var(--shell);cursor:var(--cp,pointer)} .pcFr{position:relative;height:34px;background:var(--field);box-shadow:inset 0 0 0 3px var(--line);overflow:hidden} .pcFr i{position:absolute;top:3px;bottom:3px} .pcFr .w{background:#2c7a50} .pcFr .net{background:var(--bad);min-width:4px} .pcFr .box{background:#ff9a3a;min-width:4px} .pcFrL{display:flex;justify-content:space-between;gap:8px 18px;flex-wrap:wrap;font:15px var(--text);color:var(--muted)} .pcFrL b{display:inline-block;width:12px;height:12px;margin:0 7px 0 14px;vertical-align:-1px}
.pcCut{display:flex;flex-wrap:wrap;gap:4px 16px;padding:12px 16px;background:var(--win);box-shadow:inset 6px 0 var(--bad);font:17px var(--text);color:var(--shell)} .pcCut.box{box-shadow:inset 6px 0 #ff9a3a} .pcCut span:last-child{flex-basis:100%;color:var(--lilac);font-size:16px}
@media (min-width:1700px){.pcCards{grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}}
@media (max-width:1180px){.pcRow.smRow{grid-template-columns:40px minmax(0,1fr) 66px 72px auto;gap:12px} .pcRow .v{font-size:16px} .pcHero{grid-template-columns:minmax(0,1fr)} .pcCase{margin:3px 3px 0} .pcSay{max-height:none}}
@media (max-width:820px){.pcRow.smRow{grid-template-columns:32px minmax(0,1fr) auto;gap:6px 12px} .pcRow>img{width:32px;height:32px} .pcRow .v{font-size:16px} .pcRow .btn{grid-column:3} .pcTop5 .pcRow .v:last-child{grid-column:3} .pcTop .f{width:100%} .pcTag{font-size:13px;padding:3px 6px} .pcTag b{margin-right:4px} .pcPath{grid-template-columns:minmax(0,1fr);gap:14px;padding:16px} .pcHop{display:grid;grid-template-columns:48px 1fr auto;text-align:left;gap:0 12px} .pcHop canvas{width:48px;height:48px;grid-row:1/3} .pcHop::before{display:none} .pcHop strong{grid-column:3;grid-row:1} .pcHop span{grid-column:2/4} .suRow .suSwitch span{display:none}}
@media (prefers-reduced-motion:reduce){.pcPath.run .pcHop::before{animation:none}}`;
// ce que fait chaque processus courant, en clair. win : de Windows, ne pas fermer ; winok : de Windows, sans danger, il se relance ; drv : un pilote ; app : un programme
const PR_KNOW = {
  svchost: ['win', 'Héberge les services de Windows (réseau, son, mises à jour…). Il y en a beaucoup, c’est normal.'],
  system: ['win', 'Le cœur de Windows (le noyau) : il fait tourner tout le reste.'],
  'system idle process': ['win', 'Le temps où le processeur ne fait rien : plus ce chiffre est haut, plus le PC est au repos.'], idle: ['win', 'Le temps où le processeur ne fait rien.'],
  registry: ['win', 'Le registre de Windows (ses réglages), gardé en mémoire.'], 'memory compression': ['win', 'La mémoire compressée : Windows serre la mémoire peu utilisée au lieu de l’écrire sur le disque. Beaucoup de mémoire ici, c’est normal.'],
  memcompression: ['win', 'La mémoire compressée de Windows.'], 'secure system': ['win', 'Une partie protégée de Windows (sécurité).'],
  smss: ['win', 'Démarre ta session Windows.'], csrss: ['win', 'Gère les fenêtres et les consoles : indispensable.'], wininit: ['win', 'Lance les services au démarrage de Windows.'],
  winlogon: ['win', 'Gère l’ouverture de session et Ctrl + Alt + Suppr.'], services: ['win', 'Le gestionnaire des services de Windows.'],
  lsass: ['win', 'Vérifie les mots de passe et la sécurité de ta session.'], lsaiso: ['win', 'Protège tes identifiants à part du reste.'], fontdrvhost: ['win', 'Affiche les polices de caractères.'],
  dwm: ['win', 'Dessine les fenêtres, la transparence et les animations à l’écran. Un peu de processeur quand l’image bouge, c’est normal.'],
  explorer: ['winok', 'L’Explorateur : la barre des tâches, le bureau et les dossiers. Le fermer fait disparaître la barre des tâches un instant ; il se relance.'],
  sihost: ['win', 'L’interface de Windows (notifications, menus).'], taskhostw: ['win', 'Fait tourner des tâches de Windows en arrière-plan.'],
  runtimebroker: ['win', 'Surveille les autorisations des applis du Microsoft Store.'], backgroundtaskhost: ['win', 'Une tâche de fond d’une appli du Microsoft Store.'],
  applicationframehost: ['win', 'Dessine le cadre des applis du Microsoft Store.'], lockapp: ['win', 'L’écran de verrouillage.'],
  searchhost: ['winok', 'La recherche du menu Démarrer.'], searchapp: ['winok', 'La recherche du menu Démarrer.'], searchui: ['winok', 'La recherche du menu Démarrer.'],
  searchindexer: ['win', 'Range tes fichiers pour que la recherche soit rapide ; il travaille surtout quand le PC ne fait rien.'],
  searchprotocolhost: ['win', 'Aide à ranger les fichiers pour la recherche.'], searchfilterhost: ['win', 'Aide à ranger les fichiers pour la recherche.'],
  startmenuexperiencehost: ['winok', 'Le menu Démarrer.'], shellexperiencehost: ['winok', 'L’horloge, le volume et les notifications de la barre des tâches.'],
  textinputhost: ['winok', 'Le clavier tactile, les emoji (Windows + point) et la saisie.'], ctfmon: ['win', 'La saisie au clavier et les langues.'],
  spoolsv: ['win', 'La file d’impression (imprimantes).'], audiodg: ['win', 'Le son de Windows. Un peu de processeur pendant la musique ou un appel, c’est normal.'],
  conhost: ['win', 'La fenêtre d’une console (invite de commandes ou programme sans fenêtre).'], dllhost: ['win', 'Fait tourner des morceaux de programmes (miniatures d’images…).'],
  wmiprvse: ['win', 'Répond aux programmes qui demandent des informations sur le PC (NeoDex compris).'],
  msmpeng: ['win', 'L’antivirus Microsoft Defender. Il travaille plus pendant une analyse ou une installation.'], nissrv: ['win', 'Defender : surveille le réseau contre les attaques.'],
  mpdefendercoreservice: ['win', 'Microsoft Defender, l’antivirus de Windows.'], securityhealthservice: ['win', 'Sécurité Windows.'], securityhealthsystray: ['winok', 'L’icône de Sécurité Windows.'],
  smartscreen: ['win', 'SmartScreen vérifie les fichiers téléchargés.'], sgrmbroker: ['win', 'Vérifie que Windows n’a pas été modifié au démarrage.'],
  wudfhost: ['drv', 'Fait tourner des pilotes : USB, capteurs, lecteur d’empreintes.'], wsappx: ['win', 'Installe et met à jour les applis du Microsoft Store.'],
  tiworker: ['win', 'Installe les mises à jour de Windows : il travaille beaucoup juste après une mise à jour, puis se calme.'], trustedinstaller: ['win', 'Installe les mises à jour de Windows.'],
  mousocoreworker: ['win', 'Windows Update cherche les mises à jour.'], usocoreworker: ['win', 'Windows Update cherche les mises à jour.'],
  compattelrunner: ['winok', 'Envoie des informations de compatibilité à Microsoft ; il peut être lourd quelques minutes.'], werfault: ['winok', 'Le rapport d’erreur de Windows, après un plantage.'], wermgr: ['winok', 'Le rapport d’erreur de Windows.'],
  vmmem: ['win', 'La mémoire des machines virtuelles (WSL ou Hyper-V).'], vmmemwsl: ['win', 'La mémoire de WSL (Linux dans Windows).'],
  systemsettings: ['winok', 'Les Paramètres de Windows.'], onedrive: ['winok', 'OneDrive synchronise tes fichiers avec le cloud.'],
  widgets: ['winok', 'Les widgets de Windows (météo, actualités).'], widgetservice: ['winok', 'Les widgets de Windows.'], phoneexperiencehost: ['winok', 'Lien avec le mobile.'],
  gamebar: ['winok', 'La Xbox Game Bar (Windows + G).'], gamebarftserver: ['winok', 'La Xbox Game Bar.'], gamingservices: ['winok', 'Les services de jeu Xbox.'],
  nvcontainer: ['drv', 'Les services du pilote NVIDIA (carte graphique).'], 'nvdisplay.container': ['drv', 'Le pilote d’affichage NVIDIA.'], 'nvidia web helper': ['drv', 'NVIDIA : mises à jour du pilote.'], 'nvidia share': ['drv', 'NVIDIA : l’overlay et l’enregistrement.'], 'nvidia overlay': ['drv', 'NVIDIA : l’overlay en jeu.'],
  amdrsserv: ['drv', 'Le logiciel AMD Radeon (carte graphique).'], radeonsoftware: ['drv', 'Le logiciel AMD Radeon.'], atieclxx: ['drv', 'Le pilote AMD.'], atiesrxx: ['drv', 'Le pilote AMD.'],
  igfxem: ['drv', 'Le pilote graphique Intel.'], igfxcuiservice: ['drv', 'Le pilote graphique Intel.'], rtkauduservice64: ['drv', 'Le pilote audio Realtek.'], rtkaudusvc: ['drv', 'Le pilote audio Realtek.'],
  msedge: ['app', 'Microsoft Edge, ou une appli qui s’en sert. Un processus par onglet, c’est normal.'], msedgewebview2: ['app', 'Le moteur d’Edge utilisé par d’autres applis (Teams, widgets…).'],
  chrome: ['app', 'Google Chrome : un processus par onglet et par extension, c’est normal.'], firefox: ['app', 'Mozilla Firefox.'], neodex: ['app', 'NeoDex lui-même : un processus pour la fenêtre, d’autres pour les onglets et les plugins.'],
  electron: ['app', 'Un programme fait avec Electron (comme NeoDex, Discord ou VS Code).'], discord: ['app', 'Discord.'], steam: ['app', 'Steam.'], steamwebhelper: ['app', 'La partie navigateur de Steam (magasin, bibliothèque).'], spotify: ['app', 'Spotify.'], code: ['app', 'Visual Studio Code.'],
  teams: ['app', 'Microsoft Teams.'], 'ms-teams': ['app', 'Microsoft Teams.'], outlook: ['app', 'Outlook.'], winword: ['app', 'Word.'], excel: ['app', 'Excel.'], powerpnt: ['app', 'PowerPoint.'], lghub: ['app', 'Logitech G HUB (souris, clavier, casque).'],
  node: ['app', 'Node.js : un programme en JavaScript (souvent un outil de développement).'], python: ['app', 'Un programme en Python.'], pythonw: ['app', 'Un programme en Python, sans fenêtre.'],
  powershell: ['app', 'Une fenêtre PowerShell (commandes).'], pwsh: ['app', 'Une fenêtre PowerShell (commandes).'], cmd: ['app', 'Une invite de commandes.'],
};
// la phrase à montrer : connue, ou devinée d'après le dossier ; un nom de Windows lancé hors du dossier de Windows est signalé
function prWhy(name, path = '') {
  const k = String(name).toLowerCase().replace(/\.exe$/, ''), p = String(path), known = PR_KNOW[k];
  if (known && (known[0] === 'win' || known[0] === 'winok') && p && !/\\windows|^[A-Z]:\\Program Files|\\AppData\\Local\\Microsoft\\OneDrive\\/i.test(p)) return ['warn', 'Ce nom est celui d’un programme de Windows, mais il n’est pas dans le dossier de Windows : fais analyser ce fichier par l’antivirus.'];
  if (known) return known;
  if (/\\AppData\\Local\\Temp\\/i.test(p)) return ['warn', 'Lancé depuis un dossier temporaire : inhabituel pour un programme qui reste ouvert. Si tu ne le connais pas, fais analyser le fichier par l’antivirus.'];
  if (/^[A-Z]:\\Windows\\/i.test(p)) return ['win', 'Fait partie de Windows.'];
  if (/\\Program Files/i.test(p)) return ['app', 'Un programme installé sur le PC.'];
  return null;
}
const PR_TAG = { win: 'WINDOWS · ne pas fermer', winok: 'WINDOWS · sans danger, il se relance', drv: 'PILOTE', warn: 'À VÉRIFIER' };

// ---------- ce qui ralentit le PC : des mesures vers une liste de constats [gravité, identifiant, valeurs] ; les phrases sont dans PHRASES ----------
// m : cpu (moyenne des 20 dernières secondes, null tant qu'elle n'est pas prête), top (le programme qui prend le plus : name, cpu, sys), mem (%), gros (les plus gourmands en mémoire),
//     disks, boot (programmes au démarrage que tu peux couper), up (secondes), gpuTemp, temp, eco, bat (%, null sur secteur), louche (programme à vérifier), cut (coupure en cours)
function constats(m) {
  const L = [], Go = 1073741824, add = (g, id, v = {}) => L.push([g, id, v]);
  if (m.cut) add('bad', m.cut === 'box' ? 'coupureBox' : 'coupureNet');
  if (m.top && /^(MsMpEng|TiWorker|TrustedInstaller|CompatTelRunner)$/i.test(m.top.name) && m.top.cpu > 15) add('mid', /^MsMpEng$/i.test(m.top.name) ? 'antivirus' : 'windows', { n: Math.round(m.top.cpu) });
  else if (m.cpu != null && m.cpu > 85) add('bad', m.top && !m.top.sys ? 'cpuNom' : 'cpu', { x: m.top?.name, n: Math.round(m.top?.cpu || 0) });
  else if (m.cpu != null && m.top && !m.top.sys && m.top.cpu > 45 && m.cpu > 45) add('mid', 'gourmand', { x: m.top.name, n: Math.round(m.top.cpu) });
  if (m.mem > 80) add(m.mem > 91 ? 'bad' : 'mid', 'memoire', { n: Math.round(m.mem), x: m.gros.slice(0, 3).join(', ') });
  for (const d of m.disks) { const p = d.free / d.total; if (d.name === 'C:' ? p < .1 || d.free < 12 * Go : p < .04) add(d.free < 4 * Go && d.name === 'C:' ? 'bad' : 'mid', d.name === 'C:' ? 'disqueC' : 'disque', { d: d.name, go: d.free }); }
  if (m.gpuTemp > 86) add('bad', 'chaudGpu', { n: m.gpuTemp }); if (m.temp > 92) add('bad', 'chaudCpu', { n: m.temp });
  if (m.eco) add('mid', 'eco'); if (m.bat != null && m.bat < 15) add('mid', 'batterie', { n: Math.round(m.bat) });
  if (m.louche) add('mid', 'louche', { x: m.louche });
  if (m.up > 7 * 86400) add('mid', 'allume', { n: Math.floor(m.up / 86400) });
  if (m.boot > 8) add('mid', 'demarrage', { n: m.boot });
  return L.sort((a, b) => (b[0] === 'bad') - (a[0] === 'bad'));
}
{ const D = (free, name = 'C:') => ({ name, free: free * 1073741824, total: 500 * 1073741824 }), base = { cpu: 12, top: { name: 'jeu', cpu: 5 }, mem: 50, gros: ['a'], disks: [D(200)], boot: 3, up: 3600, gpuTemp: 50, temp: null, bat: null }, ids = o => constats({ ...base, ...o }).map(x => x[1]).join();
  console.assert(prWhy('OneDrive', 'C:\\Users\\a\\AppData\\Local\\Microsoft\\OneDrive\\OneDrive.exe')[0] === 'winok' && prWhy('svchost', 'C:\\Users\\a\\Downloads\\svchost.exe')[0] === 'warn', 'mon pc : programmes');
  console.assert(ids({}) === '' && ids({ cpu: 96, top: { name: 'jeu', cpu: 80 } }) === 'cpuNom' && ids({ cpu: 96, top: { name: 'MsMpEng', cpu: 60, sys: true } }) === 'antivirus' && ids({ cpu: null, mem: 95 }) === 'memoire' && ids({ disks: [D(30), D(10, 'D:')] }) === 'disqueC,disque'
    && ids({ up: 9 * 86400, boot: 12, gpuTemp: 90 }) === 'chaudGpu,allume,demarrage' && ids({ cut: 'net' }) === 'coupureNet', 'mon pc : constats'); }

// les calculs du relevé des coupures : périodes surveillées et coupures limitées à la fenêtre [from, to]
const clip = (a, b, from, to) => Math.max(0, Math.min(b, to) - Math.max(a, from));
function cutSum(d, from, to) {
  const cuts = d.cuts.filter(c => c.to > from && c.from < to).map(c => ({ ...c }));
  if (d.open) cuts.push({ from: d.open.from, to: d.last || to, kind: d.open.kind, now: true });
  const watched = d.spans.reduce((a, [x, y]) => a + clip(x, y, from, to), 0), down = cuts.reduce((a, c) => a + clip(c.from, c.to, from, to), 0);
  return { cuts, watched, down, avail: watched ? Math.max(0, 100 * (1 - down / watched)) : null };
}
console.assert((() => { const r = cutSum({ spans: [[0, 1000], [2000, 3000]], cuts: [{ from: 100, to: 300, kind: 'net' }, { from: 2900, to: 3000, kind: 'box' }], open: null }, 0, 2950); return r.watched === 1950 && r.down === 250 && r.cuts.length === 2; })(), 'mon pc : relevé');

// ---------- le boîtier ouvert, dessiné en pixels : chaque pièce vit avec sa mesure ----------
// s : cpu, mem, gpu (%), disks ([part remplie]), net (0 à 1), panne (Internet coupé) ; k : l'accent du thème ; W×H : la taille en gros pixels, la carte mère au milieu
function caseDraw(g, W, H, t, s, k) {
  const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x | 0, y | 0, w | 0, h | 0); }, ox = Math.round((W - 214) / 2), oy = Math.round((H - 146) / 2), heat = v => v > 85 ? '#ff5a72' : v > 60 ? '#ffb84a' : k;
  const disc = (cx, cy, r, c) => { g.fillStyle = c; for (let y = -r; y <= r; y++) { const w = Math.floor(Math.sqrt(r * r - y * y + r * .6)); g.fillRect(cx - w, cy + y, w * 2 + 1, 1); } };
  // le fond du boîtier : tôle, trous d'aération, lueur du bas
  R(0, 0, W, H, '#0d1220'); for (let y = 2; y < H; y += 4) for (let x = (y >> 2) % 2 ? 2 : 4; x < W; x += 4) R(x, y, 1, 1, '#141b2e');
  for (let i = 0; i < 5; i++) { g.globalAlpha = .05; R(0, H - 8 - i * 7, W, 8 + i * 7, k); } g.globalAlpha = 1; R(0, 0, W, 2, '#26304a'); R(0, H - 3, W, 3, '#060912');
  // un ventilateur : cadre, anneau de lumière, pales qui tournent selon la charge
  const fan = (cx, cy, r, v, col, vitesse) => {
    const a = t * vitesse; R(cx - r - 3, cy - r - 3, r * 2 + 7, r * 2 + 7, '#1b2338'); R(cx - r - 3, cy - r - 3, r * 2 + 7, 1, '#34405f'); R(cx - r - 3, cy + r + 3, r * 2 + 7, 1, '#0a0e1a');
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) R(cx + sx * (r + 1), cy + sy * (r + 1), 1, 1, '#6a7898');
    disc(cx, cy, r + 1, col); disc(cx, cy, r - 1, '#080b15'); 
    for (let p = 0; p < 7; p++) for (let i = 3; i < r - 1; i++) for (let w = 0; w < 3; w++) { const b = a + p * Math.PI * 2 / 7 + i * .055 + w * (1.25 / i) * .9, x = Math.round(cx + Math.cos(b) * i), y = Math.round(cy + Math.sin(b) * i); R(x, y, 1, 1, w === 0 ? '#5a6a92' : w === 1 ? '#3b4868' : '#28324c'); }
    disc(cx, cy, Math.max(2, r / 4 | 0), '#2a3450'); R(cx - 1, cy - 1, 2, 2, '#8a9ac0'); };
  // la carte mère : circuit, pistes, condensateurs
  const mx = ox + 14, my = oy + 4, mw = 134, mh = 132; R(mx - 2, my - 2, mw + 4, mh + 4, '#060912'); R(mx, my, mw, mh, '#16243a'); R(mx, my, mw, 1, '#2d4563'); R(mx, my, 1, mh, '#243a56');
  for (let i = 0; i < 9; i++) { const y = my + 8 + i * 14, x = mx + 4 + i * 5 % 17; R(x, y, 40 + i * 13 % 40, 1, '#1f3450'); R(x + 40 + i * 13 % 40, y, 1, 6, '#1f3450'); R(x + 40 + i * 13 % 40, y + 6, 22, 1, '#1f3450'); }
  for (const [x, y] of [[3, 3], [mw - 5, 3], [3, mh - 5], [mw - 5, mh - 5], [66, mh - 5]]) { R(mx + x, my + y, 2, 2, '#9aa8c4'); R(mx + x, my + y + 1, 1, 1, '#5a6684'); }
  for (let i = 0; i < 7; i++) { R(mx + 7 + i * 5, my + 6, 3, 4, '#3a4a68'); R(mx + 7 + i * 5, my + 6, 3, 1, '#a8b6d0'); } for (let i = 0; i < 6; i++) { R(mx + 3, my + 18 + i * 6, 4, 4, '#2c3a58'); R(mx + 3, my + 18 + i * 6, 4, 1, '#51658c'); }
  R(mx + 104, my + 98, 22, 22, '#22304c'); R(mx + 104, my + 98, 22, 1, '#4a5c82'); R(mx + 108, my + 107, 14, 3, k); // le circuit principal, à la couleur du thème
  // le processeur sous son ventirad
  const cx = mx + 40, cy = my + 40; for (let i = 0; i < 11; i++) R(cx - 27, cy - 25 + i * 5, 55, 3, i % 2 ? '#2b3650' : '#35425f'); fan(cx, cy, 21, s.cpu, heat(s.cpu), 1.5 + s.cpu * .16);
  if (s.cpu > 70) for (let i = 0; i < 6; i++) { const h = (t * 14 + i * 9) % 30; g.globalAlpha = .5 * (1 - h / 30); R(cx - 18 + i * 7 + Math.sin(t * 3 + i) * 2, cy - 24 - h * .6, 2, 2, '#ff8a4a'); } g.globalAlpha = 1;
  // la mémoire : quatre barrettes qui se remplissent de lumière
  for (let i = 0; i < 4; i++) { const x = mx + 82 + i * 11, y = my + 12, h = 62, f = Math.max(0, Math.min(1, s.mem / 100 * 4 - i)), n = Math.round(f * (h - 6) / 3); R(x - 1, y - 2, 9, h + 4, '#0b1322'); R(x, y, 7, h, '#3a465f'); R(x, y, 1, h, '#66769a'); R(x + 6, y, 1, h, '#222b40'); R(x + 2, y + 2, 3, h - 4, '#101728');
    for (let j = 0; j < n; j++) R(x + 2, y + h - 5 - j * 3, 3, 2, heat(s.mem)); if (n && (t * 2 + i | 0) % 4 === 0) R(x + 2, y + h - 5 - (n - 1) * 3, 3, 2, '#ffffff'); }
  // la carte graphique, posée en travers
  const gx = mx + 4, gy = my + 80; R(gx - 6, gy - 2, 4, 36, '#8492ae'); R(gx - 2, gy + 34, 112, 2, '#060a14'); R(gx - 2, gy, 100, 34, '#252e44'); R(gx - 2, gy, 100, 1, '#56648a'); R(gx - 2, gy + 30, 100, 4, '#161c2c'); for (let i = 0; i < 24; i++) R(gx + 2 + i * 4, gy + 31, 2, 2, i / 24 < (s.gpu ?? 0) / 100 ? heat(s.gpu) : '#2c3650');
  R(gx + 44, gy + 4, 8, 22, '#1a2132'); R(gx + 47, gy + 8, 2, 14, s.gpu == null ? '#3a465f' : heat(s.gpu)); fan(gx + 24, gy + 15, 11, s.gpu, s.gpu == null ? '#3a465f' : heat(s.gpu), 1 + (s.gpu ?? 5) * .14); fan(gx + 74, gy + 15, 11, s.gpu, s.gpu == null ? '#3a465f' : heat(s.gpu), -1 - (s.gpu ?? 5) * .14);
  // à droite : les disques, puis l'alimentation et ses câbles
  const dx = ox + 160, dy = oy + 6; R(dx - 3, dy - 3, 50, 74, '#090d18'); R(dx - 3, dy - 3, 50, 1, '#2b3652');
  for (let i = 0; i < 4; i++) { const y = dy + i * 17.5 | 0, d = s.disks[i]; R(dx, y, 44, 14, d == null ? '#0f1525' : '#303b56'); if (d == null) continue; R(dx, y, 44, 1, '#66769a'); R(dx + 3, y + 4, 32, 6, '#0b111f'); R(dx + 4, y + 5, Math.max(1, 30 * d), 4, d > .92 ? '#ff5a72' : k); R(dx + 39, y + 5, 2, 2, Math.sin(t * 9 + i * 2.3) > .55 ? '#7dffb0' : '#2a4a3c'); }
  R(mx + mw - 7, my + 62, 7, 24, '#0b1322'); for (let i = 0; i < 5; i++) { const x0 = mx + mw - 1, y0 = my + 64 + i * 4, x1 = dx + 2 + i * 4, y1 = oy + 91; for (let u = 0; u <= 1; u += .025) { const v = 1 - u, x = v * v * x0 + 2 * v * u * (x1 + 1) + u * u * x1, y = v * v * y0 + 2 * v * u * (y0 - 2) + u * u * y1; R(x, y + 2, 2, 1, '#070a13'); R(x, y, 2, 2, i === 2 ? k : i % 2 ? '#4a587a' : '#34405f'); } } // la nappe d'alimentation, un fil sur cinq à la couleur du thème
  R(dx - 6, oy + 92, 56, 46, '#1d2539'); R(dx - 6, oy + 92, 56, 1, '#4a587a'); R(dx - 6, oy + 137, 56, 1, '#070a13'); for (let y = 0; y < 5; y++) for (let x = 0; x < 11; x++) R(dx - 1 + x * 4 + (y % 2) * 2, oy + 98 + y * 4, 2, 2, '#0a0f1c'); R(dx - 1, oy + 124, 46, 9, '#101626'); R(dx + 2, oy + 127, 10, 3, k); R(dx + 38, oy + 127, 3, 3, '#7dffb0');
  // le réseau : la prise et les paquets qui filent sur leur piste
  const ny = my + mh - 11, nx = mx + 6; R(nx - 12, ny - 3, 14, 11, '#aab6cf'); R(nx - 10, ny - 1, 9, 7, '#0a0e1a'); R(nx - 9, ny + 3, 1, 3, '#d8b45a'); R(nx - 7, ny + 3, 1, 3, '#d8b45a'); R(nx - 5, ny + 3, 1, 3, '#d8b45a'); R(nx + 3, ny + 1, 94, 1, '#2b4668');
  if (s.panne) { if ((t * 2 | 0) % 2) R(nx - 12, ny - 6, 3, 2, '#ff5a72'); } else { R(nx - 12, ny - 6, 3, 2, '#7dffb0'); if ((t * (3 + s.net * 14) | 0) % 2) R(nx - 7, ny - 6, 3, 2, '#ffb84a'); const n = 1 + Math.round(s.net * 9); for (let i = 0; i < n; i++) { const p = (t * (14 + s.net * 60) + i * 94 / n) % 94; R(nx + 3 + p, ny, 3, 3, i % 3 ? k : '#ffffff'); } }
  // la poussière dans l'air
  for (let i = 0; i < 10; i++) { const x = (i * 53.7 + t * (3 + i % 3)) % W, y = (i * 31.3 + Math.sin(t * .4 + i) * 6 + H) % H; g.globalAlpha = .18; R(x, y, 1, 1, '#cfe0ff'); } g.globalAlpha = 1;
  return { ox, oy };
}
// où se posent les étiquettes : le milieu, en gros pixels depuis le coin du dessin ; 0 au-dessus de la pièce, 1 en dessous
const TAGS = { cpu: [44, 0], mem: [116, 0], gpu: [108, 1], disk: [186, 0], net: [16, 1] };
// les petits dessins du trajet de la connexion (16×16)
const HOPS = {
  pc: ['................', '.wwwwwwwwwwwwww.', '.wkkkkkkkkkkkkw.', '.wkccckkkkkkkkw.', '.wkkkkkkkkkkkkw.', '.wkcccccckkkkkw.', '.wkkkkkkkkkkkkw.', '.wkcccckkkkkkkw.', '.wkkkkkkkkkkkkw.', '.wwwwwwwwwwwwww.', '......gggg......', '......gggg......', '....gggggggg....', '................', '..gggggggggggg..', '................'],
  box: ['................', '...g........g...', '...g........g...', '...g........g...', '...g........g...', '...g........g...', '...g........g...', '.wwwwwwwwwwwwww.', '.wggggggggggggw.', '.wgcgcgcgggkkgw.', '.wggggggggggggw.', '.wwwwwwwwwwwwww.', '..kk........kk..', '................', '................', '................'],
  net: ['................', '.....wwwwww.....', '...wwccgccww....', '..wccccgcccww...', '..wcccggccccw...', '.wgcggggcccgcw..', '.wgggggccccggw..', '.wccggcccccggw..', '.wcccgccccgggw..', '.wccccccccggcw..', '..wccggcccgcw...', '..wwcgggccccw...', '...wwcgcccww....', '.....wwwwww.....', '................', '................'],
  dns: ['................', '..wwwwwwwwwwww..', '..wggggggggggw..', '..wgkkkkkkkkgw..', '..wggggggggggw..', '..wgkkkkkcggcw..', '..wggggggggggw..', '..wgkkkkkkkkgw..', '..wggggggggggw..', '..wgkkkcggggcw..', '..wggggggggggw..', '..wgkkkkkkkkgw..', '..wggggggggggw..', '..wwwwwwwwwwww..', '................', '................'],
  jeu: ['................', '................', '................', '...wwww..wwww...', '..wggggwwggggw..', '.wggkggggggggcw.', '.wgkkkggggggcgw.', '.wggkggkkggcggw.', '.wggggggggggggw.', '.wgggwwwwwwgggw.', '.wggw......wggw.', '..ww........ww..', '................', '................', '................', '................'],
};
console.assert(Object.values(HOPS).every(r => r.length === 16 && r.every(l => l.length === 16)), 'mon pc : dessins');

export default async function (ctx) {
  const view = ctx.view, host = ctx.host, ID = ctx.id;
  if (!host) { view.textContent = "Ce plugin doit être approuvé par NeoDex pour s'ouvrir."; return; }
  const { el, toast, pixIcon, PIX } = host, T = (s, v) => host.t ? host.t(s, v) : Object.entries(v || {}).reduce((a, [k, x]) => a.split('{' + k + '}').join(x), s);
  host.addStyle(CSS);
  const main = (n, ...a) => ctx.neo.pluginMain(ID, n, ...a);
  const noMain = e => /PERMISSION|rien à/.test(e.message) ? T('Mon PC a besoin de l’autorisation « Volet système » : accorde-la dans Autorisations.') : String(e.message).replace(/^.*Error: /, '');
  const PAGES_LINUX = ['resume', 'perf', 'plugs'], LINUX = /Linux/.test(navigator.platform);  // sous Linux : les mesures et les plugins ; le reste passe par des commandes de Windows
  const EN = T('Mémoire') === 'Memory', dec = (v, n = 1) => EN ? v.toFixed(n) : v.toFixed(n).replace('.', ',');
  const gb = b => T('{n} Go', { n: dec(b / 1073741824, b < 107374182400 ? 1 : 0) }), mo = b => b >= 1073741824 ? gb(b) : T('{n} Mo', { n: Math.round(b / 1048576) });
  const rate = b => b < 1048576 ? T('{n} Ko/s', { n: Math.round(b / 1024) }) : T('{n} Mo/s', { n: dec(b / 1048576) }), pct = v => Math.round(v) + ' %';
  const btn = (t, f, cls = '') => { const b = el('button', 'btn px' + cls, t); b.onclick = f; return b; }, on = () => view.classList.contains('on');
  const box = (t, ...k) => { const b = el('div', 'pcBox'); if (t) b.append(el('h2', '', t)); b.append(...k); return b; };

  // ---------- le cadre : le menu à gauche, les pages à droite ----------
  const lay = el('div', 'smLay'), nav = el('nav', 'smSide'), body = el('div', 'smMain'); nav.setAttribute('aria-label', T('Mon PC')); lay.append(nav, body); view.replaceChildren(lay);
  const link = (label, pix, act, run, extra = '', cls = '') => { const b = el('button', 'smLink' + (act ? ' on' : '') + (cls ? ' ' + cls : '')); b.innerHTML = pix && PIX[pix] ? pixIcon(PIX[pix]) : ''; b.append(el('span', '', label)); if (extra !== '') b.append(el('i', '', String(extra))); if (act) b.setAttribute('aria-current', 'true'); b.onclick = run; return b; };
  const page = () => el('div', 'pcPage'), PAGES = {};
  const MENU = [['resume', T('Résumé'), 'mHome'], ['perf', T('Mesures'), 'mChart'], ['progs', T('Programmes'), 'mList'], ['plugs', T('Plugins de NeoDex'), 'mPlug'], ['boot', T('Au démarrage'), 'mPower'], ['', T('Internet')], ['test', T('Test de connexion'), 'mGlobe'], ['cuts', T('Coupures'), 'mWarn'], ['wifi', T('Wi-Fi enregistrés'), 'mLock']].filter(m => !LINUX || PAGES_LINUX.includes(m[0]));
  let cur = 'resume', sort = 'cpu', bootView = 'all'; const counts = { progs: '', boot: '', cuts: '' };
  function drawNav() {
    nav.replaceChildren(el('h1', 'smT', T('Mon PC')), ...MENU.flatMap(([k, n, ic]) => !k ? [el('div', 'smKick', n)] : [link(n, ic, cur === k, () => go(k), counts[k] ?? ''),
      ...(cur === k && (k === 'progs' || k === 'plugs') ? [['cpu', T('Par processeur')], ['mem', T('Par mémoire')], ['name', T('Par nom')]].map(([s, t]) => link(t, '', sort === s, () => { sort = s; drawNav(); gel = false; progTick(); }, '', 'sub')) : []),
      ...(cur === k && k === 'boot' ? BOOT.map(([b, t, f]) => link(t, '', bootView === b, () => { bootView = b; drawNav(); bootDraw(); }, bootList ? bootList.filter(f).length : '', 'sub')) : [])]));
  }
  function go(k) { if (LINUX && !PAGES_LINUX.includes(k)) return; cur = k; for (const n in PAGES) PAGES[n].hidden = n !== k; body.scrollTop = 0; hideKeys(); drawNav(); sysTick(); progTick(); if (k === 'boot' || k === 'resume') bootLoad(); if (k === 'wifi') wifiLoad(); if (k === 'cuts') cutLoad(); if (k === 'test') gameLoad(); caseRun(); }

  // ---------- les mesures : chaque seconde, tant que Résumé ou Mesures est affiché ----------
  const HIST = 300, hist = { cpu: [], mem: [], down: [], up: [], gpu: [] };
  let recent = [];  // les 20 dernières secondes du processeur, oubliées quand tu fermes un programme : le constat s'en va tout de suite
  let S = null, plus = { gpu: null, eco: false }, procs = [], bootList = null, cut = null, bat = null, sysT = 0, sysBusy = false;
  navigator.getBattery?.().then(b => { bat = b; }).catch(() => {});
  const desk = () => !bat || (bat.charging && bat.level === 1 && bat.dischargingTime === Infinity);  // un PC sans batterie se dit « pleine et en charge »
  const lvl = (v, a, b) => v == null ? '' : v > b ? 'bad' : v > a ? 'mid' : '';
  async function sysTick() {
    clearTimeout(sysT); if (!on() || (cur !== 'resume' && cur !== 'perf')) return;
    sysT = setTimeout(sysTick, 1000); if (sysBusy) return; sysBusy = true;
    try {
      const s = await neo.sysStats(); plus = await main('pc:plus').catch(() => plus); S = s; s.mem = (1 - s.memFree / s.memTotal) * 100;
      const push = (k, v) => { if (v == null) return; hist[k].push(v); if (hist[k].length > HIST) hist[k].shift(); };
      push('cpu', s.cpu); if (s.cpu != null) recent = [...recent.slice(-19), s.cpu]; push('mem', s.mem); push('down', s.down); push('up', s.up); push('gpu', plus.gpu?.load);
      if (cur === 'resume') resumeDraw(); else if (cur === 'perf') perfDraw();
    } catch (e) { sayT.textContent = T('Lecture impossible : {e}', { e: e.message }); } finally { sysBusy = false; }
  }
  const mean = l => l.reduce((a, b) => a + b, 0) / l.length;

  // ---------- Résumé ----------
  const pR = PAGES.resume = page(), hero = el('div', 'pcHero'), kase = el('div', 'pcCase'), cv = el('canvas'), say = el('div', 'pcSay'), sayT = el('h1', '', T('Je regarde ton PC…')), sayP = el('p'), finds = el('div', 'pcList'), oks = el('ul', 'pcOk'), cards = el('div', 'pcCards'), top5 = el('div', 'pcBox pcTop5'), t5L = el('div', 'pcList');
  t5L.append(el('div', 'hint', T('Lecture…')));
  say.setAttribute('aria-live', 'off'); say.append(sayT, sayP, finds, oks);
  oks.append(...[T('Le processeur et la mémoire ont de la marge'), T('Il reste de la place sur les disques'), T('Rien ne chauffe'), ...(LINUX ? [] : [T('Aucun programme suspect'), T('Le démarrage reste léger')])].map(t => el('li', '', t))); kase.append(cv); hero.append(kase, say); { const h = el('div', 'pcHead'); h.append(el('h2', '', T('Les plus gourmands en ce moment')), btn(T('Tous les programmes'), () => go('progs'))); top5.append(h, t5L); } top5.hidden = LINUX; pR.append(hero, cards, top5);
  const tags = {}; for (const [k, n, p] of [['cpu', T('Processeur'), 'perf'], ['mem', T('Mémoire'), 'perf'], ['gpu', T('Carte graphique'), 'perf'], ['disk', T('Disques'), 'perf'], ['net', T('Internet'), 'test']]) { const b = el('button', 'pcTag'); b.append(el('b', '', n), el('span', '', '…')); b.onclick = () => go(p); tags[k] = b; kase.append(b); }
  const PHRASES = {
    coupureBox: () => [T('Ta box ne répond plus'), T('Vérifie le câble ou le Wi-Fi de ce PC, puis redémarre la box.'), T('Voir les coupures'), () => go('cuts')],
    coupureNet: () => [T('Internet est coupé'), T('Ta box répond, mais plus rien derrière : le problème vient de l’opérateur.'), T('Voir les coupures'), () => go('cuts')],
    antivirus: v => [T('L’antivirus analyse ton PC'), T('Il prend {n} % du processeur. Ça passe tout seul, laisse-le finir.', v)],
    windows: v => [T('Windows installe des mises à jour'), T('Ça prend {n} % du processeur. Attends la fin avant de jouer, puis redémarre.', v), T('Voir les mises à jour'), () => win('maj')],
    cpuNom: v => [T('Le processeur est à fond'), T('{x} en prend {n} % à lui seul. Normal pour un jeu ou un rendu ; sinon, ferme-le.', v), T('Fermer {x}', v), () => endByName(v.x)],
    cpu: () => [T('Le processeur est à fond'), T('Plusieurs programmes travaillent en même temps. Regarde lesquels tu peux fermer.'), T('Voir les programmes'), () => { sort = 'cpu'; go('progs'); }],
    gourmand: v => [T('{x} travaille beaucoup', v), T('Il prend {n} % du processeur. Normal pour un jeu ou un rendu ; sinon, ferme-le.', v), T('Fermer {x}', v), () => endByName(v.x)],
    memoire: v => [T('La mémoire est presque pleine ({n} %)', v), T('Windows se met à écrire sur le disque, et tout ralentit. Les plus gros : {x}.', v), T('Voir les programmes'), () => { sort = 'mem'; go('progs'); }],
    disqueC: v => [T('Le disque de Windows est presque plein'), T('Il reste {go} sur C:. Windows a besoin de place pour ses mises à jour et sa mémoire de secours.', { go: gb(v.go) }), T('Faire de la place'), () => win('stockage')],
    disque: v => [T('Le disque {d} est presque plein', v), T('Il reste {go}.', { go: gb(v.go) }), T('Voir le stockage'), () => win('stockage')],
    chaudGpu: v => [T('La carte graphique est très chaude ({n} °C)', v), T('Elle ralentit pour se protéger. Dépoussière les ventilateurs et laisse de l’air autour du PC.')],
    chaudCpu: v => [T('Le processeur est très chaud ({n} °C)', v), T('Il ralentit pour se protéger. Dépoussière les ventilateurs et laisse de l’air autour du PC.')],
    eco: () => [T('Windows est en mode économie d’énergie'), T('Le processeur est bridé. Choisis « Utilisation normale » ou « Performances élevées ».'), T('Changer le mode'), () => win('energie')],
    batterie: v => [T('Batterie presque vide ({n} %)', v), T('Branche le PC : sur batterie faible, Windows ralentit tout.')],
    louche: v => [T('Un programme à vérifier : {x}', v), T('Il tourne depuis un dossier inhabituel. C’est peut-être normal, mais regarde si tu le connais.'), T('Voir le programme'), () => { filt.value = v.x; go('progs'); }],
    allume: v => [T('Windows tourne depuis {n} jours', v), T('Choisis « Redémarrer » dans le menu Démarrer : « Arrêter » ne remet pas tout à neuf.')],
    demarrage: v => [T('{n} programmes se lancent avec Windows', v), T('Ils rallongent le démarrage et restent ouverts. Coupe ceux que tu n’utilises pas tous les jours.'), T('Choisir'), () => go('boot')],
  };
  const win = k => main('pc:open', k).catch(e => toast(noMain(e), true));
  let findKey = '';
  const card = (k, label, value, sub, p, e, dest) => { let c = cards.querySelector('[data-k="' + k + '"]'); if (!c) { c = el(dest ? 'button' : 'div', 'pcCard'); c.dataset.k = k; c.append(el('small'), el('strong'), el('em')); if (p !== null) c.append(el('i')); if (dest) c.onclick = () => go(dest); cards.append(c); }
    c.className = 'pcCard' + (e ? ' e-' + e : ''); c.children[0].textContent = label; c.children[1].textContent = value; c.children[2].textContent = sub; if (p !== null) c.lastChild.style.setProperty('--p', Math.min(100, p || 0) + '%'); };
  const upTxt = u => { const d = u / 86400 | 0, h = u % 86400 / 3600 | 0, m = u % 3600 / 60 | 0; return d ? T('{d} j {h} h', { d, h }) : T('{h} h {m}', { h, m: String(m).padStart(2, '0') }); };
  function mesures() {
    const g = groups(), own = g.filter(x => x.name !== 'System Idle Process'), byCpu = [...own].sort((a, b) => b.cpu - a.cpu)[0];
    return { cpu: recent.length >= 8 ? mean(recent) : null, top: byCpu && { name: byCpu.name, cpu: byCpu.moy ?? byCpu.cpu, sys: byCpu.protected || /^win$/.test(prWhy(byCpu.name, byCpu.path)?.[0]) }, mem: S.mem, gros: [...own].sort((a, b) => b.mem - a.mem).map(x => x.name).filter(n => !/^Memory Compression$/i.test(n)), disks: S.disks,
      boot: bootList ? bootList.filter(i => i.enabled && i.editable).length : 0, up: S.uptime, gpuTemp: plus.gpu?.temp || 0, temp: S.temp || 0, eco: plus.eco, bat: desk() || bat.charging ? null : bat.level * 100, louche: own.find(x => prWhy(x.name, x.path)?.[0] === 'warn')?.name, cut: cut?.open?.kind };
  }
  function resumeDraw(L) {
    L ??= constats(mesures());
    const pret = hist.cpu.length >= 8, bad = L.some(x => x[0] === 'bad');
    say.className = 'pcSay e-' + (bad ? 'bad' : L.length ? 'mid' : pret ? 'ok' : '');
    sayT.textContent = L.length ? T(L.length > 1 ? '{n} choses à regarder' : 'Une chose à regarder', { n: L.length }) : pret ? T('Tout va bien') : T('Je regarde ton PC…');
    sayP.textContent = L.length ? '' : pret ? T('Rien ne ralentit ton PC. Clique une pièce pour voir ses mesures.') : T('Quelques secondes, le temps de mesurer.'); sayP.hidden = !sayP.textContent; oks.hidden = !pret || !!L.length; oks.children[2].hidden = !plus.gpu?.temp && !S.temp;
    const key = JSON.stringify(L.map(x => [x[0], x[1], x[2].x])); // les boutons ne sont refaits que si la liste change : un clic n'est jamais perdu
    if (key !== findKey) { findKey = key; finds.replaceChildren(...L.map(([g, id, v]) => { const [t, d, b, f] = PHRASES[id](v), c = el('div', 'pcFind e-' + g); c.dataset.id = id; c.append(el('b', '', t), el('span', '', d)); if (b) c.append(btn(b, f)); return c; })); }
    else L.forEach(([, id, v], i) => { const [t, d] = PHRASES[id](v), c = finds.children[i]; c.children[0].textContent = t; c.children[1].textContent = d; });
    const G = plus.gpu, C = S.disks.find(d => d.name === 'C:') || S.disks[0], full = C ? 100 * (1 - C.free / C.total) : 0;
    const tag = (k, v, e) => { tags[k].lastChild.textContent = v; tags[k].className = 'pcTag' + (e ? ' ' + e : ''); };
    tag('cpu', S.cpu == null ? '…' : pct(S.cpu), lvl(S.cpu, 75, 92)); tag('mem', pct(S.mem), lvl(S.mem, 80, 91)); tag('gpu', G?.load == null ? '—' : pct(G.load), ''); tag('disk', C ? C.name + ' ' + pct(full) : '—', lvl(full, 90, 97)); tag('net', cut?.open ? T('coupé') : S.down == null ? '…' : '↓ ' + rate(S.down), cut?.open ? 'bad' : '');
    card('cpu', T('Processeur'), S.cpu == null ? '…' : pct(S.cpu), T('{n} cœurs logiques', { n: S.cores }), S.cpu ?? 0, lvl(S.cpu, 75, 92), 'perf');
    card('mem', T('Mémoire'), pct(S.mem), T('{a} sur {b}', { a: gb(S.memTotal - S.memFree), b: gb(S.memTotal) }), S.mem, lvl(S.mem, 80, 91), 'perf');
    if (G) card('gpu', T('Carte graphique'), G.load == null ? '—' : pct(G.load), [G.temp == null ? '' : G.temp + ' °C', G.name].filter(Boolean).join(' · '), G.load ?? 0, lvl(G.temp, 80, 86), 'perf');
    if (C) card('disk', T('Disque {d}', { d: C.name }), pct(full), T('{a} libres', { a: gb(C.free) }), full, lvl(full, 90, 97), 'perf');
    card('net', T('Internet'), S.down == null ? '…' : '↓ ' + rate(S.down), S.up == null ? '' : '↑ ' + rate(S.up), null, '', 'test');
    card('up', T('Allumé depuis'), upTxt(S.uptime), desk() ? S.host : T('Batterie : {n}', { n: pct(bat.level * 100) + (bat.charging ? ' · ' + T('en charge') : '') }), null, '');
  }
  // le dessin : 14 images par seconde, seulement quand on le voit
  let caseT = 0, caseH = 0, demo = null; const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const lisse = { cpu: 0, mem: 0, gpu: null, net: 0, disks: [] };
  function caseFrame() {
    const w = kase.clientWidth; if (!w) return;
    const k = Math.max(1, Math.min(3, w / 214 | 0, innerHeight * .62 / 148 | 0)), h = 148 * k + 80, W = Math.ceil(w / k), H = Math.ceil(h / k);
    if (caseH !== h) { caseH = h; kase.style.height = h + 'px'; say.style.setProperty('--h', h + 6 + 'px'); }  // le boîtier, et la place des étiquettes au-dessus et en dessous
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; cv.style.width = W * k + 'px'; cv.style.height = H * k + 'px'; }
    const v = demo || { cpu: S?.cpu || 0, mem: S?.mem || 0, gpu: plus.gpu?.load ?? null, net: Math.min(1, Math.log10(1 + ((S?.down || 0) + (S?.up || 0)) / 20000) / 3), disks: (S?.disks || []).slice(0, 4).map(d => 1 - d.free / d.total), panne: !!cut?.open };
    for (const a of ['cpu', 'mem', 'net']) lisse[a] += (v[a] - lisse[a]) * .12; lisse.gpu = v.gpu == null ? null : (lisse.gpu ?? 0) + (v.gpu - (lisse.gpu ?? 0)) * .12; lisse.disks = v.disks; lisse.panne = v.panne;
    const acc = getComputedStyle(lay).getPropertyValue('--pink').trim() || '#ff5ad9', o = caseDraw(cv.getContext('2d'), W, H, calme ? 0 : performance.now() / 1000, lisse, acc);
    for (const n in TAGS) { tags[n].style.left = Math.min(Math.max((o.ox + TAGS[n][0]) * k, tags[n].offsetWidth / 2 + 6), w - tags[n].offsetWidth / 2 - 6) + 'px'; tags[n].style.top = (TAGS[n][1] ? h - 19 : 21) + 'px'; }
  }
  function caseRun() { clearTimeout(caseT); if (!on() || cur !== 'resume' || document.hidden) return; caseFrame(); caseT = setTimeout(() => requestAnimationFrame(caseRun), calme ? 1000 : 70); }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) caseRun(); });

  // ---------- Mesures ----------
  const pP = PAGES.perf = page(), charts = [], chart = (titre, series, max) => { const b = el('div', 'pcBox'), h = el('div', 'pcHead'), leg = el('div', 'pcLeg'), c = el('div', 'pcChart'), cv = el('canvas'); for (const s of series) { const x = el('span'), i = el('i'); i.style.setProperty('--c', `var(${s.color})`); x.append(i, s.label); leg.append(x); } h.append(el('h2', '', titre), leg); c.append(cv, el('div', 'pcTip')); b.append(h, c);
    const o = { cv, series, max, b }; cv.onmousemove = e => { cv._x = e.offsetX; lineChart(o); }; cv.onmouseleave = () => { cv._x = null; lineChart(o); }; charts.push(o); return b; };
  const ago = s => s < 60 ? T('il y a {n} s', { n: s }) : T('il y a {m} min {s} s', { m: s / 60 | 0, s: s % 60 });
  // une courbe en marches : la valeur la plus récente à droite, un point par seconde ; survolée, elle montre les valeurs de ce moment
  function lineChart({ cv, series, max }) {
    const dpr = devicePixelRatio, w = cv.clientWidth, h = cv.clientHeight, tip = cv.nextElementSibling; if (!w) return;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    const g = cv.getContext('2d'), css = getComputedStyle(lay), col = v => css.getPropertyValue(v).trim(); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
    const top = max ?? Math.max(1024, ...series.flatMap(s => s.data)) * 1.25, pad = 6, Y = v => Math.round(h - pad - v / top * (h - 2 * pad)), step = w / (HIST - 1); g.font = '14px ' + css.getPropertyValue('--text');
    for (const q of [.25, .5, .75]) { const y = Y(top * q); g.fillStyle = col('--line'); g.fillRect(0, y, w, 1); }
    series.forEach((s, k) => { const X = i => Math.round(w - (s.data.length - 1 - i) * step); g.fillStyle = col(s.color);
      for (let i = 0; i < s.data.length - 1; i++) { const x0 = X(i), x1 = X(i + 1), y0 = Y(s.data[i]), y1 = Y(s.data[i + 1]); if (!k) { g.globalAlpha = .16; g.fillRect(x0, y0, x1 - x0, h - pad - y0); g.globalAlpha = 1; } g.fillRect(x0, y0 - 1, x1 - x0 + 2, 2); g.fillRect(x1, Math.min(y0, y1) - 1, 2, Math.abs(y1 - y0) + 2); } });
    for (const q of [.25, .5, .75]) { const y = Y(top * q), t = series[0].fmt(top * q); g.globalAlpha = .8; g.fillStyle = '#0a0818'; g.fillRect(0, y - 20, g.measureText(t).width + 9, 20); g.globalAlpha = 1; g.fillStyle = '#d8d2f0'; g.fillText(t, 4, y - 5); }  // par-dessus les courbes, toujours lisible
    const back = cv._x == null ? -1 : Math.round((w - cv._x) / step); if (back < 0 || back >= series[0].data.length) { tip.style.display = 'none'; return; }
    const hx = Math.round(w - back * step); g.fillStyle = col('--muted'); g.fillRect(hx, 0, 1, h);
    tip.replaceChildren(el('b', '', back ? ago(back) : T('maintenant')), ...series.map(s => { const v = s.data[s.data.length - 1 - back], d = el('div'), i = el('i'); i.style.setProperty('--c', `var(${s.color})`); d.append(i, s.label + ' : ' + (v == null ? '—' : s.fmt(v))); return d; }));
    tip.style.display = 'block'; tip.style.left = (hx + 14 + tip.offsetWidth > w ? hx - 14 - tip.offsetWidth : hx + 14) + 'px';
  }
  const pName = el('div', 'hint'), cores = el('div', 'pcCores'), coresT = el('span', 'hint'), disks = el('div', 'pcList'), infos = el('div', 'pcList'), memL = el('div', 'pcList');
  const gBox = chart(T('Carte graphique'), [{ label: T('Charge'), color: '--pink', data: hist.gpu, fmt: pct }], 100), gName = el('div', 'hint'); gBox.append(gName); gBox.hidden = true;
  { const two = (...k) => { const d = el('div', 'pcTwo'); d.append(...k); return d; }, cb = box('', (() => { const h = el('div', 'pcHead'); h.append(el('h2', '', T('Cœurs du processeur')), coresT); return h; })(), cores), h = el('div', 'pcTop');
    h.append(el('h1', 'smT', T('Mesures')), pName); const di = box('', (() => { const x = el('div', 'pcHead'); x.append(el('h2', '', T('Disques')), btn(T('Faire de la place'), () => win('stockage'))); return x; })(), disks);
    pP.append(h, chart(T('Processeur et mémoire · 5 dernières minutes'), [{ label: T('Processeur'), color: '--pink', data: hist.cpu, fmt: pct }, { label: T('Mémoire'), color: '--violet', data: hist.mem, fmt: pct }], 100), two(gBox, chart(T('Internet · 5 dernières minutes'), [{ label: T('Reçu'), color: '--pink', data: hist.down, fmt: rate }, { label: T('Envoyé'), color: '--violet', data: hist.up, fmt: rate }], null), cb, di, box(T('Mémoire par programme'), memL), box(T('Ce PC'), infos))); }
  const bar = (name, p, value, e) => { const r = el('div', 'pcBar' + (e ? ' e-' + e : '')), i = el('i'); i.style.setProperty('--p', Math.max(1, p) + '%'); const n = el('span', '', name); n.title = name; r.append(n, el('em', '', value)); if (p != null) r.append(i); return r; };
  function perfDraw() {
    const G = plus.gpu; pName.textContent = S.cpuName; gBox.hidden = !G; if (G) gName.textContent = [G.name, G.temp == null ? '' : G.temp + ' °C', G.total ? T('{a} sur {b} de mémoire', { a: mo(G.used * 1048576), b: gb(G.total * 1048576) }) : ''].filter(Boolean).join(' · ');
    charts.forEach(lineChart);
    if (S.perCore) { if (cores.children.length !== S.perCore.length) cores.replaceChildren(...S.perCore.map(() => el('div'))); S.perCore.forEach((v, i) => { const d = cores.children[i]; d.style.height = Math.max(2, v) + '%'; d.className = v > 85 ? 'hot' : ''; d.title = T('Cœur {i} : {v}', { i: i + 1, v: pct(v) }); }); const n = S.perCore.filter(v => v > 85).length; coresT.textContent = n ? T(n > 1 ? '{n} cœurs à fond' : '{n} cœur à fond', { n }) : T('aucun cœur à fond'); }
    disks.replaceChildren(...S.disks.map(k => { const u = 1 - k.free / k.total; return bar(k.name, u * 100, T('{a} libres sur {b}', { a: gb(k.free), b: gb(k.total) }), u > .96 ? 'bad' : u > .9 ? 'mid' : ''); }));
    memL.replaceChildren(...(S.procs.length ? S.procs.map(p => bar(p.name, p.mem / S.procs[0].mem * 100, mo(p.mem))) : [el('div', 'hint', T('Lecture…'))]));
    const I = [[T('Nom du PC'), S.host], ['Windows', S.osName + ' (' + S.osRelease + ')'], [T('Allumé depuis'), upTxt(S.uptime)], [T('NeoDex utilise'), T('{a} de mémoire', { a: mo(S.self) })]]; if (S.temp) I.push([T('Température'), S.temp + ' °C']); if (!desk()) I.push([T('Batterie'), pct(bat.level * 100) + (bat.charging ? ' · ' + T('en charge') : '')]);
    infos.replaceChildren(...I.map(([k, v]) => bar(k, null, v)));
  }
  addEventListener('resize', () => { if (cur === 'perf') charts.forEach(lineChart); if (cur === 'resume' && on()) caseFrame(); });

  // ---------- Programmes et plugins ----------
  const pG = PAGES.progs = page(), filt = el('input', 'f'), hideW = el('input', 'smSw'), info = el('span', 'hint'), pList = el('div', 'pcList'), pX = PAGES.plugs = page(), xList = el('div', 'pcList');
  filt.type = 'search'; filt.placeholder = T('Chercher un programme'); filt.spellcheck = false; hideW.type = 'checkbox'; filt.oninput = () => { gel = false; progDraw(); }; hideW.onchange = () => { gel = false; progDraw(); };
  { const h = el('div', 'pcTop'), l = el('label', 'pcOn'); l.append(hideW, T('Cacher Windows')); h.append(el('h1', 'smT', T('Programmes')), info, l, filt); pG.append(h, el('div', 'hint', T('« Fermer » force la fermeture, comme « Fin de tâche » dans Windows. Les programmes indispensables à Windows sont protégés.')), pList); }
  pX.append(el('h1', 'smT', T('Plugins de NeoDex')), el('div', 'hint', T('Ce que prend chaque plugin. « Arrêter » libère sa mémoire ; il repart quand tu l’ouvres.')), xList);
  let progT = 0, gel = false; const moy = new Map(), icons = new Map();  // gel : la souris est sur la liste, les lignes ne changent pas de place sous le curseur
  for (const l of [pList, xList, t5L]) { l.onmouseenter = () => { gel = true; }; l.onmouseleave = () => { gel = false; }; }
  function groups() {
    const by = new Map(); for (const p of procs) { const k = p.name.toLowerCase(); let g = by.get(k); if (!g) by.set(k, g = { key: k, name: p.name, pids: [], cpu: 0, mem: 0, title: '', path: '', protected: false }); g.pids.push(p.pid); g.cpu += p.cpu; g.mem += p.mem; g.title ||= p.title; g.path ||= p.path; g.protected ||= p.protected; }
    for (const g of by.values()) g.moy = moy.get(g.key) ?? g.cpu; return [...by.values()]; }
  const icon = p => { const i = el('img'); i.alt = ''; i.onerror = () => { i.style.visibility = 'hidden'; }; if (!p) i.onerror(); else { if (!icons.has(p)) icons.set(p, neo.exeIcon(p)); icons.get(p).then(u => { i.src = u; }, () => i.onerror()); } return i; };
  const tri = (a, b) => sort === 'mem' ? b.mem - a.mem : sort === 'name' ? a.name.localeCompare(b.name, 'fr') : b.cpu - a.cpu || b.mem - a.mem;
  // les lignes sont gardées d'une mesure à l'autre : seuls les nombres changent, et l'ordre si la souris n'est pas dessus
  function rows(list, items, make, upd) {
    const old = new Map([...list.children].map(c => [c.dataset.k, c])), want = items.map(x => { let r = old.get(x.key); if (!r) { r = make(x); r.dataset.k = x.key; } r.item = x; upd(r, x); return r; });
    if (gel && list.children.length) { const garde = new Set(want); for (const c of [...list.children]) if (!garde.has(c)) c.remove(); for (const r of want) if (!r.isConnected) list.append(r); }
    else if (want.length !== list.children.length || want.some((r, i) => list.children[i] !== r)) list.replaceChildren(...want); }
  async function endAsk(g) {
    if (!await host.confirm(T('Forcer la fermeture de « {x} » ?', { x: g.name }) + '\n' + T('Ce qui n’est pas enregistré dans ce programme sera perdu.'))) return;
    try { const r = await neo.procEnd(g.pids); recent = []; toast(r.failed.length ? T('Fermé en partie : {n} refusé(s) par Windows (droits administrateur ?)', { n: r.failed.length }) : T('{x} est fermé', { x: g.name }), !!r.failed.length); } catch (e) { toast(String(e.message).replace(/^.*Error: /, ''), true); }
    progTick(); }
  const endByName = n => { const g = groups().find(x => x.name === n); return g ? endAsk(g) : toast(T('{x} est déjà fermé', { x: n })); };
  const vals = (r, x) => { const [c, m] = r.querySelectorAll('.v'); c.textContent = dec(x.cpu) + ' %'; c.classList.toggle('hot', x.cpu > 25); m.textContent = mo(x.mem); r.nom.textContent = x.name + (x.pids.length > 1 ? ' (' + x.pids.length + ')' : ''); };
  const progRow = (g, court) => { const r = el('div', 'pcRow smRow'), n = el('div', 'tn'); r.nom = el('span'); n.append(r.nom, el('small', '', g.title || g.path || '')); const why = !court && prWhy(g.name, g.path);
    if (why) { const w = el('small', 'why'); if (PR_TAG[why[0]]) w.append(el('span', 'prTag ' + why[0], T(PR_TAG[why[0]]))); w.append(T(why[1])); n.append(w); }
    r.append(icon(g.path), n, el('span', 'v'), el('span', 'v')); if (!court) { const x = btn(T('Fermer'), () => endAsk(r.item)); x.disabled = g.protected; x.title = g.protected ? T('Programme de Windows : le fermer pourrait bloquer le PC') : T('Forcer la fermeture'); r.append(x); } return r; };
  async function progTick() {
    clearTimeout(progT); if (!on() || !['resume', 'progs', 'plugs'].includes(cur)) return;
    progT = setTimeout(progTick, cur === 'resume' ? 3000 : 2000);
    if (cur === 'plugs') return plugDraw();
    try { procs = await neo.procList(); } catch (e) { pList.replaceChildren(el('div', 'hint', T('Lecture impossible : {e}', { e: e.message }))); return; }
    const vus = new Set(); for (const g of groups()) { vus.add(g.key); moy.set(g.key, moy.has(g.key) ? moy.get(g.key) * .7 + g.cpu * .3 : g.cpu); } for (const k of [...moy.keys()]) if (!vus.has(k)) moy.delete(k);
    progDraw(); }
  function progDraw() {
    const all = groups().filter(g => !/^(System Idle Process|Idle)$/i.test(g.name));
    if (cur === 'resume') return rows(t5L, [...all].sort((a, b) => b.moy - a.moy || b.mem - a.mem).slice(0, 5), g => progRow(g, true), vals);
    const q = filt.value.trim().toLowerCase(), hit = g => { const w = prWhy(g.name, g.path); return (!q || (g.name + ' ' + g.title + ' ' + (w ? T(w[1]) : '')).toLowerCase().includes(q)) && !(hideW.checked && /^win/.test(w?.[0] || '')); };
    for (const c of pList.querySelectorAll(':scope>.hint')) c.remove(); rows(pList, all.filter(hit).sort(tri).slice(0, 150), g => progRow(g), vals); if (!pList.children.length) pList.append(el('div', 'hint', T('Aucun programme ici.')));
    info.textContent = T('{n} processus', { n: procs.length }); if (counts.progs !== all.length) { counts.progs = all.length; drawNav(); } }
  async function plugDraw() {
    let u; try { u = await neo.pluginsUsage(); } catch (e) { xList.replaceChildren(el('div', 'hint', T('Lecture impossible : {e}', { e: e.message }))); return; }
    const L = [...u.shared.map((s, i) => ({ key: 'partage' + i, name: T('Plugins ouverts (processus partagé)'), sub: T('{n} plugins ensemble', { n: s.plugins }), running: true, cpu: s.cpu, mem: s.mem })), ...[...u.plugins].sort((a, b) => sort === 'cpu' ? b.cpu - a.cpu || b.running - a.running || b.mem - a.mem : tri(a, b)).map(p => ({ ...p, key: p.id,
      sub: [p.running ? p.where === 'principal' ? T('tourne dans NeoDex') : T('ouvert') : T('arrêté'), p.net.requests ? T('{n} téléchargés', { n: mo(p.net.bytes) }) : T('pas de réseau'), T('disque {n}', { n: mo(p.disk) })].join(' · ') }))];
    rows(xList, L, p => { const r = el('div', 'pcRow smRow'), n = el('div', 'tn'); n.append(p.name, el('small')); r.append(el('i'), n, el('span', 'v'), el('span', 'v')); if (p.id) r.append(btn(T('Arrêter'), async () => { try { await neo.pluginStop(p.id); toast(T('{x} est arrêté', { x: p.name })); } catch (e) { toast(e.message, true); } progTick(); })); else r.append(el('span')); return r; },
      (r, p) => { r.firstChild.className = 'pcDot' + (p.running ? ' on' : ''); r.querySelector('small').textContent = p.sub; const [c, m] = r.querySelectorAll('.v'); c.textContent = p.mem ? dec(p.cpu) + ' %' : p.shared ? T('partagé') : '—'; m.textContent = p.mem ? mo(p.mem) : p.shared ? T('partagé') : '—'; const b = r.querySelector('button'); if (b) { b.disabled = p.where !== 'cadre'; b.title = p.where === 'cadre' ? '' : p.running ? T('Il tourne dans NeoDex : désactive-le dans NeoStore pour l’arrêter') : T('Déjà arrêté'); } }); }

  // ---------- Au démarrage ----------
  const BOOT = [['all', T('Tous'), () => true], ['on', T('Activés'), i => i.enabled], ['off', T('Désactivés'), i => !i.enabled], ['admin', T('Pour tous les utilisateurs'), i => !i.editable]];
  const pB = PAGES.boot = page(), bList = el('div', 'pcList deux'); { const h = el('div', 'pcTop'); h.append(el('h1', 'smT', T('Au démarrage')), btn(T('Actualiser'), () => bootLoad(true))); pB.append(h, el('div', 'hint', T('Les programmes qui se lancent tout seuls avec Windows. En désactiver un ne le désinstalle pas ; le changement compte au prochain démarrage.')), bList); }
  bList.append(el('div', 'hint', T('Lecture…')));
  let bootAt = 0;
  async function bootLoad(force) { if (!force && cur !== 'boot' && Date.now() - bootAt < 60000) return; bootAt = Date.now(); try { bootList = await neo.startupList(); } catch (e) { bList.replaceChildren(el('div', 'hint', T('Lecture impossible : {e}', { e: e.message }))); return; } counts.boot = bootList.filter(i => i.enabled).length; drawNav(); if (cur === 'boot') bootDraw(); }
  function bootDraw() {
    if (!bootList) return; const L = bootList.filter(BOOT.find(b => b[0] === bootView)[2]);
    bList.replaceChildren(...(L.length ? [] : [el('div', 'hint', T('Aucun programme ici.'))]), ...L.sort((a, b) => b.editable - a.editable || a.name.localeCompare(b.name, 'fr')).map(it => {
      const r = el('div', 'smRow suRow' + (it.enabled ? '' : ' off')), n = el('div', 'tn'), sw = el('label', 'suSwitch'), cb = el('input', 'smSw'); n.append(it.name, el('small', '', T(it.label) + ' · ' + it.command)); n.title = it.name + ' · ' + it.command;
      cb.type = 'checkbox'; cb.checked = it.enabled; cb.disabled = !it.editable; cb.setAttribute('aria-label', it.name);
      cb.onchange = async () => { try { await neo.startupSet({ source: it.source, name: it.name, file: it.file, enabled: cb.checked }); toast(T(cb.checked ? '{x} se lancera avec Windows' : '{x} ne se lancera plus avec Windows', { x: it.name })); } catch (e) { cb.checked = !cb.checked; toast(T('Impossible : {e}', { e: String(e.message).replace(/^.*Error: /, '') }), true); } bootLoad(true); };
      sw.append(el('span', '', it.editable ? it.enabled ? T('Activé') : T('Désactivé') : T('Administrateur')), cb); sw.title = it.editable ? '' : T('Ce programme est lancé pour tous les utilisateurs : seul un administrateur peut le changer (Gestionnaire des tâches, onglet Démarrage).');
      r.append(icon(it.exe), n, sw); return r; })); }

  // ---------- Test de connexion ----------
  const pT = PAGES.test = page(), game = el('select', 'f'), tb = btn(T('Tester ma connexion'), () => testRun(), ' main'), path = el('div', 'pcPath'), verd = el('div', 'pcVerdict', T('Le test suit le trajet de ton PC jusqu’au serveur de jeu et dit où ça coince. Il dure une quinzaine de secondes.'));
  const gameI = el('div', 'hint'); game.onchange = () => { gameI.textContent = game.selectedOptions[0]?.dataset.info || ''; };
  game.title = T('Le serveur de jeu à tester'); { const h = el('div', 'pcTop'); h.append(el('h1', 'smT', T('Test de connexion')), game, tb); pT.append(h, gameI, path, verd, el('div', 'hint', T('Ping : le temps d’un aller-retour. Gigue : les à-coups. Perte : les messages jamais arrivés.'))); }
  const hop = (k, name) => { const d = el('div', 'pcHop'), c = el('canvas'); c.width = c.height = 16; const g = c.getContext('2d'), pal = { w: '#e8eefc', g: '#5a6a92', k: '#141b2e', c: getComputedStyle(lay).getPropertyValue('--pink').trim() || '#ff5ad9' }; HOPS[k].forEach((l, y) => [...l].forEach((p, x) => { if (pal[p]) { g.fillStyle = pal[p]; g.fillRect(x, y, 1, 1); } })); d.append(c, el('b', '', name), el('strong', '', ''), el('span', '', '')); return d; };
  const setHop = (d, v, sub, e) => { d.className = 'pcHop' + (e ? ' e-' + e : ''); d.children[2].textContent = v; d.children[3].textContent = sub; };
  const hops = { pc: hop('pc', T('Ce PC')), box: hop('box', T('Ta box')), dns: hop('dns', 'DNS'), net: hop('net', 'Internet'), jeu: hop('jeu', T('Serveur de jeu')) }; path.append(...Object.values(hops));
  let gamesOk = false; async function gameLoad() { if (gamesOk) return; try { const g = await main('net:games'); game.replaceChildren(...g.list.map(x => { const o = el('option', '', x.name); o.value = x.id; o.dataset.info = x.info ? x.name + ' : ' + T(x.info) + '.' : ''; return o; })); game.value = g.pick; gamesOk = true; game.onchange(); } catch (e) { verd.textContent = noMain(e); } }
  function testDraw(r) {
    const note = (x, good, mid) => !x ? ['—', T('introuvable'), ''] : x.loss === 100 ? [T('muet'), T('aucune réponse'), 'bad'] : [x.avg + ' ms', T('gigue {j} ms', { j: x.jitter }) + (x.loss ? ' · ' + T('perte {n} %', { n: x.loss }) : ''), x.loss > 0 || x.avg > mid ? 'bad' : x.avg > good ? 'mid' : 'ok'];
    setHop(hops.pc, '', '', 'ok'); setHop(hops.box, ...note(r.box, 5, 20)); setHop(hops.dns, r.dns == null ? T('en panne') : r.dns + ' ms', T('trouver un site'), r.dns == null ? 'bad' : r.dns > 150 ? 'mid' : 'ok'); setHop(hops.net, ...note(r.net, 30, 70)); setHop(hops.jeu, ...note(r.game, 35, 70)); hops.jeu.children[1].textContent = r.gameName; hops.box.title = r.gw; hops.jeu.title = r.gameIp;
    const bad = !r.box || r.box.loss ? T('Ta box répond mal : vérifie le câble ou le Wi-Fi de ce PC.') : r.net.loss === 100 ? T('Ta box répond mais Internet non : le problème vient de la box ou de ton opérateur.') : r.dns == null ? T('Internet marche mais le DNS non : les sites ne s’ouvriront pas.')
      : r.net.loss || r.net.jitter > 15 ? T('Internet perd des messages ou répond par à-coups : appels et jeux vont saccader.') : r.game && (r.game.loss || r.game.jitter > 15) ? T('Connexion instable vers {x} : attends-toi à du lag.', { x: r.gameName }) : r.box.avg > 20 ? T('Le Wi-Fi est lent entre ce PC et la box : un câble ferait mieux.') : '';
    verd.textContent = bad || T('Tout va bien.') + (r.game && !r.game.loss ? ' ' + T('Vers {x}, un aller-retour prend {n} ms.', { x: r.gameName, n: r.game.avg }) : ''); verd.className = 'pcVerdict e-' + (bad ? 'bad' : 'ok'); }
  async function testRun() {
    tb.disabled = true; path.classList.add('run'); verd.className = 'pcVerdict'; verd.textContent = T('Test en cours, une quinzaine de secondes…'); for (const h of Object.values(hops)) setHop(h, '', '', '');
    try { testDraw(await main('net:test', game.value)); } catch (e) { verd.textContent = T('Test impossible : {e}', { e: noMain(e) }); } tb.disabled = false; path.classList.remove('run'); }

  // ---------- Coupures ----------
  const pC = PAGES.cuts = page(), onB = el('input', 'smSw'), live = el('div', 'pcVerdict'), per = el('select', 'f'), cStats = el('div', 'pcCards quatre'), fr = el('div', 'pcFr'), frL = el('div', 'pcFrL'), cList = el('div', 'pcList');
  const durTxt = ms => { const s = Math.round(ms / 1000), m = Math.round(s / 60), h = Math.floor(s / 3600), d = Math.floor(s / 86400); return s < 60 ? s + ' s' : s < 3600 ? m + ' min' : s < 86400 ? T('{h} h {m}', { h, m: String(Math.floor(s % 3600 / 60)).padStart(2, '0') }) : T('{d} j {h} h', { d, h: Math.floor(s % 86400 / 3600) }); };
  const availTxt = p => p == null ? '—' : dec(p, p >= 99 && p < 100 ? 2 : p === 100 ? 0 : 1) + ' %', when = t => new Date(t).toLocaleString(EN ? 'en-GB' : 'fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }), kindTxt = k => k === 'box' ? T('la box ne répondait pas (box, câble ou Wi-Fi de ce PC)') : T('Internet coupé alors que la box répondait (côté opérateur)');
  onB.type = 'checkbox'; for (const [v, t] of [['1', T('24 heures')], ['7', T('7 jours')], ['30', T('30 jours')], ['90', T('90 jours')]]) { const o = el('option', '', t); o.value = v; per.append(o); } per.value = '7'; per.title = T('La période du relevé'); per.onchange = () => cutDraw();
  const copyB = btn(T('Copier le relevé'), async () => { try { await main('wifi:copy', cutReport()); toast(T('Relevé copié : colle-le dans ton message à l’opérateur')); } catch (e) { toast(noMain(e), true); } }), csvB = btn(T('Tableur (CSV)'), () => cutCsv()), clrB = btn(T('Effacer'), async () => { if (!await host.confirm(T('Effacer tout l’historique des coupures ?'))) return; try { cut = await main('cut:clear'); cutDraw(); } catch (e) { toast(noMain(e), true); } });
  { const h = el('div', 'pcTop'), l = el('label', 'pcOn'); l.append(onB, T('Surveiller')); h.append(el('h1', 'smT', T('Coupures')), l, per); const f = el('div', 'pcHead'); f.append(copyB, csvB, clrB); pC.append(h, live, cStats, fr, frL, f, cList, el('div', 'hint', T('NeoDex vérifie ta box et Internet toutes les 10 secondes tant qu’il est ouvert, même réduit. Une coupure est notée après 20 secondes sans réponse ; le PC en veille ou NeoDex fermé ne comptent pas.'))); }
  const range = () => { const to = Date.now(); return [to - +per.value * 864e5, to]; };
  function cutDraw(d = cut) {
    if (!d) return; cut = d; onB.checked = d.on; live.className = 'pcVerdict' + (d.open ? ' e-bad' : d.on && d.state === 'ok' ? ' e-ok' : d.on ? ' e-mid' : '');
    live.textContent = !d.on ? T('La surveillance est arrêtée. Coche « Surveiller » pour noter chaque coupure.') : d.open ? T('Coupure en cours depuis {t} : {k}.', { t: durTxt(Date.now() - d.open.from), k: kindTxt(d.open.kind) }) : d.state === 'ok' ? T('Surveillance en cours : tout répond.') : d.state === 'doubt' ? T('Une vérification a échoué, on revérifie…') : d.state === 'wake' ? T('Retour de veille, le réseau se reconnecte…') : T('Surveillance en cours…');
    const [from, to] = range(), r = cutSum(d, from, to), nb = r.cuts.filter(c => c.kind === 'box').length, n = r.cuts.length, st = (t, v, s, e) => { const c = el('div', 'pcCard' + (e ? ' e-' + e : '')); c.append(el('small', '', t), el('strong', '', v), el('em', '', s)); return c; };
    cStats.replaceChildren(st(T('Coupures'), String(n), n ? T('{a} côté box, {b} côté opérateur', { a: nb, b: n - nb }) : T('aucune'), n ? 'bad' : r.watched ? 'ok' : ''), st(T('Temps coupé'), r.down ? durTxt(r.down) : '0', n ? T('la plus longue : {t}', { t: durTxt(Math.max(...r.cuts.map(c => c.to - c.from))) }) : T('en tout'), r.down ? 'bad' : ''), st(T('Disponible'), availTxt(r.avail), T('du temps surveillé'), r.avail == null ? '' : r.avail >= 99.9 ? 'ok' : r.avail >= 99 ? 'mid' : 'bad'), st(T('Surveillé'), r.watched ? durTxt(r.watched) : '0', T('sur {p}', { p: per.selectedOptions[0].textContent })));
    const pos = (a, b) => 'left:' + 100 * (Math.max(a, from) - from) / (to - from) + '%;width:' + 100 * clip(a, b, from, to) / (to - from) + '%', seg = (cls, a, b, t) => { const i = el('i', cls); i.style.cssText = pos(a, b); i.title = t; return i; };
    fr.replaceChildren(...d.spans.filter(x => x[1] > from).map(([a, b]) => seg('w', a, b, when(a) + ' → ' + when(b))), ...r.cuts.map(c => seg(c.kind, c.from, c.to, when(c.from) + ' · ' + durTxt(c.to - c.from) + ' · ' + kindTxt(c.kind))));
    const leg = el('span'); for (const [c, t] of [['#2c7a50', T('surveillé')], ['var(--bad)', T('côté opérateur')], ['#ff9a3a', T('box ou Wi-Fi')]]) { const b = el('b'); b.style.background = c; leg.append(b, t); } frL.replaceChildren(el('span', '', when(from)), leg, el('span', '', T('maintenant')));
    cList.replaceChildren(...(n ? r.cuts.slice().reverse().slice(0, 100).map(c => { const w = el('div', 'pcCut ' + c.kind); w.append(el('span', '', when(c.from) + ' → ' + (c.now ? T('en cours') : new Date(c.to).toLocaleTimeString(EN ? 'en-GB' : 'fr-FR'))), el('b', '', durTxt(c.to - c.from)), el('span', '', kindTxt(c.kind))); return w; }) : [el('div', 'hint', r.watched ? T('Aucune coupure sur cette période.') : T('Rien de surveillé sur cette période.'))]));
    copyB.disabled = csvB.disabled = !r.watched; if (counts.cuts !== (n || '')) { counts.cuts = n || ''; drawNav(); } }
  function cutReport() {  // le relevé en texte simple, pour un message à l'opérateur
    const [from, to] = range(), r = cutSum(cut, from, to), first = cut.spans.find(x => x[1] > from);
    return [T('Coupures de ma connexion Internet (relevé automatique, une vérification toutes les 10 secondes)'), T('Période : {a} → {b} · temps surveillé : {t}', { a: when(first ? Math.max(first[0], from) : from), b: when(to), t: durTxt(r.watched) }), T('Coupures : {n} · durée totale : {t} · connexion disponible {p} du temps surveillé', { n: r.cuts.length, t: durTxt(r.down), p: availTxt(r.avail) }), '', ...r.cuts.map(c => '- ' + when(c.from) + ' → ' + (c.now ? T('en cours') : when(c.to)) + ' (' + durTxt(c.to - c.from) + ') : ' + kindTxt(c.kind))].join('\n'); }
  async function cutCsv() { const [from, to] = range(), r = cutSum(cut, from, to), q = v => '"' + String(v).replace(/"/g, '""') + '"', csv = [[T('début'), T('fin'), T('durée (secondes)'), T('cause')], ...r.cuts.map(c => [when(c.from), c.now ? T('en cours') : when(c.to), Math.round((c.to - c.from) / 1000), kindTxt(c.kind)])].map(l => l.map(q).join(';')).join('\r\n');
    try { const f = await main('cut:save', csv, 'coupures-' + new Date().toISOString().slice(0, 10) + '.csv'); if (f) toast(T('Enregistré : {f}', { f })); } catch (e) { toast(noMain(e), true); } }
  onB.onchange = async () => { try { cutDraw(await main('cut:watch', onB.checked)); } catch (e) { onB.checked = !onB.checked; toast(noMain(e), true); } };
  ctx.neo.onPluginMain?.(e => { if (e.id === ID && e.name === 'cut') { cut = e.data; if (cur === 'cuts' && on()) cutDraw(); } });
  const cutLoad = () => main('cut:state').then(cutDraw, e => { live.textContent = noMain(e); });

  // ---------- Wi-Fi enregistrés ----------
  const pW = PAGES.wifi = page(), wI = el('div', 'hint'), wL = el('div', 'pcList deux'); pW.append(el('h1', 'smT', T('Wi-Fi enregistrés')), wI, wL);
  const hideKeys = () => { for (const r of wL.children) if (r.cache) r.cache(); };  // un mot de passe affiché ne reste pas à l'écran
  async function wifiLoad() {
    if (!wL.children.length) wI.textContent = T('Lecture…');
    try { const L = await main('wifi:list'); wI.textContent = L.length ? T('Les réseaux que ce PC connaît. Un mot de passe n’est lu que quand tu cliques sur « Afficher ».') : T('Aucun réseau Wi-Fi enregistré sur ce PC.');
      wL.replaceChildren(...L.map(n => { const r = el('div', 'smRow wiRow'), t = el('div', 'tn'), code = el('code'), open = !n.auth || /open/i.test(n.auth); t.append(n.name, el('small', '', open ? T('ouvert, sans mot de passe') : n.auth.replace('WPA3SAE', 'WPA3').replace('WPA2PSK', 'WPA2')), code); r.append(t); if (open) return r;
        let key = null; const get = async () => key ??= await main('wifi:key', n.name), show = btn(T('Afficher'), async () => { if (code.textContent) return r.cache(); try { const k = await get(); if (cur !== 'wifi') return r.cache(); code.textContent = k || T('(pas de mot de passe)'); show.textContent = T('Masquer'); } catch (e) { toast(noMain(e), true); } });
        r.cache = () => { code.textContent = ''; key = null; show.textContent = T('Afficher'); }; r.append(show, btn(T('Copier'), async () => { try { const k = await get(); if (!k) return toast(T('Pas de mot de passe'), true); await main('wifi:copy', k); toast(T('Mot de passe copié')); } catch (e) { toast(noMain(e), true); } })); return r; }));
    } catch (e) { wI.textContent = T('Lecture impossible : {e}', { e: noMain(e) }); } }

  body.append(...Object.values(PAGES)); go('resume');
  view.__pc = { go, dessin: caseDraw, constats, prWhy, cutDraw, cutReport, testDraw, demo: (d, L) => { demo = d; if (L && S) resumeDraw(L); }, cur: () => cur, hist };  // pour l'auto-test et les captures
  ctx.onOpen(() => { go(cur); cutLoad(); }); ctx.onClose(() => { hideKeys(); }); cutLoad();
}
