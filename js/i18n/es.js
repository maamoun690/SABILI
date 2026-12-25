// SABILI - interface text: Español
// DRAFT: hidden from visitors until a native speaker has reviewed it. Then remove "draft: true" at the end.
(() => {
  const TOTAL = 60;
  const plural = (c, one, many) => `${c} ${c === 1 ? one : many}`;
  const hz = (c) => plural(c, "hizb", "hizbs");
  // calculator, home page, account window
  const app = {
    title: "SABILI | Tu compañero en el camino del bien", langLabel: "Idioma de la interfaz", themeLabel: "Modo claro u oscuro", closeLabel: "Cerrar", showPw: "Mostrar la contraseña",
    hzn: hz,
    navCalc: "Calculadora", navOpt: "Sugerencias", navGroups: "Grupos", eyebrow: "Tu compañero en el camino del bien",
    heroTitle: "Completen el Corán <em>juntos</em>,<br>con un plan a su medida.", heroText: "Calculen en segundos cuánto dura su khatma, creen un grupo y sigan el progreso en directo.",
    ctaCalc: "Calcular la khatma", ctaGroup: "Crear un grupo", chip1: "De 2 a 30 personas", chip2: "Por día o por semana", chip3: "Progreso en directo",
    calcEyebrow: "Calculadora", calcTitle: "Preparen su plan", people: "Número de personas", perLabel: "Hizbs por persona", day: "Por día", week: "Por semana",
    doneLabel: "Hizbs ya completados", reset: "Restablecer", share: "Compartir el plan", makeGroup: "Crear un grupo con este plan",
    resDur: "Duración de la khatma", resLeft: "Tiempo restante", resRate: "Lectura del grupo", resEach: "Parte de cada persona", progress: "Progreso", optEyebrow: "Sugerencias",
    gEyebrow: "Grupos", gTitle: "Una khatma en grupo, seguida en directo", gSub: "Inicia sesión, crea un grupo con el plan de la calculadora e invita a tus amigos con un solo enlace.",
    install: "Instalar la aplicación", installStep1: "Toca el botón Compartir del navegador (a veces está en el menú ⋯).", installStep2: "Elige «Añadir a pantalla de inicio».", installStep3: "Toca «Añadir».", installNote: "Es posible que tengas que iniciar sesión de nuevo en la aplicación.", installed: "Aplicación instalada ✓",
    footer: "Tu compañero en el camino del bien", login: "Iniciar sesión", signup: "Crear cuenta", authSub: "Conserva tus grupos y sigue el progreso desde cualquier dispositivo.",
    name: "Nombre visible", email: "Correo electrónico", pw: "Contraseña (mín. 6 caracteres)", d1: "día", w1: "semana",
    ringSub: "para completar la khatma", copied: "Enlace copiado ✓", shared: "Enlace del plan copiado ✓", finished: "Khatma completada 🎉",
    hz, ppl: (c) => plural(c, "persona", "personas"), hzr: (lo, hi) => `de ${lo} a ${hi} hizbs`,
    unit: (c, p) => (p === "day" ? plural(c, "día", "días") : plural(c, "semana", "semanas")), per: (p) => (p === "day" ? "por día" : "por semana"),
    mo: (m) => `≈ ${m.replace(".", ",")} meses`, last: (x) => `el último periodo solo tiene ${hz(x)}`, fin: (d) => `termina el ${d}`,
    optTitle: (n) => `Sugerencias para un grupo de ${n} personas`
  };

  // groups
  const groups = {
    account: "Cuenta", invite: "Enlace de invitación: inicia sesión y pulsa Unirse",
    notCfg: "Firebase no está configurado: revisa js/firebase-config.js", loginT: "Qué bueno verte de nuevo", signupT: "Crea tu cuenta", logout: "Cerrar sesión", myGroups: "Mis grupos",
    lockT: "Los grupos son para miembros", lockP: "Inicia sesión para crear un grupo o unirte al de tus amigos.", createT: "Crear un grupo", gname: "Nombre del grupo", create: "Crear el grupo",
    or: "o", joinT: "Unirse con un código", join: "Unirse", none: "Todavía no hay ningún grupo. Crea uno o únete con un código de invitación.", wait: "Faltan miembros por unirse", ready: "El grupo está completo, ya puedes comenzar la khatma",
    start: "Comenzar la khatma", members: "miembros", code: "Código", copyInv: "Copiar el enlace de invitación", done: "Completados", hizb: "Hizbs", prev: "Anterior", next: "Siguiente", you: "tú", read: "Leer", readErr: "No se pudo abrir el lector. El seguimiento de la khatma sigue funcionando.",
    needName: "Primero escribe un nombre para el grupo", creating: "Creando…", del: "Eliminar el grupo", delT: (n) => `¿Eliminar «\u2068${n}\u2069»?`, cancel: "Cancelar", delNow: "Eliminar definitivamente", deleting: "Eliminando…", deleted: "Grupo eliminado ✓",
    delP: (m, d) => `El progreso de la khatma (${d} de ${TOTAL}) se eliminará definitivamente${m > 1 ? " para todos los miembros" : ""}. Esta acción no se puede deshacer.`,
    plan: (n, k, p) => `Plan: ${app.ppl(n)}, ${hz(k)} por persona ${p === "day" ? "al día" : "a la semana"}`,
    doneT: (d) => `${d} de ${TOTAL} hizbs completados`, rng: (a, b) => (a === b ? `Hizb ${a}` : `Hizbs ${a} a ${b}`), period: (p) => (p === "day" ? "Día" : "Semana"), created: "Grupo creado ✓", joined: "Te has unido al grupo ✓",
    errs: { "auth/email-already-in-use": "Ese correo electrónico ya está en uso", "auth/invalid-credential": "Correo electrónico o contraseña incorrectos", "auth/invalid-email": "Correo electrónico no válido", "auth/weak-password": "La contraseña es demasiado débil", "auth/operation-not-allowed": "Activa Email/Password en Firebase", "permission-denied": "Las reglas de Firestore rechazan la operación: publica las reglas nuevas", "auth/network-request-failed": "Revisa tu conexión a Internet" },
    firstL: "Primer hizb", splitL: "Reparto de los hizbs", splitAuto: "Automático", splitFree: "Libre: cada miembro elige", pickT: "Elige tus hizbs", pickP: "Toca un número para tomar ese hizb o leerlo.", free: "Libre", mineT: "Tuyo", take: "Tomar este hizb", give: "Dejar este hizb", tooLate: "Otro miembro acaba de tomar este hizb", colon: ":",
    by: (n) => `Tomado por \u2068${n}\u2069`, took: (c) => `Hizbs tomados: ${c}`,
    splitOwner: "Por el creador del grupo", shareT: "Reparto de los hizbs", shareP: "El creador del grupo reparte los hizbs. Toca un número para leer ese hizb.", ownP: "Elige un miembro y luego toca sus hizbs. No olvides guardar.", save: "Guardar el reparto", rest: "Repartir el resto por igual", undoAll: "Deshacer los cambios", saved: "Reparto guardado ✓", unset: "Sin asignar", later: "Los hizbs se reparten después de comenzar la khatma.",
    oldGroup: "Este grupo se creó con una versión antigua de SABILI y ya no puede comenzar. Crea un grupo nuevo.",
    to: (n) => `Asignado a \u2068${n}\u2069`, given: (c) => `Hizbs: ${c}`, left: (c) => `Hizbs sin asignar: ${c}`,
    nf: "Código no encontrado", st: "La khatma ya ha comenzado y no es posible unirse", fu: "El grupo está completo"
  };

  // reader, "Read the Quran" section, Content Sources
  const reader = {
    hizb: (n) => `Hizb ${n}`, close: "Cerrar el lector", settings: "Ajustes de lectura", done: "Listo",
    translation: "Traducción", choose: "Elegir una traducción", back: "Volver", loadingList: "Cargando las traducciones…",
    pickNote: "El idioma de la traducción es independiente del idioma de la interfaz. Los nombres y las versiones son los publicados por QuranEnc.com.",
    someMissing: "Algunas traducciones no aparecen porque sus datos no llegaron desde QuranEnc.com. Revisa tu conexión.",
    showArabic: "Mostrar el texto árabe", arabicSize: "Tamaño del texto árabe", textSize: "Tamaño de la traducción", smaller: "Reducir", larger: "Ampliar",
    loading: "Cargando el hizb…", loadingPart: (a, b) => `Cargando: ${a} de ${b}`, retry: "Reintentar",
    footnotes: "Notas", resumed: (k) => `Continúas en la aleya ${k}`, fromStart: "Desde el principio",
    verses: (a, b) => (a === b ? `Aleya ${a}` : `Aleyas ${a} a ${b}`),
    hafs: "Numeración según Hafs", source: "Traducciones del Corán proporcionadas por", version: "Versión", open: "Abrir esta traducción en QuranEnc.com",
    about: "Fuente", structure: "Límites de los hizbs y nombres de las suras: Tanzil.net (CC BY)",
    outdated: (v) => `Esta es la copia guardada en tu dispositivo (versión ${v}). No se pudo descargar la versión más reciente.`,
    mark: "Marcar como leído", markHint: "Leer no basta para marcar este hizb. Pulsa el botón cuando lo hayas terminado.",
    marked: "✓ Este hizb está marcado como leído", undoMark: "Deshacer", saving: "Guardando…",
    slowSave: "Aún sin confirmar. Revisa tu conexión y mantén SABILI abierto.",
    notShared: "Este hizb aún no está asignado. El creador del grupo reparte los hizbs.",
    freeHizb: "Este hizb está libre. Tómalo en tu grupo para poder marcarlo como leído.",
    notYours: (name) => `Este hizb está asignado a \u2068${name}\u2069. Puedes leerlo, pero solo esa persona puede marcarlo.`,
    suraFailed: "No se pudo cargar esta sura.",
    errors: {
      offline: "No se pudo conectar con QuranEnc.com. Revisa tu conexión e inténtalo de nuevo.",
      server: "QuranEnc.com no responde en este momento. Inténtalo de nuevo en un momento.",
      invalid: "El contenido llegó incompleto. No se muestra para proteger la integridad del texto.",
      "not-found": "Este contenido no está disponible en QuranEnc.com en este momento.",
      "not-approved": "Esta traducción no está activada en SABILI."
    },
    unknown: "Algo salió mal. Inténtalo de nuevo.",
    hadith: {
      eyebrow: "Hadiz del día", open: "Leer el hadiz y su explicación", hide: "Ocultar", show: "Mostrar el hadiz del día", arabic: "Texto árabe", source: "Fuente", grade: "Autenticidad", explanation: "Explicación", hints: "Enseñanzas", by: "Contenido de los hadices proporcionado por", link: "Ver este hadiz en HadeethEnc.com", close: "Cerrar"
    },
    section: {
      nav: "Corán", eyebrow: "Lectura", title: "Leer el Corán", all: "Mostrar los 60 hizbs", less: "Mostrar menos",
      sub: "Los 60 hizbs en árabe con una traducción de los significados, sin necesidad de cuenta. Lo que leas aquí no se registra en la khatma de tu grupo.",
      failed: "No se pudo abrir el lector. Revisa tu conexión e inténtalo de nuevo."
    },
    panel: {
      title: "Fuentes del contenido", close: "Cerrar", loading: "Cargando…", version: "Versión", open: "Abrir esta traducción en QuranEnc.com",
      intro: "SABILI muestra las traducciones del Corán tal como fueron publicadas, sin cambios y gratis para todos.",
      quranTitle: "El Corán y sus traducciones", quranBy: "Traducciones del Corán proporcionadas por",
      unavailable: "No se pudieron cargar los nombres y las versiones de algunas traducciones. Revisa tu conexión y vuelve a abrir esta página.",
      meanings: "Una traducción transmite los significados del Corán. No es el Corán en sí.",
      arabic: "El texto árabe también procede de QuranEnc.com, según la lectura de Hafs. La basmala que aparece sobre una sura es un encabezado añadido por SABILI, como en el Mushaf.",
      errors: "Si encuentras un error en una traducción, comunícalo a QuranEnc.com a través de su sitio web.",
      hadithTitle: "Hadices", hadithBy: "Contenido de los hadices proporcionado por", hadithNote: "SABILI solo muestra hadices sahih o hasan, con su fuente y su grado, tal como fueron publicados.",
      structureTitle: "Límites de los hizbs y nombres de las suras", structure: "De los metadatos del Corán de Tanzil, con licencia Creative Commons de Atribución (CC BY).",
      fontTitle: "Fuentes tipográficas", font: "Una copia modificada y renombrada de Amiri Quran, con la licencia SIL Open Font License. Noto Nastaliq Urdu y Noto Sans Bengali se usan sin cambios, con la misma licencia, para el urdu y el bengalí.",
      licence: "Texto de la licencia", independent: "SABILI es un proyecto independiente. Usar este contenido con autorización no significa que sus proveedores respalden SABILI."
    }
  };

  (window.SABILI_I18N ||= {}).es = { name: "Español", short: "ES", dir: "ltr", locale: "es-ES", draft: true, app, groups, reader };
})();
