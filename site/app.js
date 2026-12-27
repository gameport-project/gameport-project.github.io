"use strict";

/* The texts, in the two languages. Everything is written for any device and in a general form, without speaking to the reader. */
const TEXTS = {
  en: {
    title: "Android versions of Steam games",
    lead: "Every Steam game that has an Android version, and what players report for each kind of device. The reports come from the players of GamePort, one answer for each player and game.",
    pageTitle: "GamePort: play your Steam games on Quest, Pico and Android",
    pageDescription: "GamePort is a free, open-source app that brings the Android versions of your Steam games to Meta Quest, Pico, other standalone VR headsets, Android phones and tablets. See which Steam games run on which device.",
    heroTitle: "Your Steam games, on Quest, Pico and any Android device.",
    heroLead: "GamePort is a free, open-source app that signs in to a Steam account, shows the Android versions of the games owned (or shared by the Steam family), and takes care of the rest: download, install, launch. Saves follow through Steam Cloud, and play time counts on the account.",
    heroGet: "Get GamePort", heroSee: "See the games", heroDiscord: "Join the Discord",
    features: [
      ["A store for the Android versions", "Every Steam game that has an Android version, with its price, its price history and a plain verdict, in the currency of the account."],
      ["Compatibility, reported by players", "Players say whether each game works on their kind of device. The table below shows it game by game."],
      ["One tap to install", "GamePort downloads the game, prepares it so it runs on the device, and installs it. Saves and play time stay with the Steam account."],
    ],
    worksOn: "Meta Quest, Pico, other Android headsets that run OpenXR games, and Android phones and tablets for the games that are not VR.",
    sectionTitle: "Compatibility, game by game",
    onlineNote: "Multiplayer works in several games.",
    onlineNoteMore: "A few rare games will not work, because of an APK protection or another block. The reports below say what players found for each game.",
    deviceLabel: "Device", compatLabel: "Reports",
    types: { demo: "Demo", beta: "Beta", application: "App" },
    latestTitle: "Latest additions", latestLead: "The latest Android versions the catalog has seen.", prev: "Previous", next: "Next",
    adultLabel: "Adult content", adult: { all: "Adult: all", only: "Adult only", hidden: "No adult" },
    channelsLabel: "Test channels", channels: { all: "All versions", test: "With a test channel", only: "Only on a test channel" },
    testOnlyTag: "Test only", channelsTitle: "Android versions on Steam", channelOnlyBadge: "Android only on a test channel",
    channelsIntro: "The Android version is on the public channel and on the test channels below. A test version can be unfinished. GamePort lets you pick the channel from the game's page.",
    channelOnlyIntro: "The Android version is not on the public channel, only on the test channels below. A test version can be unfinished. GamePort lets you pick the channel from the game's page.",
    channelName: "Channel", channelAndroid: "Android version", publicChannel: "Public (the normal version)", testSuffix: "test", availableLabel: "Available", noAndroidPublic: "No Android version",
    sinceDay: "since", updatedDay: "updated",
    demo: "Demo", fullGameGp: "Full game on GamePort", fullGameSteam: "Full game on Steam", demoGp: "Demo on GamePort", demoSteam: "Demo on Steam", demoOf: "Demo of", hasDemo: "A demo is available", tryDemo: "Try the demo",
    search: "Search games", all: "All", vr: "VR", flat: "Flat",
    devices: { all: "All devices", quest: "Quest", pico: "Pico", samsung: "Samsung", phone: "Phone", tablet: "Tablet", other: "Other" },
    compat: { all: "Any report", works: "Works", issues: "Problems", none: "No report" },
    sort: "Sort", sorts: { reports: "Reports first", votes: "Most votes", name: "Name", rating: "Steam rating", recent: "Newest" },
    shown: (n, total) => (n === total ? `${total} game${total === 1 ? "" : "s"}` : `${n} of ${total} game${total === 1 ? "" : "s"}`),
    empty: "No game matches.", soon: "Soon", back: "All games",
    compatEmpty: {
      title: "No report yet for this device",
      text: "Compatibility comes from the reports that players send after a game. An empty list does not mean that the games are incompatible, only that none has been reported yet.",
      hidden: n => `${n} game${n === 1 ? "" : "s"} with no report for this device ${n === 1 ? "is" : "are"} not listed.`,
      allReported: "Every game with these filters already has a report, but none of the kind asked for.",
      showNone: "Show the games with no report", remove: "Remove the filter",
    },
    levels: { works: "Works", offline: "Works offline only", mixed: "Mixed reports", fails: "Problems reported", incompatible: "Incompatible", none: "No report yet" },
    onlyOn: "only on",
    headsUp: "To know",
    reports: "What players report", reportsNone: "No player has said anything about this game yet.",
    unreliable: "Few answers so far: the result may not be reliable.",
    countNames: { works: "Works", controls: "Works, but not the controls", offline: "Offline only", fails: "Does not work" },
    fixed: (day, version) => version ? `Fixed in ${version}` : `Fixed on ${day}`,
    trend: t => (t.dir === "up" ? `Works better since ${t.since}` : `Works less well since ${t.since}`),
    stale: (t, name) => `${t.old} of ${t.total} negative votes on ${name} predate ${t.since}, maybe out of date.`,
    recapVerb: { works: "Works on", offline: "Works offline only on", mixed: "Mixed reports on", fails: "Problems reported on", incompatible: "Incompatible on" },
    toConfirm: "to be confirmed", toConfirmWord: "To be confirmed", seeDetails: "See the details", hideDetails: "Collapse", controlsHint: "Controls problems can often be fixed in the controller options of the GamePort app: the buttons of each game can be remapped there.", controlsOf: n => (n === 1 ? "1 player reports wrong controls" : `${n} players report wrong controls`), ofTotal: (n, total) => `${n} of ${total} say it works`, fewAnswers: n => (n === 1 ? "1 answer, to be confirmed" : `${n} answers, to be confirmed`), and: " and ",
    turn: t => turnWords(t, `Broke in ${t.brokeIn}`, `Fixed in ${t.fixedIn}`, `still works in ${t.stillIn}`),
    issuesTitle: "Problems reported by users:",
    unknownModel: "Device not specified", moreModels: n => `${n} more`,
    perf: {
      title: "Performance", good: "Runs well on", mid: "Some drops on", bad: "Frequent drops on", unknown: "Device not named",
      state: { good: "Smooth", mid: "Some drops", bad: "Frequent drops" }, at: hz => `${hz} Hz`, other: "Other devices",
      size: { default: "default", forced: "tool such as QGO" }, percent: p => `${p}%`,
      sharpening: { on: "sharpening on", low: "sharpening low", medium: "sharpening medium", high: "sharpening high" },
      lowest: v => ["slowest tenth", `${v} fps`], runs: n => (n === 1 ? "1 run" : `${n} runs`), and: " and ",
      note: "One line for each combination of settings the players ran. Slowest tenth: frames per second during the slowest tenth of the time, what the verdict is judged on. Tool such as QGO: the picture size was set by an app or a setting of the device. From players who chose to send it.",
    },
    problemsTitle: "What can go wrong",
    issueLabels: { no_image: "nothing shows", flat_window: "flat window instead of VR", closes: "closes by itself", stuck_loading: "stuck on loading", no_controls: "controls missing or wrong", no_sound: "no sound", no_online: "cannot play online", slow: "slow or stuttering", no_passthrough: "no passthrough", visual: "broken image or colors", other: "other problems" },
    about: "About this game", rating: p => `${p}% of Steam reviews positive`, reviews: n => `${n.toLocaleString("en")} reviews`,
    release: "Released", developer: "Developer", frame: "Steam Frame", deck: "Steam Deck",
    verdicts: { verified: "verified", playable: "playable", unsupported: "unsupported", unknown: "unknown" },
    steam: "Open on Steam", notYet: "The Android version is not published yet.",
    gone: { store: "This game is no longer on the Steam store.", android: "The Android version of this game is no longer available on Steam.", both: "This game is no longer on the Steam store, and its Android version is no longer available.", unknown: "This game is no longer fully available on Steam." },
    howTitle: "How to read this", how: "A game is said to work when three quarters of the players of the same kind of device could play it. With only a few answers (under 3), the result may not be reliable. Offline only means that most of them could play only without the network. Prices and installs are in the app.",
    notFound: "This game is not in the catalog.",
    foot: "GamePort is an independent community project, not made by or affiliated with Valve, Meta or Pico. The list comes from a public catalog and is refreshed every few hours.",
  },
  fr: {
    title: "Les versions Android des jeux Steam",
    lead: "Tous les jeux Steam qui ont une version Android, et ce que les joueurs rapportent pour chaque type d'appareil. Les rapports viennent des joueurs de GamePort, une réponse par joueur et par jeu.",
    pageTitle: "GamePort : jouer à ses jeux Steam sur Quest, Pico et Android",
    pageDescription: "GamePort est une application gratuite et open source qui apporte les versions Android de vos jeux Steam sur Meta Quest, Pico, d'autres casques VR autonomes, téléphones et tablettes Android. Voir quels jeux Steam fonctionnent sur quel appareil.",
    heroTitle: "Les jeux Steam, sur Quest, Pico et tout appareil Android.",
    heroLead: "GamePort est une application gratuite et open source qui se connecte à un compte Steam, montre les versions Android des jeux possédés (ou partagés par la famille Steam), et s'occupe du reste : téléchargement, installation, lancement. Les sauvegardes suivent grâce à Steam Cloud, et le temps de jeu compte sur le compte.",
    heroGet: "Obtenir GamePort", heroSee: "Voir les jeux", heroDiscord: "Rejoindre le Discord",
    features: [
      ["Un store pour les versions Android", "Tous les jeux Steam qui ont une version Android, avec leur prix, l'historique de ce prix et un verdict simple, dans la monnaie du compte."],
      ["La compatibilité, rapportée par les joueurs", "Les joueurs disent si chaque jeu fonctionne sur leur type d'appareil. Le tableau ci-dessous le montre jeu par jeu."],
      ["Un geste pour installer", "GamePort télécharge le jeu, le prépare pour qu'il tourne sur l'appareil, et l'installe. Les sauvegardes et le temps de jeu restent avec le compte Steam."],
    ],
    worksOn: "Meta Quest, Pico, les autres casques Android qui font tourner des jeux OpenXR, et les téléphones et tablettes Android pour les jeux qui ne sont pas en VR.",
    sectionTitle: "La compatibilité, jeu par jeu",
    onlineNote: "Le multijoueur fonctionne dans plusieurs jeux.",
    onlineNoteMore: "Quelques rares jeux ne fonctionneront pas, à cause d'une protection de l'APK ou d'un autre blocage. Les rapports indiquent ce que les joueurs ont constaté pour chaque jeu.",
    deviceLabel: "Appareil", compatLabel: "Rapports",
    types: { demo: "Démo", beta: "Bêta", application: "Appli" },
    latestTitle: "Derniers ajouts", latestLead: "Les dernières versions Android vues par le catalogue.", prev: "Précédent", next: "Suivant",
    adultLabel: "Contenu pour adultes", adult: { all: "Tous publics et adultes", only: "Réservé aux adultes", hidden: "Tous publics" },
    channelsLabel: "Canaux de test", channels: { all: "Toutes les versions", test: "Avec un canal de test", only: "Seulement sur un canal de test" },
    testOnlyTag: "Test seulement", channelsTitle: "Versions Android sur Steam", channelOnlyBadge: "Android seulement sur un canal de test",
    channelsIntro: "La version Android est sur le canal public et sur les canaux de test ci-dessous. Une version de test peut être inachevée. GamePort permet de choisir le canal depuis la page du jeu.",
    channelOnlyIntro: "La version Android n'est pas sur le canal public, seulement sur les canaux de test ci-dessous. Une version de test peut être inachevée. GamePort permet de choisir le canal depuis la page du jeu.",
    channelName: "Canal", channelAndroid: "Version Android", publicChannel: "Public (la version normale)", testSuffix: "test", availableLabel: "Disponible", noAndroidPublic: "Pas de version Android",
    sinceDay: "depuis le", updatedDay: "mise à jour le",
    demo: "Démo", fullGameGp: "Jeu complet sur GamePort", fullGameSteam: "Jeu complet sur Steam", demoGp: "Démo sur GamePort", demoSteam: "Démo sur Steam", demoOf: "Démo de", hasDemo: "Une démo est disponible", tryDemo: "Essayer la démo",
    search: "Rechercher un jeu", all: "Tous", vr: "VR", flat: "Plat",
    devices: { all: "Tous les appareils", quest: "Quest", pico: "Pico", samsung: "Samsung", phone: "Téléphone", tablet: "Tablette", other: "Autre" },
    compat: { all: "Tout rapport", works: "Fonctionne", issues: "Problèmes", none: "Sans rapport" },
    sort: "Tri", sorts: { reports: "Rapports d'abord", votes: "Plus de votes", name: "Nom", rating: "Note Steam", recent: "Récents" },
    shown: (n, total) => (n === total ? `${total} jeu${total > 1 ? "x" : ""}` : `${n} jeu${n > 1 ? "x" : ""} sur ${total}`),
    empty: "Aucun jeu ne correspond.", soon: "Bientôt", back: "Tous les jeux",
    compatEmpty: {
      title: "Aucun retour pour cet appareil",
      text: "La compatibilité repose sur les retours que les joueurs envoient après une partie. Une liste vide ne veut pas dire que les jeux sont incompatibles, seulement qu'aucun n'a encore reçu de retour.",
      hidden: n => `${n} jeu${n > 1 ? "x" : ""} sans retour pour cet appareil ${n > 1 ? "ne sont pas listés" : "n'est pas listé"}.`,
      allReported: "Tous les jeux de ces filtres ont déjà un retour, mais aucun du type demandé.",
      showNone: "Afficher les jeux sans retour", remove: "Retirer le filtre",
    },
    levels: { works: "Fonctionne", offline: "Fonctionne hors ligne seulement", mixed: "Avis partagés", fails: "Problèmes signalés", incompatible: "Incompatible", none: "Pas encore de rapport" },
    onlyOn: "seulement sur",
    headsUp: "À savoir",
    reports: "Ce que rapportent les joueurs", reportsNone: "Aucun joueur n'a encore donné son avis sur ce jeu.",
    unreliable: "Peu de réponses pour l'instant : le résultat peut ne pas être fiable.",
    countNames: { works: "Fonctionne", controls: "Fonctionne, mais pas les contrôles", offline: "Hors ligne seulement", fails: "Ne fonctionne pas" },
    fixed: (day, version) => version ? `Réglé en ${version}` : `Réglé le ${day}`,
    trend: t => (t.dir === "up" ? `Fonctionne mieux depuis ${t.since}` : `Fonctionne moins bien depuis ${t.since}`),
    stale: (t, name) => `${t.old} votes négatifs sur ${name} sur ${t.total} datent d'avant la version ${t.since}, peut-être périmés.`,
    recapVerb: { works: "Fonctionne sur", offline: "Fonctionne hors ligne seulement sur", mixed: "Avis partagés sur", fails: "Problèmes signalés sur", incompatible: "Incompatible sur" },
    toConfirm: "à confirmer", toConfirmWord: "À confirmer", seeDetails: "Voir le détail", hideDetails: "Replier", controlsHint: "Les problèmes de commandes peuvent souvent se régler dans les options de manette de l'application GamePort : les boutons de chaque jeu y sont réassignables.", controlsOf: n => (n === 1 ? "1 joueur remonte des contrôles faux" : `${n} joueurs remontent des contrôles faux`), ofTotal: (n, total) => `${n} sur ${total} disent que ça marche`, fewAnswers: n => (n === 1 ? "1 réponse, à confirmer" : `${n} réponses, à confirmer`), and: " et ",
    turn: t => turnWords(t, `Régression en ${t.brokeIn}`, `Réglé en ${t.fixedIn}`, `fonctionne encore en ${t.stillIn}`),
    issuesTitle: "Problèmes remontés par les utilisateurs :",
    unknownModel: "Appareil non précisé", moreModels: n => `${n} autres`,
    perf: {
      title: "Performances", good: "Tourne bien sur", mid: "Quelques chutes sur", bad: "Chutes fréquentes sur", unknown: "Device not named",
      state: { good: "Fluide", mid: "Quelques chutes", bad: "Chutes fréquentes" }, at: hz => `${hz} Hz`, other: "Autres appareils",
      size: { default: "défaut", forced: "outil type QGO" }, percent: p => `${p} %`,
      sharpening: { on: "netteté active", low: "netteté faible", medium: "netteté moyenne", high: "netteté forte" },
      lowest: v => ["10 % les plus lents", `${v} fps`], runs: n => (n === 1 ? "1 partie" : `${n} parties`), and: " et ",
      note: "Une ligne par combinaison de réglages que les joueurs ont utilisée. 10 % les plus lents : images par seconde pendant le dixième du temps le plus lent. Outil type QGO : la taille de l'image a été imposée par une application ou un réglage de l'appareil. D'après les joueurs qui ont choisi de l'envoyer.",
    },
    problemsTitle: "Ce qui peut mal tourner",
    issueLabels: { no_image: "rien ne s'affiche", flat_window: "fenêtre plate au lieu de la VR", closes: "se ferme tout seul", stuck_loading: "bloqué au chargement", no_controls: "commandes absentes ou fausses", no_sound: "pas de son", no_online: "impossible de jouer en ligne", slow: "lent ou saccadé", no_passthrough: "pas de transparence", visual: "image cassée ou couleurs fausses", other: "problèmes non référencés" },
    about: "À propos de ce jeu", rating: p => `${p} % d'avis positifs sur Steam`, reviews: n => `${n.toLocaleString("fr")} avis`,
    release: "Sortie", developer: "Développeur", frame: "Steam Frame", deck: "Steam Deck",
    verdicts: { verified: "vérifié", playable: "jouable", unsupported: "non pris en charge", unknown: "inconnu" },
    steam: "Ouvrir sur Steam", notYet: "La version Android n'est pas encore publiée.",
    gone: { store: "Ce jeu n'est plus sur la boutique Steam.", android: "La version Android de ce jeu n'est plus disponible sur Steam.", both: "Ce jeu n'est plus sur la boutique Steam, et sa version Android n'est plus disponible.", unknown: "Ce jeu n'est plus entièrement disponible sur Steam." },
    howTitle: "Comment lire ces rapports", how: "Un jeu est dit fonctionnel quand les trois quarts des joueurs du même type d'appareil ont pu y jouer. Avec seulement quelques réponses (moins de 3), le résultat peut ne pas être fiable. Hors ligne seulement veut dire que la plupart n'ont pu jouer que sans le réseau. Les prix et les installations sont dans l'application.",
    notFound: "Ce jeu n'est pas dans le catalogue.",
    foot: "GamePort est un projet communautaire indépendant, non conçu par Valve, Meta ou Pico ni affilié à eux. La liste vient d'un catalogue public et se met à jour toutes les quelques heures.",
  },
};

