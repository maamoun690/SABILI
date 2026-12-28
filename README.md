# سبيلي | SABILI

A web app for completing the Quran together: plan a khatma, share its 60 hizbs in a group, and read each hizb in the app.

**Live site:** https://maamoun690.github.io/SABILI/

## Features

- **Khatma calculator:** choose the number of people and hizbs per day or week, and see the end date.
- **Groups of 2 to 30 people:** invitation link or code, one shared khatma, progress updated live.
- **Your own order:** the khatma can start at any hizb, and the group creator decides how hizbs are shared: given to members one by one, shared automatically, or chosen freely by each member.
- **Quran reader:** the 60 hizbs in Arabic (Hafs numbering) with a choice of translations. It reopens at the last verse read.
- **Reading is not marking:** opening a hizb never marks it as read. Members press a button when they finish, and the app offers it only for their own hizbs.
- **Hadith of the day:** one sahih or hasan hadith about the Quran, with its source, grade and explanation. The card can be hidden.
- **Interface languages:** Arabic, English and French. German, Spanish, Indonesian, Urdu and Bengali are drafts awaiting review; add `?drafts` to the address to see them.
- **Installable:** it can be added to a phone or computer like an app.
- Light and dark themes, made for phones first.

## Built with

HTML, CSS and JavaScript modules, with no framework and no build step. Firebase Authentication and Cloud Firestore handle accounts and groups. GitHub Pages hosts the site.

## Run it locally

```bash
git clone https://github.com/maamoun690/SABILI.git
cd SABILI
python -m http.server 5500
```

Then open http://localhost:5500. Opening `index.html` directly does not work, because browsers block JavaScript modules on `file://` pages.

To use your own Firebase project:

1. Replace the values in `js/firebase-config.js`.
2. Turn on Email/Password sign-in.
3. Publish `firestore.rules` in the Firebase console.

The web `apiKey` in that file is public by design. Never commit a service account key.

## Project structure

| Path | Contents |
| --- | --- |
| `css/theme.css` | Look of the site, loaded after the other styles |
| `js/app.js` | Calculator, language and theme |
| `js/groups.js` | Accounts, groups and khatma tracking |
| `js/quran/` | Quran reader, translations and saved copies |
| `js/hadith/` | Hadith of the day |
| `js/i18n/` | One file of interface texts per language |
| `data/` | Hizb boundaries and sura names |
| `tests/` | Test pages to open in a browser |
| `firestore.rules` | Firestore access rules |

Khatma tracking does not depend on the reader: if QuranEnc.com or HadeethEnc.com is unavailable, groups keep working.

## Tests

With the local server running, open:

- `/tests/phase3a.html`: Quran data and translations
- `/tests/phase3b.html`: reader
- `/tests/phase3e.html`: translations
- `/tests/phase5.html`: hadith of the day
- `/tests/texts.html`: missing interface texts

## Content sources

- **Quran text and translations:** [QuranEnc.com](https://quranenc.com). Each translation is shown with its publisher and version.
- **Hadiths:** [HadeethEnc.com](https://hadeethenc.com).
- **Hizb boundaries and sura names:** [Tanzil.net](https://tanzil.net/docs/Quran_Metadata), CC BY.
- **Fonts:** a modified and renamed copy of Amiri Quran, Noto Nastaliq Urdu and Noto Sans Bengali, under the SIL Open Font License (see `assets/fonts/`).

QuranEnc.com and HadeethEnc.com content is used with written permission, free of charge and without changes to the text. The logos belong to their owners. SABILI is an independent project.

## Author

Maamoun Mares, computer science student at ISIMA Mahdia, Tunisia. GitHub: [@maamoun690](https://github.com/maamoun690)
