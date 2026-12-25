// SABILI - interface text: English
(() => {
  const TOTAL = 60;

  // calculator, home page, account window
  const app = {
    title: "SABILI | Your companion on the path of goodness", langLabel: "Interface language", themeLabel: "Light or dark mode", closeLabel: "Close", showPw: "Show password",
    hzn: (c) => `${c} hizb`,
    navCalc: "Calculator", navOpt: "Suggestions", navGroups: "Groups", eyebrow: "Your companion on the path of goodness",
    heroTitle: "Complete the Quran <em>together</em>,<br>with a plan that fits.", heroText: "Work out the khatma duration in seconds, then create a group and follow progress live.",
    ctaCalc: "Calculate", ctaGroup: "Create a group", chip1: "2 to 30 people", chip2: "Daily or weekly", chip3: "Live tracking",
    calcEyebrow: "Calculator", calcTitle: "Design your plan", people: "Number of people", perLabel: "Hizb per person", day: "Daily", week: "Weekly",
    doneLabel: "Hizb completed so far", reset: "Reset", share: "Share plan", makeGroup: "Create a group with this plan",
    resDur: "Khatma duration", resLeft: "Remaining", resRate: "Group reading", resEach: "Each person", progress: "Progress", optEyebrow: "Suggestions",
    gEyebrow: "Groups", gTitle: "A shared khatma, tracked live", gSub: "Log in, create a group with the calculator plan, and invite friends with one link.",
    install: "Install the app", installStep1: "Tap the browser's Share button (it may be inside the ⋯ menu).", installStep2: "Choose “Add to Home Screen”.", installStep3: "Tap “Add”.", installNote: "You may need to log in again inside the app.", installed: "App installed ✓",
    footer: "Your companion on the path of goodness", login: "Log in", signup: "Sign up", authSub: "Keep your groups and follow progress from any device.",
    name: "Display name", email: "Email", pw: "Password (min 6 chars)", d1: "day", w1: "week",
    ringSub: "to finish the khatma", copied: "Copied ✓", shared: "Plan link copied ✓", finished: "Khatma complete 🎉",
    hz: (c) => `${c} hizb`, ppl: (c) => `${c} people`, hzr: (lo, hi) => `${lo} to ${hi} hizb`, unit: (c, p) => `${c} ${p}${c === 1 ? "" : "s"}`,
    per: (p) => (p === "day" ? "per day" : "per week"), mo: (m) => `≈ ${m} months`, last: (x) => `the last period has only ${x} hizb`, fin: (d) => `ends ${d}`,
    optTitle: (n) => `Suggested options for ${n} people`
  };

  // groups
  const groups = {
    account: "Account", invite: "Invite link: log in, then press Join",
    notCfg: "Firebase is not configured: check js/firebase-config.js", loginT: "Welcome back", signupT: "Create your account", logout: "Log out", myGroups: "My groups",
    lockT: "Groups are for members", lockP: "Log in to create a group or join your friends' group.", createT: "Create a group", gname: "Group name", create: "Create group",
    or: "or", joinT: "Join with a code", join: "Join", none: "No group yet. Create one or join with an invite code.", wait: "Waiting for all members", ready: "Group is full, you can start the khatma",
    start: "Start the khatma", members: "members", code: "Code", copyInv: "Copy invite link", done: "Done", hizb: "Hizb", prev: "Previous", next: "Next", you: "You", read: "Read", readErr: "The reader could not open. Your khatma tracking still works.",
    needName: "Enter a group name first", creating: "Creating…", del: "Delete group", delT: (n) => `Delete “${n}”?`, cancel: "Cancel", delNow: "Delete permanently", deleting: "Deleting…", deleted: "Group deleted ✓",
    delP: (m, d) => `The khatma progress (${d} of ${TOTAL}) will be deleted permanently${m > 1 ? " for all members" : ""}. This cannot be undone.`,
    plan: (n, k, p) => `Plan: ${app.ppl(n)}, ${app.hz(k)} each ${app.per(p)}`,
    doneT: (d) => `Done ${d} of ${TOTAL} hizb`, rng: (a, b) => (a === b ? `Hizb ${a}` : `Hizb ${a}–${b}`), period: (p) => (p === "day" ? "Day" : "Week"), created: "Group created ✓", joined: "Joined ✓",
    errs: { "auth/email-already-in-use": "Email already in use", "auth/invalid-credential": "Wrong email or password", "auth/invalid-email": "Invalid email", "auth/weak-password": "Weak password", "auth/operation-not-allowed": "Enable Email/Password in Firebase", "permission-denied": "Firestore rules denied this - publish the new rules", "auth/network-request-failed": "Check your internet connection" },
    firstL: "First hizb", splitL: "How hizbs are shared", splitAuto: "Automatic", splitFree: "Free: each member chooses", pickT: "Choose your hizbs", pickP: "Tap a number to take that hizb or read it.", free: "Free", mineT: "Yours", take: "Take this hizb", give: "Give it back", tooLate: "Another member has just taken this hizb", colon: ":",
    by: (n) => `Taken by \u2068${n}\u2069`, took: (c) => `Hizbs taken: ${c}`,
    splitOwner: "By the group creator", shareT: "Sharing the hizbs", shareP: "The group creator shares the hizbs. Tap a number to read that hizb.", ownP: "Choose a member, then tap their hizbs. Remember to save.", save: "Save the sharing", rest: "Share the rest equally", undoAll: "Undo changes", saved: "Sharing saved ✓", unset: "Not given yet", later: "The hizbs are shared after the khatma starts.",
    oldGroup: "This group was made with an old version of SABILI and cannot be started. Create a new group.",
    to: (n) => `Given to \u2068${n}\u2069`, given: (c) => `Hizbs: ${c}`, left: (c) => `Hizbs not given yet: ${c}`,
    nf: "Code not found", st: "The khatma already started", fu: "Group is full"
  };

  // reader, "Read the Quran" section, Content Sources
  const reader = {
    hizb: (n) => `Hizb ${n}`, close: "Close reader", settings: "Reading settings", done: "Done",
    translation: "Translation", choose: "Choose a translation", back: "Back", loadingList: "Loading the translations…",
    pickNote: "The translation language is separate from the interface language. Names and versions are as published by QuranEnc.com.",
    someMissing: "Some translations are not listed because their details did not arrive from QuranEnc.com. Check your connection.",
    showArabic: "Show Arabic text", arabicSize: "Arabic text size", textSize: "Translation size", smaller: "Smaller", larger: "Larger",
    loading: "Loading the hizb…", loadingPart: (a, b) => `Loading: ${a} of ${b}`, retry: "Try again",
    footnotes: "Footnotes", resumed: (k) => `Resumed at verse ${k}`, fromStart: "From the start",
    verses: (a, b) => (a === b ? `Verse ${a}` : `Verses ${a} to ${b}`),
    hafs: "Hafs numbering", source: "Quran translations provided by", version: "Version", open: "Open this translation on QuranEnc.com",
    about: "Source", structure: "Hizb boundaries and sura names: Tanzil.net (CC BY)",
    outdated: (v) => `This is the copy saved on your device (version ${v}). The newer version could not be downloaded.`,
    mark: "Mark as read", markHint: "Reading alone does not mark this hizb. Tap the button when you have finished it.",
    marked: "✓ This hizb is marked as read", undoMark: "Undo", saving: "Saving…",
    slowSave: "Not confirmed yet. Check your connection and keep SABILI open.",
    notShared: "This hizb has not been given to anyone yet. The group creator shares the hizbs.",
    freeHizb: "Nobody has taken this hizb yet. Take it in your group to be able to mark it as read.",
    notYours: (name) => `This hizb is assigned to \u2068${name}\u2069. You can read it, but only they can mark it.`,
    suraFailed: "This sura could not be loaded.",
    errors: {
      offline: "Could not reach QuranEnc.com. Check your connection and try again.",
      server: "QuranEnc.com is not responding right now. Try again shortly.",
      invalid: "The content arrived incomplete, so it is not shown, to protect the text.",
      "not-found": "This content is not available on QuranEnc.com right now.",
      "not-approved": "This translation is not enabled in SABILI."
    },
    unknown: "Something went wrong. Try again.",
    hadith: {
      eyebrow: "Hadith of the day", open: "Read the hadith and its explanation", hide: "Hide", show: "Show the hadith of the day", arabic: "Arabic text", source: "Source", grade: "Authenticity", explanation: "Explanation", hints: "Lessons", by: "Hadith content provided by", link: "View this hadith on HadeethEnc.com", close: "Close"
    },
    section: {
      nav: "Quran", eyebrow: "Reading", title: "Read the Quran", all: "Show all 60 hizbs", less: "Show fewer",
      sub: "All 60 hizbs in Arabic with a translation of the meanings, no account needed. Reading here is not recorded in your group's khatma.",
      failed: "The reader could not open. Check your connection and try again."
    },
    panel: {
      title: "Content Sources", close: "Close", loading: "Loading…", version: "Version", open: "Open this translation on QuranEnc.com",
      intro: "SABILI shows Quran translations exactly as published, without changes, and free for every user.",
      quranTitle: "Quran and translations", quranBy: "Quran translations provided by",
      unavailable: "The names and versions of some translations could not be loaded. Check your connection and open this page again.",
      meanings: "A translation conveys the meanings of the Quran. It is not the Quran itself.",
      arabic: "The Arabic text also comes from QuranEnc.com, in the Hafs reading. The basmala above a sura is a heading added by SABILI, as in the Mushaf.",
      errors: "If you find an error in a translation, please tell QuranEnc.com through its website.",
      hadithTitle: "Hadith", hadithBy: "Hadith content provided by", hadithNote: "SABILI shows only sahih or hasan hadiths, with their source and grade, exactly as published.",
      structureTitle: "Hizb boundaries and sura names", structure: "From the Tanzil Quran Metadata, under a Creative Commons Attribution licence (CC BY).",
      fontTitle: "Fonts", font: "A modified and renamed copy of Amiri Quran, under the SIL Open Font License. Noto Nastaliq Urdu and Noto Sans Bengali are used unmodified, under the same licence, for Urdu and Bengali.",
      licence: "Licence text", independent: "SABILI is an independent project. Using this content with permission does not mean that its providers endorse SABILI."
    }
  };

  (window.SABILI_I18N ||= {}).en = { name: "English", short: "EN", dir: "ltr", locale: "en-GB", app, groups, reader };
})();