const DEVICES = ["all", "quest", "pico", "samsung", "phone", "tablet", "other"];
const MIN_PLAYERS = 3;
/* The catalog marks an app adult from all its tags, its age and Steam's content descriptors (a demo with no tags included). The store tags of nudity and sexual content
   (Nudity, Sexual Content, NSFW, Hentai) still count for a catalog file that has no mark yet. */
const ADULT_TAGS = new Set([6650, 12095, 24904, 9130]);
const isAdult = g => g.adult === true || (g.tags || []).some(t => ADULT_TAGS.has(t));
/** Whether the audience filter keeps this app: every list of the site goes through it, the latest additions included. */
const adultAllowed = g => state.adult === "only" ? isAdult(g) : state.adult === "hidden" ? !isAdult(g) : true;
const WORKS_SHARE = 0.75;
const FAILS_SHARE = 0.25;

const ICONS = {
  works: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16 9.5"/></svg>',
  offline: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18"/><path d="M5 12.6a10 10 0 0 1 3.1-2M10.7 6.1A14 14 0 0 1 22 9.3M2 9.3a14 14 0 0 1 3-1.9M8.5 16a5 5 0 0 1 4.2-1.3M12 20h.01"/></svg>',
  mixed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8 12h8"/></svg>',
  fails: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/></svg>',
  exclaim: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M12 6.5v7"/><path d="M12 17.4h.01"/></svg>',
  none: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9" stroke-dasharray="3 3"/></svg>',
};

