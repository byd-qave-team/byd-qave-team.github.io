# BYD Team Tap Pages

One GitHub Pages site holds every coworker's NFC tap page. Each person has a folder,
and all pages read one shared price list.

```
byd-team-pages/
├── index.html        theme chooser (send this link to coworkers)
├── prices.js         SHARED price list: edit once, every page updates
├── render.js         fills each page (don't edit)
├── .nojekyll         keeps GitHub Pages from skipping files
├── sample-clean/     Clean theme sample (light / teal)
├── sample-gold/      Gold theme sample (dark / gold)
└── juan-dela-cruz/   one folder per coworker (copy of their chosen sample)
```

Live links look like `https://byd-qave-team.github.io/<person-folder>/`.

---

## What to collect from each coworker

**Easiest: send them the Google Form → https://forms.gle/cvqTJuBh9eAoZdNcA**
Answers land in the Google Sheet "NFC Tap Page Details (Responses)" in your Drive.
(Built by `tap-page-form.gs`, saved as file TapPageForm.gs in your Apps Script "Untitled project".)

Or copy and send this message instead:

> Hi! Para sa NFC tap page mo, pakisend lang:
> 1. Full name (exact spelling sa card)
> 2. Title (e.g. Sales Consultant)
> 3. Mobile number na naka-Viber
> 4. Facebook page link
> 5. Instagram link (kung meron)
> 6. TikTok link (kung meron)
> 7. Theme: Clean o Gold? Tingnan dito: https://byd-qave-team.github.io/
> 8. Optional: sariling greeting (kung hindi, default na lang)
> 9. Headshot photo (malinaw, nakaharap, walang filter)

Before building, check:
- [ ] The number is active on **Viber** (the main button opens Viber)
- [ ] The Facebook link is their **Page**, not a personal profile (open it to check)
- [ ] Every link opens the right account
- [ ] Price, payment and what's included are agreed (card, page, price updates)
- [ ] They're OK with their number and links being on a public page

---

## Add a coworker

1. Copy `sample-clean/` or `sample-gold/` to a new folder named after them,
   lowercase with dashes: `juan-dela-cruz/`. **This folder name is their permanent link.**
2. In their `index.html`, edit only the box at the top:
   ```js
   const ME = {
     name:     "Juan Dela Cruz",
     role:     "Sales Consultant",
     phone:    "09171234567",
     facebook: "https://www.facebook.com/TheirPage",
     tiktok:   "https://www.tiktok.com/@theirhandle",
     instagram:"https://www.instagram.com/theirhandle/",
     photo:    "photo.jpg",
     hello:    "Hi! 👋 Salamat sa pag-tap. ..."
   };
   ```
   For a link they don't have, use `""` and that button or icon disappears.
   **Photo:** crop their headshot square (about 600×600, face in the upper middle), save it as
   `photo.jpg` in their folder, and set `photo: "photo.jpg"`. With no photo, the page shows their initials.
3. Remove the line `<meta name="robots" content="noindex">` so their page can show up in search.
4. Upload the folder to the repo (Add file → Upload files, drag the folder in).
5. Wait 1–2 minutes, open `https://byd-qave-team.github.io/juan-dela-cruz/` on your phone,
   and tap every button **before** writing the NFC chip or printing the QR code.

## Update prices (all pages at once)

Edit `prices.js`: change the prices and the `PRICES_AS_OF` date, then upload that one file.
Every coworker's page updates.

## Rules

- **Never rename** the organization, the repo or a person's folder after their card is made.
  Every link would break.
- If someone leaves, don't delete their folder. Replace their details with the showroom's
  number and Facebook page so old cards still reach BYD.

---

## One-time setup (on github.com, signed in as you)

1. Profile picture → **Your organizations** → **New organization** → **Free** plan.
2. Name it `byd-qave-team`. Pages will live at `byd-qave-team.github.io`.
   Choose carefully: it can't change once cards are out.
3. In the org, create a **public** repo named exactly `byd-qave-team.github.io`.
4. Upload everything in this folder (including `.nojekyll`).
5. Repo **Settings → Pages**: Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)`.
6. After 1–2 minutes, open `https://byd-qave-team.github.io/`. You should see the theme chooser.
