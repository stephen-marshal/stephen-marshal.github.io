# Stephen Marshall — CV site

Live at **https://stephen-marshal.github.io**

A personal CV site where the public sees only my name, headline, a quote and my LinkedIn link.
Visitors who sign in see the full CV, and each sign-in is recorded so I know who has viewed it.

Everything runs on free tiers: GitHub Pages hosts the site, and Firebase on the Spark plan handles sign-in and data.

---

## How it works

```
Visitor ──► stephen-marshal.github.io  (GitHub Pages: public login screen only)
               │
               │  "Continue with Google"
               ▼
           Firebase Authentication  ──►  signed-in user
               │
               ├─► Firestore  cv/content        → full CV HTML (readable only when signed in)
               └─► Firestore  visitors/{uid}    → name, email, provider, first/last visit, visit count
                                                  (only the owner can read the list)
```

- **The CV text is not in this repo.** It lives in Firestore and is only sent to signed-in users.
  The master copy is kept locally in `~/personal/cv-private/cv-content.html`. That folder is not in git, so back it up.
- **The Firebase config in `firebase-config.js` is public by design.** Access is enforced by the Firestore security rules, not by keeping the config secret.

### Files

| File | Purpose |
|---|---|
| `index.html` | Public page: top bar, intro panel, the project/writing/article cards, footer, the "View my resume" pop-up (sign-in buttons), and the container the CV loads into |
| `home.js` | Homepage look: builds one full-screen picture panel per card that has a `data-art` attribute (title, date and link are read from the card), holds the blueprint-style drawings (inline SVG, keyed by `data-art`), draws the right-edge scroll line, opens and closes the pop-up, and moves the Light/Dark switch into the top bar (footer on phones). Sign-in stays in `app.js`. |
| `app.js` | Handles sign-in, records the visit, then loads the CV from Firestore |
| `visitors.html` | Owner-only page: visitor table, plus a file picker to publish CV content |
| `firebase-config.js` | Firebase web config and the owner email |
| `style.css` | Styles, including light/dark theme and print layout |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |
| `blog/` | Public blog: `index.html` lists posts, one folder per post (`blog/<slug>/index.html`), shared `blog.css`. Diagrams are inline SVG. |
| `terminal.js` | Interactive `kubectl` terminal on the homepage. Public resources (engineer, linkedin, blog, articles, how-i-work, dog) work for everyone. CV resources (summary, skills, experience / `logs career`, certifications, education, writing) are read from the signed-in CV in `#cv`, and return a "Forbidden + sign in" message when signed out. Blog and article lists come from the homepage cards. **The public "How I Work" list is copied in `PRINCIPLES`; keep it in step with `cv-content.html`.** `app.js` sends `cv:auth` and `cv:ready` events to it. |
| `articles/` | Index of longer articles published on Medium (links out). Reached from the "Articles" button in the header. |
| `projects/` | One page per project that has no site of its own (`projects/<slug>/index.html`), styled like a blog post (`blog/blog.css`). Linked from its card in **Projects** on the homepage. |

### Add a Medium article
1. Add it to `articles/index.html`, newest first, with a two-line **Takeaway** and **Why read**.
2. Add a card to the **Articles on Medium** section in `index.html`. This section shows only when signed out.
3. Optional picture panel: add `data-art="<name>"` to the card and a drawing with that name to `ART` in `home.js`. The same works for any card in Projects or Latest writing. Cards without `data-art` get no panel, and only the first card per drawing gets one.
4. Commit and push.

### Add a project page
1. Copy `projects/kubeguide-coder/` to `projects/<slug>/` and edit it (it uses `../../style.css` and `../../blog/blog.css`).
2. Add a card to the **Projects** section in `index.html`, newest first, linking to `projects/<slug>/`. The terminal's `kubectl get projects` reads these cards: the first part of the meta line is the role, and a part starting with "Live" shows the project as Running.
3. Optional picture panel: `data-art="<name>"` on the card plus a drawing in `ART` in `home.js`.
4. Commit and push.

### Add a blog post
1. Copy an existing `blog/<slug>/` folder and rename it to the new slug, then edit the post.
2. Add it to `blog/index.html`, newest first.
3. Add it to the **Writing** section of `cv-content.html` and publish that through `visitors.html`.
4. Commit and push.

Kept locally in `~/personal/cv-private/` (not published):