const STEAMDB_ICON = '<svg class="st" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>';

const GAMEPORT_ICON = '<svg class="gp" viewBox="96 96 320 320" fill="none" stroke="currentColor" aria-hidden="true"><path d="M348.2,173 A124,124 0 1 0 380,256 L272,256" stroke-width="48" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(-12)" d="M206,214 L206,298 Q206,312 218,305 L284,263 Q294,256 284,249 L218,207 Q206,200 206,214 Z" fill="currentColor" stroke-width="8" stroke-linejoin="round"/></svg>';

const STEAM_ICON = '<svg class="st" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z"/></svg>';

const DISCORD_ICON = '<svg class="dc" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg>';

const state = { lang: "en", games: [], byId: new Map(), summary: new Map(), performance: new Map(), incompatible: new Map(), reasons: {}, type: "all", device: "all", compat: "all", adult: "hidden", channels: "all", sort: "reports", query: "", level: null };

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const t = () => TEXTS[state.lang];

/* A date as the visitor's browser writes it (day, month and year in the order of their region). */
function formatDay(iso) {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  try { return d.toLocaleDateString(navigator.language || state.lang, { dateStyle: "medium", timeZone: "UTC" }); } catch (_) { return iso; }
}

/* The same rule as the app: one answer is a verdict, flagged as possibly unreliable under 3; a game that works offline works for this count. */
function verdict(counts) {
  if (!counts) return null;
  const total = counts.works + counts.offlineOnly + counts.fails;
  if (total === 0) return null;
  const positive = counts.works + counts.offlineOnly;
  const share = positive / total;
  let level;
  if (share >= WORKS_SHARE) level = counts.offlineOnly * 2 >= positive ? "offline" : "works";
  else if (share <= FAILS_SHARE) level = "fails";
  else level = "mixed";
  return { level, total, unreliable: total < MIN_PLAYERS, ...counts };
}

/** What players ticked as going wrong, most reported first: for the game, or for one kind of device. */
function issuesFor(appId, device) {
  const game = state.summary.get(appId);
  const counts = device === "all" ? game?.issues : game?.devices?.[device]?.issues;
  return Object.entries(counts ?? {}).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

/** The devices that answered for one kind of device: their name (or the raw model), their counts and the problems ticked, the most answers first. */
/** Versions of GamePort as numbers (0.9.10 after 0.9.9); a test build (0.9.2-alpha.3) before its release. Negative when [a] is older than [b]. */
function compareVersions(a, b) {
  const parse = v => { const m = /^(\d+)\.(\d+)\.(\d+)(?:-alpha\.(\d+))?$/.exec(String(v)); return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? Infinity : +m[4]] : null; };
  const x = parse(a), y = parse(b);
  if (!x || !y) return 0;
  for (let i = 0; i < 4; i++) if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1;
  return 0;
}

/** The turn of a game for a kind of device in a few words: it broke (after the fix, or without one), or it was fixed and maybe still works in a newer version. */
function turnWords(t, broke, fixed, still) {
  if (t.brokeIn && (!t.fixedIn || compareVersions(t.brokeIn, t.fixedIn) > 0)) return broke;
  if (!t.fixedIn) return "";
  return t.stillIn ? `${fixed} \u00b7 ${still}` : fixed;
}

function modelsFor(appId, device) {
  const kind = state.summary.get(appId)?.devices?.[device];
  const found = new Map();
  for (const [model, c] of Object.entries(kind?.models ?? {})) {
    const label = c.name ?? model;
    const entry = found.get(label) ?? { label, works: 0, offlineOnly: 0, fails: 0, worksControls: 0 };
    entry.works += c.works; entry.offlineOnly += c.offlineOnly; entry.fails += c.fails; entry.worksControls += c.worksControls ?? 0;
    found.set(label, entry);
  }
  const total = e => e.works + e.offlineOnly + e.fails;
  const rows = [...found.values()].sort((a, b) => total(b) - total(a) || a.label.localeCompare(b.label));
  // The answers that came without a model (an older version of the app) are what is left of the totals of this kind of device: shown as one line, so the lines add up.
  if (kind) {
    const left = { label: t().unknownModel, unknown: true, works: kind.works - rows.reduce((n, e) => n + e.works, 0), offlineOnly: kind.offlineOnly - rows.reduce((n, e) => n + e.offlineOnly, 0), fails: kind.fails - rows.reduce((n, e) => n + e.fails, 0), worksControls: Math.max(0, (kind.worksControls ?? 0) - rows.reduce((n, e) => n + e.worksControls, 0)) };
    if (total(left) > 0) rows.push(left);
  }
  return rows;
}

function countsFor(appId, device) {
  const game = state.summary.get(appId);
  if (!game) return null;
  if (device === "all") return { works: game.works, offlineOnly: game.offlineOnly, fails: game.fails };
  return game.devices?.[device] ?? null;
}

const RANK = { works: 0, offline: 1, mixed: 2, fails: 3, incompatible: 4 };

/** The kind of device a name in the list stands for: a kind as it is (quest, pico...), a Quest, a Pico or a Samsung headset by its name, else nothing (a phone model is only known by its code). */
function kindOfName(name) {
  const n = String(name).trim().toLowerCase();
  if (DEVICES.includes(n) && n !== "all") return n;
  if (n.startsWith("meta quest") || n.startsWith("quest") || n.startsWith("oculus")) return "quest";
  if (n.startsWith("pico")) return "pico";
  if (n.startsWith("samsung galaxy xr") || n.startsWith("galaxy xr")) return "samsung";
  return null;
}

/** The lines of the developer's list that hold for a game on a kind of device (every line for "all devices"): a line with no device holds everywhere. A game has a line for each reason. */
function blockedLines(appid, device) {
  return linesFor(appid, device).filter(l => state.reasons[l.reason]?.kind !== "warns");
}

/** The lines whose reason only warns: the game runs, and its page says what is to be known. They never make a game incompatible. */
function warningLines(appid, device) {
  return linesFor(appid, device).filter(l => state.reasons[l.reason]?.kind === "warns");
}

function linesFor(appid, device) {
  const lines = state.incompatible.get(appid) || [];
  if (device === "all") return lines;
  return lines.filter(l => !l.devices || !l.devices.length || l.devices.some(d => kindOfName(d) === device));
}

/** What a game is known as: incompatible when it is on the developer's list for the device (whatever the players said), else the verdict of the answers, else null. */
function standing(g, device) {
  if (blockedLines(g.appid, device).length) return { level: "incompatible", total: 0, unreliable: false };
  return verdict(countsFor(g.appid, device));
}

/** How many players answered for a game on a kind of device, whatever they said: the answers also count for a game on the developer's list, which [standing] gives as 0. */
function votesFor(appid, device) {
  return verdict(countsFor(appid, device))?.total ?? 0;
}

/** The share of positive Steam reviews that can be relied on: the lower bound of the Wilson interval at 95 %, so a few perfect reviews do not pass hundreds of very good ones. -1 without reviews. */
function ratingScore(percent, count) {
  if (percent == null || !(count > 0)) return -1;
  const z = 1.96, p = percent / 100, z2 = z * z;
  return (p + z2 / (2 * count) - z * Math.sqrt((p * (1 - p) + z2 / (4 * count)) / count)) / (1 + z2 / count);
}

