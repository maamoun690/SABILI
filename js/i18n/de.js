// SABILI - interface text: Deutsch
// DRAFT: hidden from visitors until a native speaker has reviewed it. Then remove "draft: true" at the end.
(() => {
  const TOTAL = 60;
  const hz = (c) => `${c} Hizb`;
  // calculator, home page, account window
  const app = {
    title: "SABILI | Dein Begleiter auf dem Weg des Guten", langLabel: "Sprache der Oberfläche", themeLabel: "Heller oder dunkler Modus", closeLabel: "Schließen", showPw: "Passwort anzeigen",
    hzn: hz,
    navCalc: "Rechner", navOpt: "Vorschläge", navGroups: "Gruppen", eyebrow: "Dein Begleiter auf dem Weg des Guten",
    heroTitle: "Lest den ganzen Koran <em>gemeinsam</em>,<br>mit einem Plan, der zu euch passt.", heroText: "Berechnet die Dauer eurer Khatma in wenigen Sekunden, gründet eine Gruppe und verfolgt den Fortschritt live.",
    ctaCalc: "Khatma berechnen", ctaGroup: "Gruppe gründen", chip1: "2 bis 30 Personen", chip2: "Täglich oder wöchentlich", chip3: "Live-Fortschritt",
    calcEyebrow: "Rechner", calcTitle: "Stellt euren Plan zusammen", people: "Anzahl der Personen", perLabel: "Hizb pro Person", day: "Pro Tag", week: "Pro Woche",
    doneLabel: "Bereits gelesene Hizb", reset: "Zurücksetzen", share: "Plan teilen", makeGroup: "Gruppe mit diesem Plan",
    resDur: "Dauer der Khatma", resLeft: "Verbleibend", resRate: "Lesung der Gruppe", resEach: "Anteil pro Person", progress: "Fortschritt", optEyebrow: "Vorschläge",
    gEyebrow: "Gruppen", gTitle: "Gemeinsame Khatma, live verfolgt", gSub: "Melde dich an, gründe eine Gruppe mit dem Plan aus dem Rechner und lade deine Freunde mit einem Link ein.",
    install: "App installieren", installStep1: "Tippe im Browser auf „Teilen“ (manchmal im Menü ⋯).", installStep2: "Wähle „Zum Home-Bildschirm“.", installStep3: "Tippe auf „Hinzufügen“.", installNote: "Eventuell musst du dich in der App erneut anmelden.", installed: "App installiert ✓",
    footer: "Dein Begleiter auf dem Weg des Guten", login: "Anmelden", signup: "Konto erstellen", authSub: "Behalte deine Gruppen und den Fortschritt auf jedem Gerät im Blick.",
    name: "Anzeigename", email: "E-Mail-Adresse", pw: "Passwort (mind. 6 Zeichen)", d1: "Tag", w1: "Woche",
    ringSub: "bis zum Abschluss der Khatma", copied: "Link kopiert ✓", shared: "Link zum Plan kopiert ✓", finished: "Khatma abgeschlossen 🎉",
    hz, ppl: (c) => `${c} Personen`, hzr: (lo, hi) => `${lo} bis ${hi} Hizb`,
    unit: (c, p) => (p === "day" ? `${c} ${c === 1 ? "Tag" : "Tage"}` : `${c} ${c === 1 ? "Woche" : "Wochen"}`), per: (p) => (p === "day" ? "pro Tag" : "pro Woche"),
    mo: (m) => `≈ ${m.replace(".", ",")} Monate`, last: (x) => `im letzten Abschnitt nur ${hz(x)}`, fin: (d) => `endet am ${d}`,
    optTitle: (n) => `Vorschläge für eine Gruppe von ${n} Personen`
  };

  // groups
  const groups = {
    account: "Konto", invite: "Einladungslink: Melde dich an und tippe dann auf Beitreten",
    notCfg: "Firebase ist nicht eingerichtet: Prüfe js/firebase-config.js", loginT: "Willkommen zurück", signupT: "Erstelle dein Konto", logout: "Abmelden", myGroups: "Meine Gruppen",
    lockT: "Gruppen sind für Mitglieder", lockP: "Melde dich an, um eine Gruppe zu gründen oder der Gruppe deiner Freunde beizutreten.", createT: "Gruppe gründen", gname: "Name der Gruppe", create: "Gruppe erstellen",
    or: "oder", joinT: "Mit einem Code beitreten", join: "Beitreten", none: "Noch keine Gruppe. Gründe eine oder tritt mit einem Einladungscode bei.", wait: "Es fehlen noch Mitglieder", ready: "Die Gruppe ist vollständig, die Khatma kann beginnen",
    start: "Khatma beginnen", members: "Mitglieder", code: "Code", copyInv: "Einladungslink kopieren", done: "Gelesen", hizb: "Hizb", prev: "Zurück", next: "Weiter", you: "du", read: "Lesen", readErr: "Die Leseansicht konnte nicht geöffnet werden. Der Khatma-Fortschritt funktioniert weiterhin.",
    needName: "Gib der Gruppe zuerst einen Namen", creating: "Wird erstellt…", del: "Gruppe löschen", delT: (n) => `„\u2068${n}\u2069“ löschen?`, cancel: "Abbrechen", delNow: "Endgültig löschen", deleting: "Wird gelöscht…", deleted: "Gruppe gelöscht ✓",
    delP: (m, d) => `Der Fortschritt der Khatma (${d} von ${TOTAL}) wird${m > 1 ? " für alle Mitglieder" : ""} endgültig gelöscht. Das kann nicht rückgängig gemacht werden.`,
    plan: (n, k, p) => `Plan: ${app.ppl(n)}, je ${hz(k)} ${app.per(p)}`,
    doneT: (d) => `${d} von ${TOTAL} Hizb gelesen`, rng: (a, b) => (a === b ? `Hizb ${a}` : `Hizb ${a} bis ${b}`), period: (p) => (p === "day" ? "Tag" : "Woche"), created: "Gruppe erstellt ✓", joined: "Du bist der Gruppe beigetreten ✓",
    errs: { "auth/email-already-in-use": "Diese E-Mail-Adresse wird bereits verwendet", "auth/invalid-credential": "E-Mail-Adresse oder Passwort ist falsch", "auth/invalid-email": "Ungültige E-Mail-Adresse", "auth/weak-password": "Das Passwort ist zu schwach", "auth/operation-not-allowed": "Aktiviere Email/Password in Firebase", "permission-denied": "Die Firestore-Regeln lehnen das ab: Veröffentliche die neuen Regeln", "auth/network-request-failed": "Prüfe deine Internetverbindung" },
    firstL: "Erster Hizb", splitL: "Aufteilung der Hizbs", splitAuto: "Automatisch", splitFree: "Frei: Jeder wählt selbst", pickT: "Wähle deine Hizbs", pickP: "Tippe auf eine Zahl, um den Hizb zu übernehmen oder zu lesen.", free: "Frei", mineT: "Deiner", take: "Diesen Hizb übernehmen", give: "Wieder freigeben", tooLate: "Ein anderes Mitglied hat diesen Hizb gerade übernommen", colon: ":",
    by: (n) => `Übernommen von \u2068${n}\u2069`, took: (c) => `Übernommene Hizbs: ${c}`,
    splitOwner: "Durch den Gruppengründer", shareT: "Aufteilung der Hizbs", shareP: "Der Gruppengründer teilt die Hizbs auf. Tippe auf eine Zahl, um den Hizb zu lesen.", ownP: "Wähle ein Mitglied und tippe dann auf seine Hizbs. Vergiss nicht zu speichern.", save: "Aufteilung speichern", rest: "Rest gleichmäßig aufteilen", undoAll: "Änderungen verwerfen", saved: "Aufteilung gespeichert ✓", unset: "Noch nicht zugeteilt", later: "Die Hizbs werden nach dem Beginn der Khatma aufgeteilt.",
    oldGroup: "Diese Gruppe wurde mit einer alten Version von SABILI erstellt und kann nicht mehr beginnen. Erstelle eine neue Gruppe.",
    to: (n) => `Zugeteilt an \u2068${n}\u2069`, given: (c) => `Hizbs: ${c}`, left: (c) => `Noch nicht zugeteilte Hizbs: ${c}`,
    nf: "Code nicht gefunden", st: "Die Khatma hat bereits begonnen, ein Beitritt ist nicht mehr möglich", fu: "Die Gruppe ist voll"
  };

  // reader, "Read the Quran" section, Content Sources
  const reader = {
    hizb: (n) => `Hizb ${n}`, close: "Leseansicht schließen", settings: "Leseeinstellungen", done: "Fertig",
    translation: "Übersetzung", choose: "Übersetzung wählen", back: "Zurück", loadingList: "Übersetzungen werden geladen…",
    pickNote: "Die Sprache der Übersetzung ist unabhängig von der Sprache der Oberfläche. Namen und Versionen wie von QuranEnc.com veröffentlicht.",
    someMissing: "Einige Übersetzungen fehlen, weil ihre Angaben nicht von QuranEnc.com geladen werden konnten. Prüfe deine Verbindung.",
    showArabic: "Arabischen Text anzeigen", arabicSize: "Größe des arabischen Textes", textSize: "Größe der Übersetzung", smaller: "Kleiner", larger: "Größer",
    loading: "Der Hizb wird geladen…", loadingPart: (a, b) => `Wird geladen: ${a} von ${b}`, retry: "Erneut versuchen",
    footnotes: "Fußnoten", resumed: (k) => `Fortgesetzt bei Vers ${k}`, fromStart: "Von Anfang an",
    verses: (a, b) => (a === b ? `Vers ${a}` : `Verse ${a} bis ${b}`),
    hafs: "Verszählung nach Hafs", source: "Koranübersetzungen bereitgestellt von", version: "Version", open: "Diese Übersetzung auf QuranEnc.com öffnen",
    about: "Quelle", structure: "Hizb-Grenzen und Surennamen: Tanzil.net (CC BY)",
    outdated: (v) => `Das ist die auf deinem Gerät gespeicherte Fassung (Version ${v}). Die neuere Version konnte nicht geladen werden.`,
    mark: "Als gelesen markieren", markHint: "Das Lesen allein markiert diesen Hizb nicht. Tippe auf die Schaltfläche, wenn du fertig bist.",
    marked: "✓ Dieser Hizb ist als gelesen markiert", undoMark: "Rückgängig", saving: "Wird gespeichert…",
    slowSave: "Noch nicht bestätigt. Prüfe deine Verbindung und lass SABILI geöffnet.",
    notShared: "Dieser Hizb ist noch nicht zugeteilt. Der Gruppengründer teilt die Hizbs auf.",
    freeHizb: "Dieser Hizb ist frei. Übernimm ihn in deiner Gruppe, um ihn als gelesen markieren zu können.",
    notYours: (name) => `Dieser Hizb ist \u2068${name}\u2069 zugeteilt. Du kannst ihn lesen, aber nur diese Person kann ihn markieren.`,
    suraFailed: "Diese Sure konnte nicht geladen werden.",
    errors: {
      offline: "QuranEnc.com ist nicht erreichbar. Prüfe deine Verbindung und versuche es erneut.",
      server: "QuranEnc.com antwortet gerade nicht. Versuche es gleich noch einmal.",
      invalid: "Der Inhalt kam unvollständig an. Zum Schutz des Textes wird er nicht angezeigt.",
      "not-found": "Dieser Inhalt ist auf QuranEnc.com derzeit nicht verfügbar.",
      "not-approved": "Diese Übersetzung ist in SABILI nicht freigegeben."
    },
    unknown: "Etwas ist schiefgelaufen. Versuche es erneut.",
    hadith: {
      eyebrow: "Hadith des Tages", open: "Hadith und Erklärung lesen", hide: "Ausblenden", show: "Hadith des Tages anzeigen", arabic: "Arabischer Text", source: "Quelle", grade: "Authentizität", explanation: "Erklärung", hints: "Lehren", by: "Hadith-Inhalte bereitgestellt von", link: "Diesen Hadith auf HadeethEnc.com ansehen", close: "Schließen"
    },
    section: {
      nav: "Koran", eyebrow: "Lesen", title: "Den Koran lesen", all: "Alle 60 Hizb anzeigen", less: "Weniger anzeigen",
      sub: "Alle 60 Hizb auf Arabisch mit einer Übersetzung der Bedeutung, ohne Konto. Was du hier liest, wird nicht in der Khatma deiner Gruppe gezählt.",
      failed: "Die Leseansicht konnte nicht geöffnet werden. Prüfe deine Verbindung und versuche es erneut."
    },
    panel: {
      title: "Quellen der Inhalte", close: "Schließen", loading: "Wird geladen…", version: "Version", open: "Diese Übersetzung auf QuranEnc.com öffnen",
      intro: "SABILI zeigt Koranübersetzungen genau so, wie sie veröffentlicht wurden, ohne Änderungen und für alle kostenlos.",
      quranTitle: "Koran und Übersetzungen", quranBy: "Koranübersetzungen bereitgestellt von",
      unavailable: "Namen und Versionen einiger Übersetzungen konnten nicht geladen werden. Prüfe deine Verbindung und öffne diese Seite erneut.",
      meanings: "Eine Übersetzung gibt die Bedeutung des Korans wieder. Sie ist nicht der Koran selbst.",
      arabic: "Auch der arabische Text stammt von QuranEnc.com, in der Lesart nach Hafs. Die Basmala über einer Sure ist eine von SABILI ergänzte Überschrift, wie im Mushaf.",
      errors: "Wenn du einen Fehler in einer Übersetzung findest, melde ihn bitte QuranEnc.com über deren Website.",
      hadithTitle: "Hadithe", hadithBy: "Hadith-Inhalte bereitgestellt von", hadithNote: "SABILI zeigt nur Hadithe, die als sahih oder hasan eingestuft sind, mit Quelle und Einstufung, genau wie veröffentlicht.",
      structureTitle: "Hizb-Grenzen und Surennamen", structure: "Aus den Koran-Metadaten von Tanzil, unter einer Creative-Commons-Lizenz mit Namensnennung (CC BY).",
      fontTitle: "Schriften", font: "Eine geänderte und umbenannte Kopie von Amiri Quran unter der SIL Open Font License. Noto Nastaliq Urdu und Noto Sans Bengali werden unverändert unter derselben Lizenz für Urdu und Bengalisch verwendet.",
      licence: "Lizenztext", independent: "SABILI ist ein unabhängiges Projekt. Dass diese Inhalte mit Genehmigung verwendet werden, bedeutet nicht, dass ihre Anbieter SABILI unterstützen oder empfehlen."
    }
  };

  (window.SABILI_I18N ||= {}).de = { name: "Deutsch", short: "DE", dir: "ltr", locale: "de-DE", draft: true, app, groups, reader };
})();