| File | Purpose |
|---|---|
| `cv-content.html` | The full CV, which is the content you publish |
| `firestore.rules` | Firestore security rules |
| `firebase.json` | Firebase CLI project file, used to deploy the rules |
| `index-old-backup.html` | The original single-page public CV, kept for reference |

---

## Everyday tasks

### Update the CV
1. Edit `~/personal/cv-private/cv-content.html`.
2. Open https://stephen-marshal.github.io/visitors.html and sign in with the owner Google account.
3. Under **Publish CV content**, choose the edited `cv-content.html`. It goes live immediately.

Anything inside an element with `class="print-only"` (for example the **Personal details** section with email and phone) appears only in the downloaded PDF, not on the web page. The PDF always uses the dark theme and keeps links clickable. The signed-in CV and the PDF have no Projects section (the public homepage keeps it), and the Projects links are hidden there too. Skills groups each get their own colour from `style.css`; keep the `.skill-group` / `.chip` markup, because the terminal reads it.

### See who has viewed the CV
Open https://stephen-marshal.github.io/visitors.html and sign in as the owner.
You can also see the raw records in the Firebase console under **Firestore**, collection `visitors`.

### Change the public page (header, quote, sign-in screen, styling)
```bash
gh auth switch -u stephen-marshal          # this repo belongs to the personal GitHub account
cd ~/personal/cv-site
# edit index.html / style.css / app.js
git add -A && git commit -m "..." && git push
```
GitHub Pages updates about a minute after each push.

### Change the security rules
```bash
cd ~/personal/cv-private
# edit firestore.rules
npx firebase-tools --project stephen-marshall-cv deploy --only firestore:rules
```

### Delete a visitor's data (GDPR request)
In the Firebase console:
1. Delete their document under **Firestore**, collection `visitors`.
2. Delete their account under **Authentication**, on the **Users** tab.

---

## How it was set up (one-off, Nov 2026)

**Firebase** (console.firebase.google.com, signed in as the owner Gmail):
1. Created project `stephen-marshall-cv` on the **Spark (free)** plan, with Google Analytics turned off.
2. In **Authentication**, on the **Sign-in method** tab: enabled **Google**.
3. In **Authentication**, under **Settings** and then **Authorized domains**: added `stephen-marshal.github.io`.
4. Logged the CLI in with `npx firebase-tools login`.
5. Registered the web app: `npx firebase-tools --project stephen-marshall-cv apps:create WEB "CV site"`.
   Then printed its config with `apps:sdkconfig` and copied it into `firebase-config.js`.
6. Created the Firestore database in the console (**Standard edition**, location **europe-west2 (London)**, production mode).
7. Deployed the rules: `npx firebase-tools --project stephen-marshall-cv deploy --only firestore:rules`.

**GitHub** (personal account `stephen-marshal`):
1. Deleted the original public repo, because its history contained the full CV.
2. Recreated `stephen-marshal.github.io` from a fresh history containing only the login version. Pages serves the `main` branch root.
3. Signed in once at `/visitors.html` as the owner and published `cv-content.html`.

### Adding more sign-in options
The buttons are already in `index.html`. Turn them on by setting the provider to `true` in `ENABLED` in `app.js`.

- **GitHub:** create an OAuth App at https://github.com/settings/developers.
  Set the callback URL to `https://stephen-marshall-cv.firebaseapp.com/__/auth/handler`.
  Then paste the Client ID and Secret into Firebase under **Authentication**, **Sign-in method**, **GitHub**.
- **Microsoft:** register an app in the Azure portal (Entra ID), using the same callback URL.
  Then add its Application ID and secret under the Firebase **Microsoft** provider.
  Azure may ask for a card to verify your identity; the app registration itself is free.

---

## Costs and limits

Spark plan, with no card on file, so it cannot be charged:
- Firestore: 50k reads / 20k writes per day free
- Authentication: 50k monthly active users free

A CV site uses a tiny fraction of this. If Firebase ever suggests upgrading to **Blaze**, it isn't needed.

## Privacy

Decision (4 Dec 2026, owner): neither sign-in pop-up (View my resume, Cut the Knot) shows a privacy note, and there is no privacy page.
Sign-in still records name, email and visit times (plus answers and scores in the game), and Google's own sign-in screen shows that the name and email are shared.
This was chosen knowing that UK GDPR expects visitors to be told what is kept, why, for how long and how to ask for deletion. The previous wording is in git history if it is ever needed again.
Deletion requests are still handled as in **Delete a visitor's data** above.
