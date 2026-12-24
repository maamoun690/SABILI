// SABILI - gives the reader its text in the interface language (files ar.js, en.js, fr.js...).
// Changing the interface language never changes a translation the reader has chosen.
const all = () => window.SABILI_I18N;
export const readerLang = () => (Object.hasOwn(all(), document.documentElement.lang) ? document.documentElement.lang : "ar");
export const readerStrings = (lang) => all()[lang].reader;
export const readerDir = (lang) => all()[lang].dir;