/** The order of two games by Steam rating, the best first, then the most reviewed; 0 when nothing tells them apart. */
function compareRating(a, b) {
  return ratingScore(b.reviewPercent, b.reviewCount) - ratingScore(a.reviewPercent, a.reviewCount) || (b.reviewCount ?? 0) - (a.reviewCount ?? 0);
}

/* The games the filters keep, sorted. [withLevel] false leaves out the verdict picked among the pills, so they can keep counting what each one would show. */
function visible(withLevel = true, withCompat = true) {
  const q = state.query.trim().toLowerCase();
  const list = state.games.filter(g => {
    if (q && !g.name.toLowerCase().includes(q)) return false;
    if (state.type === "vr" && !g.vr) return false;
    if (state.type === "flat" && g.vr) return false;
    if (!adultAllowed(g)) return false;
    if (state.channels === "test" && !(g.channels && g.channels.length)) return false;
    if (state.channels === "only" && !g.channelOnly) return false;
    const v = standing(g, state.device);
    if (withCompat && state.compat === "works" && !(v && (v.level === "works" || v.level === "offline"))) return false;
    if (withCompat && state.compat === "issues" && !(v && (v.level === "mixed" || v.level === "fails" || v.level === "incompatible"))) return false;
    if (withCompat && state.compat === "none" && v) return false;
    if (withLevel && state.level && (v ? v.level : "none") !== state.level) return false;
    return true;
  });
  const byName = (a, b) => a.name.localeCompare(b.name, state.lang);
  const key = g => standing(g, state.device);
  if (state.sort === "name") list.sort(byName);
  else if (state.sort === "rating") list.sort((a, b) => compareRating(a, b) || byName(a, b));
  else if (state.sort === "votes") list.sort((a, b) => votesFor(b.appid, state.device) - votesFor(a.appid, state.device) || byName(a, b));
  else if (state.sort === "recent") list.sort((a, b) => (b.androidSince ?? "").localeCompare(a.androidSince ?? "") || byName(a, b));
  else list.sort((a, b) => {
    const va = key(a), vb = key(b);
    if (!!va !== !!vb) return va ? -1 : 1;
    if (va && vb && RANK[va.level] !== RANK[vb.level]) return RANK[va.level] - RANK[vb.level];
    if (va && vb && vb.total !== va.total) return vb.total - va.total;
    if (a.installable !== b.installable) return a.installable ? -1 : 1;
    return byName(a, b);
  });
  return list;
}

function mark(level, extra = "") {
  return `<span class="lv-${level} ${extra}" aria-hidden="true">${ICONS[level === "offline" ? "offline" : level === "incompatible" ? "fails" : level]}</span>`;
}

/**
 * The cover of an app, with the other pictures it has for when Steam has no file under the cover's name (it happens for recent apps and demos): the page tries them
 * one after the other, see the listener below.
 */
function picture(g) {
  const urls = [g.cover, g.header, g.capsule, g.banner].filter((u, i, all) => u && all.indexOf(u) === i);
  if (!urls.length) return "";
  return `<img src="${esc(urls[0])}" data-next="${esc(urls.slice(1).join(" "))}" alt="" loading="lazy">`;
}

document.addEventListener("error", e => {
  const img = e.target;
  if (!(img instanceof HTMLImageElement) || !img.dataset.next) { if (img instanceof HTMLImageElement) img.classList.add("broken"); return; }
  const [next, ...rest] = img.dataset.next.split(" ");
  img.dataset.next = rest.join(" ");
  // What stands in for a missing cover is a wide picture: it is shown whole, on a blurred copy of itself, instead of cut to the shape of a cover.
  const art = img.closest(".art");
  if (art) { art.classList.add("wide"); art.style.setProperty("--wide", `url("${next}")`); }
  img.src = next;
}, true);

function card(g) {
  const v = standing(g, state.device);
  const level = v ? v.level : "none";
  const label = t().levels[level];
  // A game whose Android version is only on a test channel says so on its card (the page says the rest); one that has nothing else is told apart from a game announced ahead of release, which is "soon".
  const testTag = g.channelOnly ? `<span class="tag test-tag" title="${esc((g.channels || []).map(c => c.name).join(", "))}">${esc(t().testOnlyTag)}</span>` : "";
  return `<a class="card${g.installable ? "" : " soon"}" href="#/g/${g.appid}" aria-label="${esc(g.name)}, ${esc(label)}">
    <div class="art">${picture(g)}
      ${g.vr ? '<span class="tag">VR</span>' : ""}${g.installable || g.channelOnly ? "" : `<span class="tag soon-tag">${esc(t().soon)}</span>`}${testTag}${t().types[g.type] ? `<span class="tag soon-tag">${esc(t().types[g.type])}</span>` : ""}
      <span class="dot lv-${level}" title="${esc(label)}">${ICONS[level === "incompatible" ? "fails" : level]}</span>
    </div>
    <div class="name">${esc(g.name)}</div>
  </a>`;
}

function pick(name, options, current, labels, title) {
  return `<label class="pick" data-pick="${name}"><span class="pl">${esc(title)}</span><select aria-label="${esc(title)}">${options.map(o => `<option value="${o}"${o === current ? " selected" : ""}>${esc(labels[o])}</option>`).join("")}</select></label>`;
}

function group(name, options, current, labels) {
  return `<div class="group" role="group" data-group="${name}">${options.map(o => `<button type="button" data-value="${o}" aria-pressed="${o === current}">${esc(labels[o])}</button>`).join("")}</div>`;
}

const LATEST_MAX = 40;

/**
 * The newest Android versions the catalog has seen, the last one scanned first, forty at most: the ones the catalog dated, by the day each arrived (in UTC). The
 * catalog keeps no time of day, so among apps of the same day the one with the highest app id, the most recent on Steam, comes first.
 */
function latest() {
  return state.games
    .filter(g => g.androidSince && adultAllowed(g))
    .sort((a, b) => b.androidSince.localeCompare(a.androidSince) || b.appid - a.appid)
    .slice(0, LATEST_MAX);
}

function latestSection(x) {
  const list = latest();
  if (!list.length) return "";
  return `<section class="latest" aria-label="${esc(x.latestTitle)}">
    <div class="latest-head"><div><h2>${esc(x.latestTitle)}</h2><p>${esc(x.latestLead)}</p></div>
      <div class="arrows"><button type="button" data-dir="-1" aria-label="${esc(x.prev)}">‹</button><button type="button" data-dir="1" aria-label="${esc(x.next)}">›</button></div></div>
    <div class="track" id="track">${list.map(card).join("")}</div>
  </section>`;
}

