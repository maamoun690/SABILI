# سبيلي | SABILI

Arabic-first, responsive partner challenge web app built with HTML, CSS, JavaScript and Firebase. Hosted on GitHub Pages.

## Features
- Arabic RTL by default, English LTR toggle
- Responsive mobile-first layout
- Shared Quran completion challenge: 60 hizb
- 30-day plan: 2 hizb total per day (one per partner)
- 15-day plan: 4 hizb total per day (two per partner)
- Firebase email/password authentication
- Invitation code pairing
- Firestore real-time shared progress
- Local preview without Firebase

## Run locally
Because the app uses JavaScript modules, run it through a local web server (not by opening `index.html` directly). For example, with VS Code Live Server.

## Firebase setup
1. Create a Firebase project at https://console.firebase.google.com/
2. Add a Web App.
3. Enable Authentication > Email/Password.
4. Create Firestore Database.
5. Copy the Firebase web config into `js/firebase-config.js`.
6. Publish `firestore.rules` in Firestore > Rules.
7. Add your GitHub Pages domain to Authentication > Settings > Authorized domains.

## GitHub Pages
1. Push this folder to a GitHub repository.
2. Open Settings > Pages.
3. Under Build and deployment, select Deploy from a branch.
4. Choose `main` and `/ (root)`, then Save.
5. Your site will be available at `https://YOUR_USERNAME.github.io/REPOSITORY_NAME/`.

## Important
The Firebase client config is intended for browser use. Security must come from Firestore Rules, not from hiding the config. Review and test rules before inviting real users. This starter is an MVP, not a fully audited production service.
