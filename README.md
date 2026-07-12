# Meher's Daily Health Tracker

A free, no-backend tracker: a bookmarkable web page that logs meals, a daily
checklist, and energy-drop episodes straight into a Google Sheet.

## How it works
`index.html` (hosted free on GitHub Pages) → sends data to → `apps-script.gs`
(a free Google Apps Script Web App) → writes a row into → your Google Sheet.

## Setup

### 1. Google Sheet
Create a spreadsheet named `Meher Health Tracker` with three tabs:
- **Meals** — headers: `Timestamp | Meal | Time Eaten | What She Ate | On Time`
- **Checklist** — headers: `Timestamp | Vitamin D | Prenatal | Afternoon Snack | Water Goal | Notes`
- **Energy Drops** — headers: `Timestamp | Time of Episode | Measured | Reading | How She Felt | Notes`

### 2. Apps Script backend
1. In the Sheet: **Extensions → Apps Script**
2. Paste in the contents of `apps-script.gs`
3. **Deploy → New deployment → Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Copy the deployment URL (ends in `/exec`)

### 3. The web app
1. Open `index.html`
2. Confirm the `SCRIPT_URL` matches your deployment URL
3. Push this repo to GitHub
4. In the repo: **Settings → Pages → Deploy from branch → main → / (root)**
5. GitHub gives you a URL like `https://yourusername.github.io/repo-name/`
6. Bookmark that URL on the phone — that's the app

## Notes
- All data lives in your own Google Sheet — nothing is stored anywhere else.
- To add charts or trends later, just build them directly off the Sheet.