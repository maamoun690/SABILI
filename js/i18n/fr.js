// SABILI - interface text: Français
(() => {
  const TOTAL = 60;
  // number agreement: 0 and 1 are singular in French
  const plural = (c, word) => `${c} ${word}${c > 1 ? "s" : ""}`;
  const hz = (c) => plural(c, "hizb");
  // calculator, home page, account window
  const app = {
    title: "SABILI | Votre compagnon sur le chemin du bien", langLabel: "Langue de l’interface", themeLabel: "Mode clair ou sombre", closeLabel: "Fermer", showPw: "Afficher le mot de passe",
    hzn: hz,
    navCalc: "Calculateur", navOpt: "Suggestions", navGroups: "Groupes", eyebrow: "Votre compagnon sur le chemin du bien",
    heroTitle: "Lisez tout le Coran <em>ensemble</em>,<br>avec un programme qui vous convient.", heroText: "Calculez la durée de votre khatma en quelques secondes, puis créez un groupe et suivez la progression en direct.",
    ctaCalc: "Calculer ma khatma", ctaGroup: "Créer un groupe", chip1: "De 2 à 30 personnes", chip2: "Par jour ou par semaine", chip3: "Suivi en direct",
    calcEyebrow: "Calculateur", calcTitle: "Composez votre programme", people: "Nombre de personnes", perLabel: "Hizbs par personne", day: "Par jour", week: "Par semaine",
    doneLabel: "Hizbs déjà terminés", reset: "Réinitialiser", share: "Partager le programme", makeGroup: "Créer un groupe avec ce programme",
    resDur: "Durée de la khatma", resLeft: "Temps restant", resRate: "Lecture du groupe", resEach: "Part de chacun", progress: "Progression", optEyebrow: "Suggestions",
    gEyebrow: "Groupes", gTitle: "Une khatma en groupe, suivie en direct", gSub: "Connectez-vous, créez un groupe avec le programme du calculateur et invitez vos amis avec un simple lien.",
    install: "Installer l’application", installStep1: "Appuyez sur le bouton Partager du navigateur (il est parfois dans le menu ⋯).", installStep2: "Choisissez « Sur l’écran d’accueil ».", installStep3: "Appuyez sur « Ajouter ».", installNote: "Vous devrez peut-être vous reconnecter dans l’application.", installed: "Application installée ✓",
    footer: "Votre compagnon sur le chemin du bien", login: "Se connecter", signup: "Créer un compte", authSub: "Retrouvez vos groupes et suivez la progression sur tous vos appareils.",
    name: "Nom affiché", email: "Adresse e-mail", pw: "Mot de passe (6 caractères min.)", d1: "jour", w1: "semaine",
    ringSub: "pour terminer la khatma", copied: "Lien copié ✓", shared: "Lien du programme copié ✓", finished: "Khatma terminée 🎉",
    hz, ppl: (c) => plural(c, "personne"), hzr: (lo, hi) => `${lo} à ${plural(hi, "hizb")}`,
    unit: (c, p) => plural(c, p === "day" ? "jour" : "semaine"), per: (p) => (p === "day" ? "par jour" : "par semaine"),
    mo: (m) => `≈ ${m.replace(".", ",")} mois`, last: (x) => `la dernière période ne compte que ${hz(x)}`, fin: (d) => `fin le ${d.replace(/^1 /, "1er ")}`,
    optTitle: (n) => `Suggestions pour un groupe de ${plural(n, "personne")}`
  };

  // groups
  const groups = {
    account: "Compte", invite: "Lien d’invitation\u00a0: connectez-vous, puis appuyez sur Rejoindre",
    notCfg: "Firebase n’est pas configuré\u00a0: vérifiez js/firebase-config.js", loginT: "Heureux de vous revoir", signupT: "Créez votre compte", logout: "Se déconnecter", myGroups: "Mes groupes",
    lockT: "Les groupes sont réservés aux membres", lockP: "Connectez-vous pour créer un groupe ou rejoindre celui de vos amis.", createT: "Créer un groupe", gname: "Nom du groupe", create: "Créer le groupe",
    or: "ou", joinT: "Rejoindre avec un code", join: "Rejoindre", none: "Aucun groupe pour l’instant. Créez-en un ou rejoignez un groupe avec un code d’invitation.", wait: "En attente des autres membres", ready: "Le groupe est complet, vous pouvez commencer la khatma",
    start: "Commencer la khatma", members: "membres", code: "Code\u00a0", copyInv: "Copier le lien d’invitation", done: "Terminés", hizb: "Hizbs", prev: "Précédent", next: "Suivant", you: "vous", read: "Lire", readErr: "Impossible d’ouvrir le lecteur. Le suivi de la khatma fonctionne normalement.",
    needName: "Donnez d’abord un nom au groupe", creating: "Création…", del: "Supprimer le groupe", delT: (n) => `Supprimer «\u00a0\u2068${n}\u2069\u00a0»\u00a0?`, cancel: "Annuler", delNow: "Supprimer définitivement", deleting: "Suppression…", deleted: "Groupe supprimé ✓",
    delP: (m, d) => `La progression de la khatma (${d} sur ${TOTAL}) sera définitivement supprimée${m > 1 ? " pour tous les membres" : ""}. Cette action est irréversible.`,
    plan: (n, k, p) => `Programme\u00a0: ${app.ppl(n)}, ${hz(k)} par personne et ${app.per(p)}`,
    doneT: (d) => `${hz(d)} sur ${TOTAL} terminé${d > 1 ? "s" : ""}`, rng: (a, b) => (a === b ? `Hizb ${a}` : `Hizbs ${a} à ${b}`), period: (p) => (p === "day" ? "Jour" : "Semaine"), created: "Groupe créé ✓", joined: "Vous avez rejoint le groupe ✓",
    errs: { "auth/email-already-in-use": "Cette adresse e-mail est déjà utilisée", "auth/invalid-credential": "Adresse e-mail ou mot de passe incorrect", "auth/invalid-email": "Adresse e-mail non valide", "auth/weak-password": "Mot de passe trop faible", "auth/operation-not-allowed": "Activez Email/Password dans Firebase", "permission-denied": "Les règles Firestore refusent l’opération\u00a0: publiez les nouvelles règles", "auth/network-request-failed": "Vérifiez votre connexion Internet" },
    firstL: "Premier hizb", splitL: "Partage des hizbs", splitAuto: "Automatique", splitFree: "Libre : chacun choisit ses hizbs", pickT: "Choisissez vos hizbs", pickP: "Appuyez sur un numéro pour prendre ce hizb ou le lire.", free: "Libre", mineT: "À vous", take: "Prendre ce hizb", give: "Rendre ce hizb", tooLate: "Un autre membre vient de prendre ce hizb", colon: " :",
    by: (n) => `Pris par \u2068${n}\u2069`, took: (c) => `Hizbs pris\u00a0: ${c}`,
    splitOwner: "Par le créateur du groupe", shareT: "Répartition des hizbs", shareP: "Le créateur du groupe répartit les hizbs. Appuyez sur un numéro pour lire ce hizb.", ownP: "Choisissez un membre, puis appuyez sur ses hizbs. Pensez à enregistrer.", save: "Enregistrer la répartition", rest: "Répartir le reste également", undoAll: "Annuler les changements", saved: "Répartition enregistrée ✓", unset: "Pas encore attribué", later: "La répartition se fait après le début de la khatma.",
    oldGroup: "Ce groupe a été créé avec une ancienne version de SABILI et ne peut plus commencer. Créez un nouveau groupe.",
    to: (n) => `Attribué à \u2068${n}\u2069`, given: (c) => `Hizbs\u00a0: ${c}`, left: (c) => `Hizbs pas encore attribués\u00a0: ${c}`,
    nf: "Code introuvable", st: "La khatma a déjà commencé, il n’est plus possible de rejoindre ce groupe", fu: "Le groupe est complet"
  };

  // reader, "Read the Quran" section, Content Sources
  const reader = {
    hizb: (n) => `Hizb ${n}`, close: "Fermer le lecteur", settings: "Réglages de lecture", done: "OK",
    translation: "Traduction", choose: "Choisir une traduction", back: "Retour", loadingList: "Chargement des traductions…",
    pickNote: "La langue de la traduction est indépendante de celle de l’interface. Les noms et les versions sont ceux publiés par QuranEnc.com.",
    someMissing: "Certaines traductions ne s’affichent pas, car leurs informations n’ont pas pu être reçues de QuranEnc.com. Vérifiez votre connexion.",
    showArabic: "Afficher le texte arabe", arabicSize: "Taille du texte arabe", textSize: "Taille de la traduction", smaller: "Réduire", larger: "Agrandir",
    loading: "Chargement du hizb…", loadingPart: (a, b) => `Chargement\u00a0: ${a} sur ${b}`, retry: "Réessayer",
    footnotes: "Notes", resumed: (k) => `Reprise au verset ${k}`, fromStart: "Depuis le début",
    verses: (a, b) => (a === b ? `Verset ${a}` : `Versets ${a} à ${b}`),
    hafs: "Numérotation selon Hafs", source: "Traductions du Coran fournies par", version: "Version", open: "Ouvrir cette traduction sur QuranEnc.com",
    about: "Source", structure: "Limites des hizbs et noms des sourates\u00a0: Tanzil.net (CC BY)",
    outdated: (v) => `Voici la copie enregistrée sur votre appareil (version ${v}). La version plus récente n’a pas pu être téléchargée.`,
    mark: "Marquer comme lu", markHint: "La lecture seule ne marque pas ce hizb. Appuyez sur le bouton quand vous l’avez terminé.",
    marked: "✓ Ce hizb est marqué comme lu", undoMark: "Annuler", saving: "Enregistrement…",
    slowSave: "Pas encore confirmé. Vérifiez votre connexion et gardez SABILI ouvert.",
    notShared: "Ce hizb n’est pas encore attribué. C’est le créateur du groupe qui répartit les hizbs.",
    freeHizb: "Ce hizb est libre. Prenez-le dans votre groupe pour pouvoir le marquer comme lu.",
    notYours: (name) => `Ce hizb est attribué à \u2068${name}\u2069. Vous pouvez le lire, mais seule cette personne peut le marquer comme lu.`,
    suraFailed: "Cette sourate n’a pas pu être chargée.",
    errors: {
      offline: "Impossible de joindre QuranEnc.com. Vérifiez votre connexion et réessayez.",
      server: "QuranEnc.com ne répond pas pour le moment. Réessayez dans un instant.",
      invalid: "Le contenu reçu est incomplet. Il n’est pas affiché, afin de préserver l’intégrité du texte.",
      "not-found": "Ce contenu n’est pas disponible sur QuranEnc.com pour le moment.",
      "not-approved": "Cette traduction n’est pas activée dans SABILI."
    },
    unknown: "Une erreur est survenue. Réessayez.",
    hadith: {
      eyebrow: "Hadith du jour", open: "Lire le hadith et son explication", hide: "Masquer", show: "Afficher le hadith du jour", arabic: "Texte arabe", source: "Source", grade: "Authenticité", explanation: "Explication", hints: "Enseignements", by: "Contenu des hadiths fourni par", link: "Voir ce hadith sur HadeethEnc.com", close: "Fermer"
    },
    section: {
      nav: "Coran", eyebrow: "Lecture", title: "Lire le Coran", all: "Afficher les 60 hizbs", less: "Afficher moins",
      sub: "Les 60 hizbs en arabe avec une traduction du sens, sans compte. La lecture ici n’est pas comptée dans la khatma de votre groupe.",
      failed: "Impossible d’ouvrir le lecteur. Vérifiez votre connexion et réessayez."
    },
    panel: {
      title: "Sources du contenu", close: "Fermer", loading: "Chargement…", version: "Version", open: "Ouvrir cette traduction sur QuranEnc.com",
      intro: "SABILI affiche les traductions du Coran telles qu’elles ont été publiées, sans modification et gratuitement pour tous.",
      quranTitle: "Le Coran et ses traductions", quranBy: "Traductions du Coran fournies par",
      unavailable: "Les noms et les versions de certaines traductions n’ont pas pu être chargés. Vérifiez votre connexion et rouvrez cette page.",
      meanings: "Une traduction transmet le sens du Coran. Elle n’est pas le Coran lui-même.",
      arabic: "Le texte arabe provient aussi de QuranEnc.com, selon la lecture de Hafs. La basmala placée au début d’une sourate est un titre ajouté par SABILI, comme dans le Moushaf.",
      errors: "Si vous trouvez une erreur dans une traduction, signalez-la à QuranEnc.com sur son site.",
      hadithTitle: "Hadiths", hadithBy: "Contenu des hadiths fourni par", hadithNote: "SABILI affiche seulement des hadiths sahih ou hasan, avec leur source et leur degré d’authenticité, tels qu’ils ont été publiés.",
      structureTitle: "Limites des hizbs et noms des sourates", structure: "D’après les métadonnées du Coran de Tanzil, sous licence Creative Commons Attribution (CC BY).",
      fontTitle: "Polices", font: "Une copie modifiée et renommée d’Amiri Quran, sous licence SIL Open Font License. Noto Nastaliq Urdu et Noto Sans Bengali sont utilisées sans modification, sous la même licence, pour l’ourdou et le bengali.",
      licence: "Texte de la licence", independent: "SABILI est un projet indépendant. L’utilisation de ce contenu avec autorisation ne signifie pas que ses fournisseurs soutiennent ou approuvent SABILI."
    }
  };

  (window.SABILI_I18N ||= {}).fr = { name: "Français", short: "FR", dir: "ltr", locale: "fr-FR", app, groups, reader };
})();