function renderList() {
  const x = t();
  // The filter on the test channels is only shown once the catalog says which games have one: without it, it would keep nothing.
  const hasChannels = state.games.some(g => g.channels && g.channels.length);
  if (!hasChannels) state.channels = "all";
  document.title = x.pageTitle;
  document.querySelector('meta[name="description"]').setAttribute("content", x.pageDescription);
  const view = document.getElementById("view");
  const typeLabels = { all: x.all, vr: x.vr, flat: x.flat };
  view.innerHTML = `
    <section class="intro">
      <div class="intro-text">
        <h1>${esc(x.heroTitle)}</h1>
        <p>${esc(x.heroLead)}</p>
        <div class="actions">
          <a class="btn fill" href="https://github.com/gameport-project/gameport-app/releases/latest">${GAMEPORT_ICON}${esc(x.heroGet)}</a>
          <a class="btn" href="#games" data-jump>${esc(x.heroSee)}</a>
          <a class="btn discord-btn" href="https://discord.gg/yWXXAC2AKc">${DISCORD_ICON}${esc(x.heroDiscord)}</a>
        </div>
      </div>
    </section>
    <section class="features">${x.features.map(([h, p]) => `<article class="feature"><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join("")}</section>
    <p class="works-on">${esc(x.worksOn)}</p>
    <aside class="notice" role="note"><span class="warn-mark" aria-hidden="true">${ICONS.exclaim}</span><div><strong>${esc(x.onlineNote)}</strong><span>${esc(x.onlineNoteMore)}</span></div></aside>
    ${latestSection(x)}
    <section class="hero" id="games"><h2>${esc(x.sectionTitle)}</h2><p>${esc(x.lead)}</p></section>
    <div class="tools">
      <div class="searchrow">
        <label class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input id="q" type="search" placeholder="${esc(x.search)}" value="${esc(state.query)}" autocomplete="off" aria-label="${esc(x.search)}"></label>
        <label class="sort">${esc(x.sort)}
          <select id="sort">${Object.keys(x.sorts).map(k => `<option value="${k}"${k === state.sort ? " selected" : ""}>${esc(x.sorts[k])}</option>`).join("")}</select></label>
      </div>
      <div class="filters">
        ${group("type", ["all", "vr", "flat"], state.type, typeLabels)}
        ${group("device", DEVICES, state.device, x.devices)}
        ${group("compat", ["all", "works", "issues", "none"], state.compat, x.compat)}
        ${group("adult", ["hidden", "all", "only"], state.adult, x.adult)}
        ${hasChannels ? group("channels", ["all", "test", "only"], state.channels, x.channels) : ""}
        ${pick("device", DEVICES, state.device, x.devices, x.deviceLabel)}
        ${pick("compat", ["all", "works", "issues", "none"], state.compat, x.compat, x.compatLabel)}
        ${pick("adult", ["hidden", "all", "only"], state.adult, x.adult, x.adultLabel)}
        ${hasChannels ? pick("channels", ["all", "test", "only"], state.channels, x.channels, x.channelsLabel) : ""}
      </div>
    </div>
    <p class="count" id="count"></p>
    <div class="grid" id="grid"></div>`;
  view.querySelector("[data-jump]").addEventListener("click", e => { e.preventDefault(); document.getElementById("games").scrollIntoView({ behavior: "smooth" }); });
  const track = document.getElementById("track");
  if (track) view.querySelectorAll(".arrows button").forEach(b => b.addEventListener("click", () => track.scrollBy({ left: Number(b.dataset.dir) * track.clientWidth * 0.85, behavior: "smooth" })));
  const q = document.getElementById("q");
  q.addEventListener("input", () => { state.query = q.value; paint(); });
  document.getElementById("count").addEventListener("click", e => {
    const pill = e.target.closest("button[data-level]");
    if (!pill) return;
    state.level = state.level === pill.dataset.level ? null : pill.dataset.level;
    paint();
  });
  document.getElementById("sort").addEventListener("change", e => { state.sort = e.target.value; paint(); });
  const sync = name => {
    view.querySelectorAll(`.group[data-group="${name}"] button`).forEach(o => o.setAttribute("aria-pressed", String(o.dataset.value === state[name])));
    const menu = view.querySelector(`.pick[data-pick="${name}"] select`);
    if (menu) menu.value = state[name];
  };
  view.querySelectorAll(".group").forEach(el => el.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    state[el.dataset.group] = b.dataset.value;
    sync(el.dataset.group);
    paint();
  }));
  view.querySelectorAll(".pick").forEach(el => el.querySelector("select").addEventListener("change", e => {
    state[el.dataset.pick] = e.target.value;
    sync(el.dataset.pick);
    paint();
  }));
  document.getElementById("grid").addEventListener("click", e => {
    const b = e.target.closest("button[data-compat-action]");
    if (!b) return;
    state.compat = b.dataset.compatAction;
    state.level = null;
    sync("compat");
    paint();
  });
  paint();
}

/* The shown games by verdict, in the order of the grid: a pill of the colour of each verdict, with how many games have it. A pill filters the games on its
   verdict, with the other filters kept, and the same pill again takes it off. The pills count what the other filters keep, so they do not change as one is picked. */
const COUNT_ORDER = ["works", "offline", "mixed", "fails", "incompatible", "none"];

/* The short names of the filters, so that the pills fit on one line: "Offline only" and "No report" rather than the long ones of the badges. */
function pillName(level) {
  const x = t();
  if (level === "offline") return x.countNames.offline;
  if (level === "none") return x.compat.none;
  return x.levels[level];
}

function tallies(list) {
  const levels = {};
  for (const g of list) {
    const v = standing(g, state.device);
    const level = v ? v.level : "none";
    levels[level] = (levels[level] || 0) + 1;
  }
  // The picked verdict stays, even when the other filters leave no game with it: it is how to take it off.
  return COUNT_ORDER.filter(level => levels[level] || level === state.level)
    .map(level => `<button type="button" class="tally c-${level}" data-level="${level}" aria-pressed="${state.level === level}"><i></i>${esc(pillName(level))} <b>${levels[level] || 0}</b></button>`).join("");
}

function paint() {
  const list = visible();
  // The row of pills is drawn again at each filter: where it was slid to is kept, and the picked pill is brought back into view when it is not.
  const before = document.querySelector("#count .verdict-pills");
  const slid = before ? before.scrollLeft : 0;
  document.getElementById("count").innerHTML = `<span class="count-text">${esc(t().shown(list.length, state.games.length))}</span><div class="verdict-pills">${tallies(visible(false))}</div>`;
  const row = document.querySelector("#count .verdict-pills");
  if (row) {
    row.scrollLeft = slid;
    const picked = row.querySelector('[aria-pressed="true"]');
    if (picked) {
      const p = picked.getBoundingClientRect(), r = row.getBoundingClientRect();
      // The right edge fades out over 28 px: a pill under the fade is not seen.
      if (p.left < r.left) row.scrollLeft -= r.left - p.left + 8;
      else if (p.right > r.right - 36) row.scrollLeft += p.right - r.right + 44;
    }
  }
  document.getElementById("grid").innerHTML = list.length ? list.map(card).join("") : emptyList();
  // The latest additions follow the audience filter too: they are drawn again at each change of it.
  const track = document.getElementById("track");
  if (track) {
    const recent = latest();
    track.innerHTML = recent.map(card).join("");
    track.scrollLeft = 0;
    const section = track.closest(".latest");
    if (section) section.hidden = !recent.length;
  }
}

/* What an empty list says. When a verdict or a compatibility choice is on, the games nobody reported on are left out, so an empty list does not mean that nothing works: the text says so,
   with how many games were left out for want of a report, and the filter can be taken off from there. */
const ICON_EYE = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z"/></svg>';
const ICON_CLOSE = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg>';
function emptyList() {
  const x = t();
  const hidesUnreported = state.compat === "works" || state.compat === "issues" || (state.level && state.level !== "none");
  if (!hidesUnreported) return `<p class="empty">${esc(x.empty)}</p>`;
  const left = visible(false, false).filter(g => !standing(g, state.device)).length;
  const c = x.compatEmpty;
  const showNone = left ? `<button type="button" class="btn" data-compat-action="none">${ICON_EYE}${esc(c.showNone)}</button>` : "";
  const remove = `<button type="button" class="btn" data-compat-action="all">${ICON_CLOSE}${esc(c.remove)}</button>`;
  return `<div class="compat-empty">${left ? `<strong>${esc(c.title)}</strong><p>${esc(c.text)}</p><p>${esc(c.hidden(left))}</p>` : `<p>${esc(c.allReported)}</p>`}<div class="actions">${showNone}${remove}</div></div>`;
}

const PERF_ICONS = {
  size: '<svg viewBox="0 0 24 24"><path d="M19 12h-2v3h-3v2h5v-5zM7 9h3V7H5v5h2V9zm14-6H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16.01H3V4.99h18v14.02z"/></svg>',
  rate: '<svg viewBox="0 0 24 24"><path d="M20.38 8.57l-1.23 1.85a8 8 0 01-.22 7.58H5.07A8 8 0 0115.58 6.85l1.85-1.23A10 10 0 003.35 19a2 2 0 001.72 1h13.85a2 2 0 001.74-1 10 10 0 00-.27-10.44zm-9.79 6.84a2 2 0 002.83 0l5.66-8.49-8.49 5.66a2 2 0 000 2.83z"/></svg>',
  sharp: '<svg viewBox="0 0 24 24"><path d="M12 3v2c3.86 0 7 3.14 7 7s-3.14 7-7 7v2c4.97 0 9-4.03 9-9s-4.03-9-9-9zm0 4v2c1.65 0 3 1.35 3 3s-1.35 3-3 3v2c2.76 0 5-2.24 5-5s-2.24-5-5-5zM5 8a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm0 5a1.5 1.5 0 100 3 1.5 1.5 0 000-3z"/></svg>',
  device: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 8a3 3 0 013-3h12a3 3 0 013 3v6a3 3 0 01-3 3h-3.2l-1.3-2.2h-3L9.2 17H6a3 3 0 01-3-3z"/></svg>',
};
const PERF_CLASS = { good: "g", mid: "a", bad: "r" };

/**
 * How the game ran on each device, from the runs players chose to send (the relay groups them): a sentence that says where it runs well and where it drops, one colored tile for each device,
 * then, under a tab for each brand, a card for each device with a line for each combination of settings (picture size, rate, sharpening when it was on). Empty when no run was sent.
 */
function performancePanel(appId) {
  const x = t().perf;
  const brands = (state.performance.get(appId) || []).map(b => ({ ...b, devices: b.devices.map(d => ({ ...d, name: d.name || x.unknown })) }));
  if (!brands.length) return "";
  const devices = brands.flatMap(b => b.devices);
  const names = (list) => {
    const joined = list.length > 1 ? `${list.slice(0, -1).join(", ")}${x.and}${list[list.length - 1]}` : list[0];
    return joined;
  };
  const groups = { good: [], mid: [], bad: [] };
  for (const d of devices) {
    if (!groups[d.state]) continue;
    groups[d.state].push(`${d.name}${d.other ? ` (${x.at(d.hz)})` : ""}`);
    if (d.other && groups[d.other.state]) groups[d.other.state].push(`${d.name} (${x.at(d.other.hz)})`);
  }
  const verdict = ["good", "mid", "bad"].filter(k => groups[k].length).map(k => `<b class="${PERF_CLASS[k]}">${esc(x[k])}</b> ${esc(names(groups[k]))}.`).join(" ");
  const tile = d => `<div class="pf-tile ${PERF_CLASS[d.state] || "g"}"><div class="ico">${PERF_ICONS.device}</div><div class="nm">${esc(d.name)}</div>`
    + `<div class="st">${esc(x.state[d.state] || "")}${d.other ? ` ${esc(x.at(d.hz))}` : ""}</div>${d.other ? `<div class="hn">${esc(x.state[d.other.state])} ${esc(x.at(d.other.hz))}</div>` : ""}</div>`;
  const row = l => {
    const size = l.size === "custom" ? x.percent(l.percent) : x.size[l.size];
    const low = l.low[0] === l.low[1] ? l.low[0] : `${l.low[0]}\u2013${l.low[1]}`;
    return `<div class="pf-row ${PERF_CLASS[l.state] || "g"}"><div class="pf-fps"><b>${l.fps}</b><span>fps</span></div>`
      + `<div class="pf-pills"><i class="k1">${PERF_ICONS.size}${esc(`${l.w}\u00d7${l.h} \u00b7 ${size}`)}</i><i class="k2">${PERF_ICONS.rate}${esc(x.at(l.hz))}</i>${l.sharpening && x.sharpening[l.sharpening] ? `<i class="k3">${PERF_ICONS.sharp}${esc(x.sharpening[l.sharpening])}</i>` : ""}</div>`
      + `<div class="pf-low">${x.lowest(low).map(p => `<span>${esc(p)}</span>`).join(" ")}<em>${esc(x.runs(l.n))}</em></div></div>`;
  };
  const card = d => `<div class="pf-card"><h3>${esc(d.name)}</h3>${d.lines.map(row).join("")}</div>`;
  const brandName = b => (b.brand === "Other devices" ? x.other : b.brand);
  const tabs = brands.length > 1
    ? `<div class="pf-tabs" role="tablist">${brands.map((b, i) => `<button type="button" class="pf-tab" role="tab" data-i="${i}" aria-selected="${i === 0}">${esc(brandName(b))}<span class="tc">${b.devices.length}</span><span class="tv">${b.devices.slice(0, 5).map(d => `<i class="${PERF_CLASS[d.state] || "g"}"></i>`).join("")}</span></button>`).join("")}</div>`
    : "";
  const panels = brands.map((b, i) => `<div class="pf-panel" data-i="${i}"${i ? " hidden" : ""}>${b.devices.map(card).join("")}</div>`).join("");
  return `<section class="panel pf"><h2>${esc(x.title)}</h2><p class="pf-verdict">${verdict}</p><div class="pf-tiles">${devices.map(tile).join("")}</div>${tabs}${panels}<p class="pf-note">${esc(x.note)}</p></section>`;
}

/** Switches the brand shown under the tabs of the performance panel. */
function wirePerformanceTabs() {
  const view = document.getElementById("view");
  view.querySelectorAll(".pf-tab").forEach(tab => tab.addEventListener("click", () => {
    view.querySelectorAll(".pf-tab").forEach(o => o.setAttribute("aria-selected", String(o === tab)));
    view.querySelectorAll(".pf-panel").forEach(p => { p.hidden = p.dataset.i !== tab.dataset.i; });
  }));
}

const RP_ICONS = {
  works: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg>',
  offline: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1 9l2 2c2.9-2.9 6.8-4 10.6-3.3l1.8-1.8C10.6 4.7 5.4 5.6 1 9zm20 0c-.9-.9-1.9-1.6-3-2.2L16.5 8.3c.9.4 1.7 1 2.5 1.7l2-1zM5 13l2 2a7 7 0 019.2-.7l1.5-1.5A9 9 0 005 13zM2.1 2.1L.7 3.5l5.4 5.4 1.5 1.5 1.5 1.5 8.9 8.9 1.4-1.4L2.1 2.1zM9 17l3 3 3-3a4.2 4.2 0 00-6 0z"/></svg>',
  fails: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm5 13.6L15.6 17 12 13.4 8.4 17 7 15.6 10.6 12 7 8.4 8.4 7 12 10.6 15.6 7 17 8.4 13.4 12z"/></svg>',
  controls: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 8.4A4 4 0 0018.5 7h-13a4 4 0 00-3.9 4.9l1 4.7A3 3 0 005.5 19a3 3 0 002.4-1.2L9 16h6l1.1 1.8A3 3 0 0018.5 19a3 3 0 002.9-2.4l1-4.7a4 4 0 00-.8-3.5zM9 12H7.5v1.5h-1.5V12H4.5v-1.5H6V9h1.5v1.5H9V12zm6.5.5a1 1 0 110-2 1 1 0 010 2zm2.5 2a1 1 0 110-2 1 1 0 010 2z"/></svg>',
  fix: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 6l2.3 2.3-4.9 4.9-4-4L2 16.6 3.4 18l6-6 4 4 6.3-6.3L22 12V6z"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 18l2.3-2.3-4.9-4.9-4 4L2 7.4 3.4 6l6 6 4-4 6.3 6.3L22 12v6z"/></svg>',
};
// What each problem a player can tick looks like: an icon and a color. A problem that is not listed here is "other".
const RP_ISSUES = {
  closes: ["#ef6b6b", '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm5 13.6L15.6 17 12 13.4 8.4 17 7 15.6 10.6 12 7 8.4 8.4 7 12 10.6 15.6 7 17 8.4 13.4 12z"/></svg>'],
  no_image: ["#c59bff", '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 7c2.8 0 5 2.2 5 5 0 .6-.1 1.2-.4 1.8l2.9 2.9c1.5-1.3 2.7-2.9 3.5-4.7-1.7-4.4-6-7.5-11-7.5-1.4 0-2.7.3-4 .7l2.2 2.2C10.8 7.1 11.4 7 12 7zM2 4.3l2.3 2.3C2.9 7.7 1.8 9.3 1 11c1.7 4.4 6 7.500 11 7.500 1.500 0 2.900-.3 4.200-.8l3.100 3.100 1.300-1.300L3.300 3 2 4.300zM7.500 9.800l1.500 1.500c0 .2-.1.500-.1.700 0 1.700 1.300 3 3 3 .2 0 .5 0 .7-.1l1.500 1.500c-.7.300-1.400.5-2.200.5-2.800 0-5-2.200-5-5 0-.8.200-1.500.6-2.100z"/></svg>'],
  visual: ["#ff6fb5", '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3 3.5-4.500 4.500 6H5l3.500-4.500z"/></svg>'],
  slow: ["#f0b24a", '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 8.6l-1.200 1.800a8 8 0 01-.2 7.600H5.100A8 8 0 0115.600 6.900l1.800-1.200A10 10 0 003.400 19a2 2 0 001.700 1h13.800a2 2 0 001.700-1 10 10 0 00-.2-10.400zm-9.800 6.800a2 2 0 002.800 0l5.700-8.500-8.500 5.700a2 2 0 000 2.800z"/></svg>'],
  other: ["#9aa4b5", '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11 18h2v-2h-2v2zm1-16a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16zm0-14a4 4 0 00-4 4h2a2 2 0 114 0c0 2-3 1.800-3 5h2c0-2.200 3-2.500 3-5a4 4 0 00-4-4z"/></svg>'],
};
const RP_DEFAULT_ISSUE = ["#ef6b6b", RP_ISSUES.closes[1]];

/**
 * What the players report, one tab for each kind of device that answered: the verdict as one bar (with the counts in it), what went wrong, when it was fixed or is trending, and the
 * devices folded. [kinds] come from renderGame. The developer's list (incompatible, to know) is not shown here: renderGame puts it as alerts at the top of the page.
 */
function reportsPanel(g, kinds, overall, kindsAnswered, noteOf, blockedNow, warningsNow) {
  const x = t();
  const kindOf = line => (line.devices || []).map(kindOfName);
  const title = `<h2>${esc(x.reports)}${overall ? ` <span class="lvl lv-${overall.level}">${ICONS[overall.level]}${esc(x.levels[overall.level])}</span>` : ""}</h2>`;
  const unreliableOverall = overall && overall.unreliable ? `<p class="warn inline"><span class="warn-mark" aria-hidden="true">${ICONS.exclaim}</span>${esc(x.unreliable)}</p>` : "";
  // A game the catalog marks as gone is no longer in the list, but its page still opens from an old link: it says what is gone, never that the game is to come.
  const notYet = g.delisted ? `<p>${esc(x.gone[g.delistedReason] ?? x.gone.unknown)}</p>` : g.installable || g.channelOnly ? "" : `<p>${esc(x.notYet)}</p>`;
  if (!kinds.length) return `<div class="cols one"><section class="panel">${title}<p>${esc(x.reportsNone)}</p>${notYet}</section></div>`;
  const levelOf = k => (blockedNow.some(l => !kindOf(l).length || kindOf(l).includes(k.d)) ? "incompatible" : k.level);
  const MAX_TILES = 12;
  const brand = k => {
    const level = levelOf(k);
    const blocked = level === "incompatible";
    const c = k.c;
    // "Works, but not the controls" is part of "works" in the totals: shown apart, as the console does.
    const wc = Math.min(c.worksControls ?? 0, c.works);
    const segments = [["works", c.works - wc], ["controls", wc], ["offline", c.offlineOnly], ["fails", c.fails]].filter(([, n]) => n);
    const bar = segments.map(([key, n]) => `<div class="rp-s ${key}" style="flex:${n} 1 0">${RP_ICONS[key === "offline" ? "offline" : key === "fails" ? "fails" : key === "controls" ? "controls" : "works"]}<b>${n}</b></div>`).join("");
    const legend = segments.map(([key]) => `<span class="${key}"><i></i><em>${esc(x.countNames[key])}</em></span>`).join("");
    const issues = [...k.reported].sort((a, b) => (a[0] === "other") - (b[0] === "other") || b[1] - a[1]);
    // For each problem, the models whose players ticked it, so it reads by model.
    const byCode = {};
    for (const [model, mc] of Object.entries(state.summary.get(g.appid)?.devices?.[k.d]?.models ?? {})) {
      for (const [code, n] of Object.entries(mc.issues ?? {})) {
        const label = mc.name ?? model;
        byCode[code] = byCode[code] ?? new Map();
        byCode[code].set(label, (byCode[code].get(label) ?? 0) + n);
      }
    }
    const problems = issues.map(([code, n]) => issueTile(code, n, x, byCode[code])).join("");
    const trend = k.trend ? `<span class="rp-trend ${esc(k.trend.dir)}">${k.trend.dir === "up" ? RP_ICONS.up : RP_ICONS.down}${esc(x.trend(k.trend))}</span>` : "";
    const shown = k.answered.slice(0, MAX_TILES);
    const more = k.answered.length - shown.length;
    const models = shown.length ? `<div class="pf-tiles">${shown.map(e => modelTile(e, blocked)).join("")}</div>${more > 0 ? `<p class="rp-more">${esc(x.moreModels(more))}</p>` : ""}` : "";
    const doubt = k.v && k.v.unreliable && kindsAnswered < 2 ? `<p class="warn inline"><span class="warn-mark" aria-hidden="true">${ICONS.exclaim}</span>${esc(x.unreliable)}</p>` : "";
    return `<div class="rp-blk" tabindex="0" role="button" aria-expanded="false"><div class="rp-bh"><h3>${esc(x.devices[k.d])}</h3><span class="lvl lv-${level}">${ICONS[level === "incompatible" ? "fails" : level]}${esc(x.levels[level])}</span><span class="rp-sp"></span>${k.fixedNote}${trend}<button type="button" class="rp-toggle" aria-expanded="false"><span class="t-more">${esc(x.seeDetails)}</span><span class="t-less">${esc(x.hideDetails)}</span><span class="rp-chev" aria-hidden="true"></span></button></div>`
      + `${models}<div class="rp-fold"><div class="rp-fold-in"><div class="rp-b">${bar}</div><div class="rp-n">${legend}</div>${k.stale ? `<p class="rp-stale">${esc(x.stale(k.stale, x.devices[k.d]))}</p>` : ""}${doubt}`
      + `${problems ? `<div class="rp-q"><span>${esc(x.problemsTitle)}</span></div><div class="rp-tiles">${problems}</div>` : ""}</div></div></div>`;
  };
  // Right under the sentence, only when votes report a controls problem: it is often fixable in the app's controller options.
  const hasControls = kinds.some(k => (k.c.worksControls ?? 0) > 0 || k.reported.some(([code]) => code === "no_controls"));
  const hint = hasControls ? `<p class="rp-info"><span aria-hidden="true">${RP_ICONS.controls}</span><span>${esc(x.controlsHint)}</span></p>` : "";
  return `<div class="cols one"><section class="panel rp">${title}${unreliableOverall}${compatHeadline(kinds, levelOf)}${hint}${kinds.map(brand).join("")}${notYet}</section></div>`;
}

/** A problem players ticked, as a coloured tile with its icon and how many: the same everywhere on the page. */
function issueTile(code, n, x, models) {
  const [color, icon] = RP_ISSUES[code] ?? (code === "other" ? RP_ISSUES.other : RP_DEFAULT_ISSUE);
  const chips = models ? [...models].sort((a, b) => b[1] - a[1]).map(([label, m]) => `<i>${esc(label)}<b>${m}</b></i>`).join("") : "";
  return `<span class="rp-pg" style="--k:${color}"><span class="rp-tile"><span class="rp-ti">${icon}</span><b>${n}</b><span>${esc(x.issueLabels[code] ?? code)}</span></span>${chips ? `<span class="rp-mods">${chips}</span>` : ""}</span>`;
}

/** The answer at a glance, in one short sentence: where it works, where there are problems, where it is not compatible, by kind of device. [levelOf] gives the level of a kind. */
function compatHeadline(kinds, levelOf) {
  const x = t();
  const css = { works: "g", offline: "a", mixed: "a", fails: "r", incompatible: "r" };
  const join = list => (list.length > 1 ? `${list.slice(0, -1).join(", ")}${x.and}${list[list.length - 1]}` : list[0]);
  const groups = {};
  for (const k of kinds) {
    const level = levelOf(k);
    (groups[level] ??= []).push(k.v && k.v.unreliable && level !== "incompatible" ? `${x.devices[k.d]} (${x.toConfirm})` : x.devices[k.d]);
  }
  const parts = ["works", "offline", "mixed", "fails", "incompatible"].filter(l => groups[l]).map(l => `<b class="${css[l]}">${esc(x.recapVerb[l])}</b> ${esc(join(groups[l]))}.`);
  return parts.length ? `<p class="pf-verdict one">${parts.join(" ")}</p>` : "";
}

/** One coloured tile for a device that answered: how it fares and how many of its players say it works. Violet when most of those who say it works have the controls wrong; dimmed with
 * fewer than MIN_PLAYERS answers; red for every device of a kind the developer's list blocks. */
function modelTile(e, blocked) {
  const x = t();
  const css = { works: "g", offline: "a", mixed: "a", fails: "r", incompatible: "r", controls: "v", none: "n" };
  const total = e.works + e.offlineOnly + e.fails;
  const few = total < MIN_PLAYERS;
  const v = verdict({ works: e.works, offlineOnly: e.offlineOnly, fails: e.fails });
  let level = blocked ? "incompatible" : v ? v.level : "none";
  // Whatever the colour (even with few answers), a gamepad and the count tell how many of them have the controls wrong.
  const withControls = !blocked && (e.worksControls ?? 0) > 0;
  const state = few && !e.unknown ? x.toConfirmWord : e.unknown && level !== "incompatible" ? "" : x.levels[level];
  const note = few && !e.unknown ? x.fewAnswers(total) : level === "incompatible" ? "" : x.ofTotal(e.works + e.offlineOnly, total);
  const ctl = withControls ? `<div class="hn ctl">${RP_ICONS.controls}${esc(x.controlsOf(e.worksControls))}</div>` : "";
  return `<div class="pf-tile ${css[level]}${few || e.unknown ? " dim" : ""}"><div class="ico">${PERF_ICONS.device}</div><div class="nm">${esc(e.label)}</div><div class="st">${esc(state)}</div><div class="hn">${esc(note)}</div>${ctl}</div>`;
}

function renderGame(id) {
  const x = t();
  const view = document.getElementById("view");
  const g = state.byId.get(id);
  if (!g) {
    view.innerHTML = `<a class="back" href="#/">← ${esc(x.back)}</a><p class="empty">${esc(x.notFound)}</p>`;
    return;
  }
  document.title = `${g.name} · GamePort`;
  // A demo of this game (an app of the catalog whose parent it is), and, on a demo, the game it belongs to.
  const demos = state.games.filter(d => d.parent === g.appid && d.type === "demo");
  const parent = g.parent ? state.byId.get(g.parent) : null;
  // The demo and the full game, each on GamePort (when the catalog has it, which it only does for an app with an Android build) and on Steam (always).
  const steamBtn = (id, label) => `<a class="btn steam" href="https://store.steampowered.com/app/${id}">${STEAM_ICON}${esc(label)}</a>`;
  const gameportBtn = (id, label) => `<a class="btn" href="#/g/${id}">${GAMEPORT_ICON}${esc(label)}</a>`;
  const steamLinks = [...demos.map(d => steamBtn(d.appid, x.demoSteam)), ...(g.parent ? [steamBtn(g.parent, x.fullGameSteam)] : [])].join("");
  const gameportLinks = [...demos.map(d => gameportBtn(d.appid, x.demoGp)), ...(parent ? [gameportBtn(parent.appid, x.fullGameGp)] : [])].join("");
  const sep = state.lang === "fr" ? " : " : ": ";
  // A line of the developer's list as a banner: red for a game that does not run, orange for what is only to be known.
  const noteOf = (line, blocked) => {
    const why = state.reasons[line.reason];
    if (!why) return "";
    const only = line.devices && line.devices.length ? ` (${esc(x.onlyOn)} ${esc(line.devices.map(d => d.charAt(0).toUpperCase() + d.slice(1)).join(", "))})` : "";
    const title = blocked ? x.levels.incompatible : x.headsUp;
    return `<div class="rp-ban ${blocked ? "inc" : "wrn"}"><span class="rp-bi" aria-hidden="true">${blocked ? ICONS.fails : ICONS.mixed}</span><span><b>${esc(title)}</b>${only}${sep}${esc(why.title[state.lang] ?? why.title.en)}${sep}${esc(why.text[state.lang] ?? why.text.en)}</span></div>`;
  };
  const blockedLinesNow = blockedLines(g.appid, state.device);
  const warningLinesNow = warningLines(g.appid, state.device);
  // What the developer's list says is an alert at the top of the page, under the header: the red ones (the game does not run) first, then what is only to be known.
  const topBanners = [...blockedLinesNow.map(l => noteOf(l, true)), ...warningLinesNow.map(l => noteOf(l, false))].join("");
  // Every channel of Steam that holds an Android build, the public one first: a game says where its Android version is (the public channel, test channels, or only those).
  const channelsPanel = !g.delisted && g.channels && g.channels.length
    ? `<div class="cols one"><section class="panel channels">
        <h2>${esc(x.channelsTitle)}${g.channelOnly ? ` <span class="lvl lv-mixed">${esc(x.channelOnlyBadge)}</span>` : ""}</h2>
        <p>${esc(g.channelOnly ? x.channelOnlyIntro : x.channelsIntro)}</p>
        <table class="ch-table"><thead><tr><th>${esc(x.channelName)}</th><th>${esc(x.channelAndroid)}</th></tr></thead>
          <tbody>
            <tr${g.channelOnly ? ' class="ch-none"' : ""}><td>${esc(x.publicChannel)}</td><td>${g.channelOnly ? esc(x.noAndroidPublic) : `<span class="ch-yes">${esc(x.availableLabel)}</span>${g.androidSince ? ` <span class="ch-when">${esc(x.sinceDay)} ${esc(formatDay(g.androidSince))}</span>` : ""}`}</td></tr>
            ${g.channels.map(c => `<tr><td>${esc(c.name)} <span class="ch-when">(${esc(x.testSuffix)})</span></td><td><span class="ch-yes">${esc(x.availableLabel)}</span>${c.updated ? ` <span class="ch-when">${esc(x.updatedDay)} ${esc(formatDay(c.updated))}</span>` : ""}</td></tr>`).join("")}
          </tbody></table>
      </section></div>`
    : "";
  // What players report and the devices that answered are shown once, under each kind of device, not again under "all devices"; the doubt about few answers under "all devices" when there are several kinds.
  const kindsAnswered = DEVICES.filter(d => d !== "all" && countsFor(g.appid, d)).length;
  // The totals for all devices are not a card of their own: each kind of device has its own, and with several the overall verdict sits in the title of the section.
  const overall = kindsAnswered >= 2 ? verdict(countsFor(g.appid, "all")) : null;
  const kinds = DEVICES.map(d => {
    if (d === "all") return null;
    const c = countsFor(g.appid, d);
    if (!c) return null;
    const total = c.works + c.offlineOnly + c.fails;
    if (!total) return null;
    const v = verdict(c);
    const level = v ? v.level : "none";
    const fixes = (state.summary.get(g.appid)?.fixes ?? []).filter(f => d === "all" || f.device === d);
    // What the history of the answers says (a player who did not get it to work and then did, in which version): it replaces the day the developer marked it as solved.
    const turn = state.summary.get(g.appid)?.devices?.[d]?.turn;
    const turnText = turn ? x.turn(turn) : "";
    const trend = state.summary.get(g.appid)?.devices?.[d]?.trend;
    const stale = state.summary.get(g.appid)?.devices?.[d]?.stale;
    const fixedNote = (turnText
      ? `<span class="rp-fix">${RP_ICONS.fix}${esc(turnText)}</span>`
      : fixes.map(f => `<span class="rp-fix">${RP_ICONS.fix}${esc(x.fixed(f.day, f.version))}</span>`).join(""));
    const reported = d === "all" ? [] : issuesFor(g.appid, d);
    const answered = modelsFor(g.appid, d);
    return { d, level, c, v, fixedNote, trend, stale, reported, answered };
  }).filter(Boolean);
  const verdictLabel = k => x.verdicts[k] ?? k;
  const pills = [
    g.type === "demo" ? x.demo : null,
    g.vr ? "VR" : x.flat,
    g.reviewPercent != null ? x.rating(g.reviewPercent) : null,
    g.reviewCount ? x.reviews(g.reviewCount) : null,
    g.frame ? `${x.frame}: ${verdictLabel(g.frame)}` : null,
    g.deck ? `${x.deck}: ${verdictLabel(g.deck)}` : null,
  ].filter(Boolean);
  const art = g.banner || g.header || "";
  view.innerHTML = `
    <a class="back" href="#/">← ${esc(x.back)}</a>
    <section class="game-head" style="${art ? `background-image:url('${esc(art)}')` : ""}">
      <div class="head-actions">
        <div class="grp">${gameportLinks}</div>
        <div class="grp">
        ${g.store && !["store", "both"].includes(g.delistedReason) ? `<a class="btn steam" href="${esc(g.store)}">${STEAM_ICON}${esc(x.steam)}</a>` : ""}
        <a class="btn" href="https://steamdb.info/app/${g.appid}/">${STEAMDB_ICON}SteamDB</a>
        ${steamLinks}
        </div>
      </div>
      <div><h1>${esc(g.name)}</h1>
        <div class="meta">${g.developer?.length ? `<span>${esc(x.developer)}: ${esc(g.developer.join(", "))}</span>` : ""}${g.release ? `<span>${esc(x.release)}: ${esc(formatDay(g.release))}</span>` : ""}</div>
        <div class="pills">${pills.map(p => `<span class="pill">${esc(p)}</span>`).join("")}</div></div>
    </section>
    ${topBanners ? `<div class="rp-above">${topBanners}</div>` : ""}
    <section class="panel how"><h2>${esc(x.howTitle)}</h2><p>${esc(x.how)}</p></section>
    ${reportsPanel(g, kinds, overall, kindsAnswered, noteOf, blockedLinesNow, warningLinesNow)}
    ${performancePanel(g.appid)}
    ${channelsPanel}`;
  wirePerformanceTabs();
  window.scrollTo(0, 0);
}

function route() {
  const m = location.hash.match(/^#\/g\/(\d+)/);
  if (m) renderGame(Number(m[1]));
  else renderList();
}

function applyLanguage() {
  const x = t();
  document.documentElement.lang = state.lang;
  const other = state.lang === "en" ? ["Français", "FR"] : ["English", "EN"];
  document.getElementById("lang").innerHTML = `<span class="long">${other[0]}</span><span class="short">${other[1]}</span>`;
  document.getElementById("foot-note").textContent = x.foot;
}

function pickLanguage() {
  try {
    const kept = localStorage.getItem("gameport-lang");
    if (kept === "en" || kept === "fr") return kept;
  } catch (_) { /* storage can be unavailable: the browser's language is used */ }
  return (navigator.language || "en").toLowerCase().startsWith("fr") ? "fr" : "en";
}

async function load() {
  const [catalog, summary, incompatible, performance] = await Promise.all([
    fetch("data/catalog.json").then(r => r.json()),
    fetch("data/summary.json").then(r => r.json()).catch(() => ({ games: [] })),
    fetch("data/incompatible.json").then(r => r.json()).catch(() => ({ games: [] })),
    fetch("data/performance.json").then(r => r.json()).catch(() => ({ games: {} })),
  ]);
  if (!catalog.apps || !catalog.apps.length) throw new Error("the catalog is empty");
  // Everything whose Android version is published (games, demos, betas, applications): the ones that are only announced are not listed.
  // A game whose Android version is only on a test channel of Steam is listed too, with that said on it.
  // One the catalog marks as gone from Steam is not.
  state.games = catalog.apps.filter(a => !a.delisted && (a.installable || a.channelOnly));
  state.byId = new Map(catalog.apps.map(a => [a.appid, a]));
  state.summary = new Map((summary.games || []).map(g => [g.appId, g]));
  state.performance = new Map(Object.entries(performance.games || {}).map(([id, brands]) => [Number(id), brands]));
  state.incompatible = new Map();
  for (const g of incompatible.games || []) state.incompatible.set(g.appId, [...(state.incompatible.get(g.appId) || []), g]);
  state.reasons = incompatible.reasons || {};
}

document.getElementById("lang").addEventListener("click", () => {
  state.lang = state.lang === "en" ? "fr" : "en";
  try { localStorage.setItem("gameport-lang", state.lang); } catch (_) { /* a language that is not kept is chosen again next time */ }
  applyLanguage();
  route();
});
window.addEventListener("hashchange", route);

state.lang = pickLanguage();
applyLanguage();
load().then(route).catch(() => {
  // Opened as a file, a browser refuses to read the data next to the page: the site has to be served (see the README).
  const hint = location.protocol === "file:" ? "The page has to be served, not opened as a file: run scripts/fetch_data.sh, then python3 -m http.server in the site folder." : "Try again later.";
  document.getElementById("view").innerHTML = `<p class="empty">The list could not be read. ${hint}</p>`;
});

// A block of the reports opens when the pointer is over it (CSS) and stays open once clicked; only the button shown at its foot folds it back (and the pointer has to leave before it opens again).
document.addEventListener("click", ev => {
  if (ev.target.closest("a")) return;
  const blk = ev.target.closest(".rp-blk");
  if (!blk) return;
  // Folding is always an explicit click on the button; a click anywhere else only keeps the block open.
  const fold = Boolean(ev.target.closest(".rp-toggle")) && (blk.classList.contains("open") || (blk.matches(":hover") && !blk.classList.contains("shut") && !window.matchMedia("(hover: none)").matches));
  const open = !fold;
  blk.classList.toggle("open", open);
  blk.classList.toggle("shut", fold);
  blk.querySelector(".rp-toggle").setAttribute("aria-expanded", String(open));
  blk.setAttribute("aria-expanded", String(open));
});
document.addEventListener("mouseout", ev => {
  const blk = ev.target.closest && ev.target.closest(".rp-blk");
  if (blk && !blk.contains(ev.relatedTarget)) blk.classList.remove("shut");
});
document.addEventListener("keydown", ev => {
  if ((ev.key === "Enter" || ev.key === " ") && ev.target.classList && ev.target.classList.contains("rp-blk")) {
    ev.preventDefault();
    ev.target.click();
  }
});
