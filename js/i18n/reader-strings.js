// SABILI - reader interface text. Changing the interface language never changes the translation.
const STRINGS = {
  ar: {
    hizb: (n) => `الحزب ${n}`, close: "إغلاق القراءة", settings: "إعدادات القراءة", done: "تم",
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
    unknown: "حدث خطأ غير متوقع. أعد المحاولة."
  },
  en: {
    hizb: (n) => `Hizb ${n}`, close: "Close reader", settings: "Reading settings", done: "Done",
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
    unknown: "Something went wrong. Try again."
  }
};
export const readerLang = () => (document.documentElement.lang === "en" ? "en" : "ar");
export const readerStrings = (lang) => STRINGS[lang] || STRINGS.ar;
