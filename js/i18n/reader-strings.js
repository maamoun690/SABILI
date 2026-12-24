// SABILI - reader interface text. Changing the interface language never changes the translation.
const STRINGS = {
  ar: {
    hizb: (n) => `الحزب ${n}`, close: "إغلاق القراءة", settings: "إعدادات القراءة", done: "تم",
    translation: "الترجمة", choose: "اختر الترجمة", back: "رجوع", loadingList: "جارٍ تحميل قائمة الترجمات…",
    pickNote: "لغة الترجمة مستقلة عن لغة الواجهة. الأسماء والإصدارات كما ينشرها QuranEnc.com.",
    someMissing: "بعض الترجمات غير ظاهرة لأن بياناتها لم تصل من QuranEnc.com. تحقق من الإنترنت.",
    showArabic: "إظهار النص العربي", arabicSize: "حجم النص العربي", textSize: "حجم الترجمة", smaller: "تصغير", larger: "تكبير",
    loading: "جارٍ تحميل الحزب…", loadingPart: (a, b) => `جارٍ التحميل: ${a} من ${b}`, retry: "إعادة المحاولة",
    footnotes: "الحواشي", resumed: (k) => `تابعت من الآية \u2066${k}\u2069`, fromStart: "من البداية",
    verses: (a, b) => (a === b ? `الآية ${a}` : `الآيات من ${a} إلى ${b}`),
    hafs: "ترقيم الآيات حسب رواية حفص", source: "ترجمة معاني القرآن مقدَّمة من", version: "الإصدار", open: "فتح الترجمة في QuranEnc.com",
    about: "المصدر", structure: "حدود الأحزاب وأسماء السور: Tanzil.net (CC BY)",
    outdated: (v) => `هذه نسخة محفوظة على جهازك (الإصدار \u2066${v}\u2069). تعذّر تنزيل الإصدار الأحدث.`,
    mark: "تسجيل الحزب كمقروء", markHint: "القراءة وحدها لا تسجّل الحزب. اضغط الزر عندما تنهي القراءة.",
    marked: "✓ هذا الحزب مسجَّل كمقروء", undoMark: "تراجع", saving: "جارٍ الحفظ…",
    slowSave: "لم يُؤكَّد الحفظ بعد. تحقق من الإنترنت وأبقِ سبيلي مفتوحاً.",
    notYours: (name) => `هذا الحزب من نصيب \u2068${name}\u2069. يمكنك قراءته، لكن تسجيله خاص بصاحبه.`,
    suraFailed: "تعذّر تحميل هذه السورة.",
    errors: {
      offline: "تعذّر الاتصال بـ QuranEnc.com. تحقق من الإنترنت ثم أعد المحاولة.",
      server: "خدمة QuranEnc.com لا تستجيب حالياً. حاول بعد قليل.",
      invalid: "وصل محتوى غير مكتمل، فلم نعرضه حفاظاً على سلامة النص.",
      "not-found": "هذا المحتوى غير متوفر في QuranEnc.com حالياً.",
      "not-approved": "هذه الترجمة غير مفعّلة في سبيلي."
    },
    unknown: "حدث خطأ غير متوقع. أعد المحاولة.",
    section: {
      nav: "القرآن", eyebrow: "القراءة", title: "اقرأ القرآن", all: "عرض كل الأحزاب", less: "عرض أقل",
      sub: "ستون حزباً بالنص العربي مع ترجمة معانيه، دون الحاجة إلى حساب. القراءة هنا لا تُسجَّل في ختمة مجموعتك.",
      failed: "تعذّر فتح صفحة القراءة. تحقق من الإنترنت ثم أعد المحاولة."
    },
    panel: {
      title: "مصادر المحتوى", close: "إغلاق", loading: "جارٍ التحميل…", version: "الإصدار", open: "فتح الترجمة في QuranEnc.com",
      intro: "يعرض سبيلي ترجمات معاني القرآن كما نشرها أصحابها، دون أي تعديل، ومجاناً لكل المستخدمين.",
      quranTitle: "القرآن وترجمات معانيه", quranBy: "ترجمة معاني القرآن مقدَّمة من",
      unavailable: "تعذّر جلب أسماء بعض الترجمات وإصداراتها. تحقق من الإنترنت ثم أعد فتح هذه الصفحة.",
      meanings: "الترجمة تنقل معاني القرآن، وليست هي القرآن نفسه.",
      arabic: "النص العربي من QuranEnc.com أيضاً، برواية حفص. البسملة في أول السورة عنوان يضيفه سبيلي كما في المصحف.",
      errors: "إن وجدت خطأ في ترجمة، فأبلغ QuranEnc.com عبر موقعه.",
      structureTitle: "حدود الأحزاب وأسماء السور", structure: "من بيانات Tanzil الوصفية للقرآن، برخصة المشاع الإبداعي (CC BY).",
      fontTitle: "الخطوط", font: "نسخة معدّلة ومعاد تسميتها من خط Amiri Quran، برخصة SIL Open Font License. ويُستعمل Noto Nastaliq Urdu وNoto Sans Bengali بالرخصة نفسها للأردية والبنغالية، دون تعديل.",
      licence: "نص الرخصة", independent: "سبيلي مشروع مستقل. استعمال هذا المحتوى بإذن أصحابه لا يعني أنهم يتبنّون سبيلي أو يعتمدونه."
    }
  },
  en: {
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
      structureTitle: "Hizb boundaries and sura names", structure: "From the Tanzil Quran Metadata, under a Creative Commons Attribution licence (CC BY).",
      fontTitle: "Fonts", font: "A modified and renamed copy of Amiri Quran, under the SIL Open Font License. Noto Nastaliq Urdu and Noto Sans Bengali are used unmodified, under the same licence, for Urdu and Bengali.",
      licence: "Licence text", independent: "SABILI is an independent project. Using this content with permission does not mean that its providers endorse SABILI."
    }
  }
};
export const readerLang = () => (document.documentElement.lang === "en" ? "en" : "ar");
export const readerStrings = (lang) => STRINGS[lang] || STRINGS.ar;
