# CLAUDE.md — rules for every session on this repository

## Who you are working with

The owner is **not a programmer**. Explain every change in plain language and in detail. Define technical terms the first time you use them (for example: "service worker — a small script the browser keeps that lets the app work offline"). Tell them exactly what to click or check to see a change.

## Branches (read this first)

- **`main` is the live site.** GitHub Pages publishes it to https://jcmld.github.io/tdprojectiondesigner/
- **All work goes on the working branch `tdprojectiondesigner-v1`.** Even when a session starts on a `claude/...` branch, switch to the working branch first:
  ```bash
  git fetch origin tdprojectiondesigner-v1
  git checkout tdprojectiondesigner-v1    # or: git checkout -B tdprojectiondesigner-v1 origin/tdprojectiondesigner-v1
  ```
  Commit and push there: `git push -u origin tdprojectiondesigner-v1`.
- **Push to `main` only when the owner says "push to main" or "make it live".** First check it is a clean fast-forward:
  ```bash
  git fetch origin main && git merge-base --is-ancestor origin/main tdprojectiondesigner-v1
  ```
  If that succeeds (exit code 0), run `git push origin tdprojectiondesigner-v1:main`. If it fails, **stop and tell the owner before doing anything**. **Never force-push `main`.**
- After every push to `main`, tell the owner: the site updates in 1 to 3 minutes; check the version number in the app header; if it still shows the old version, refresh the page (on an installed app, close and reopen it).
- A future v2 means a new branch `tdprojectiondesigner-v2` created from `main`, with version 2.00.

## What the project is

TD Projection Designer: for technical directors and projection leads planning edge-blended projection for corporate events. The user enters each screen's size, the projector and the grid (columns × rows); the app works out overlap and blend pixels, canvas resolution, and (in later versions) brightness, which lens reaches the throw, and power and signal.

Long-term goals: an 11×17 PDF drawing set with the title block "Prepared by John Morgan, Senior Technical Director, Encore"; an Excel equipment list; a content guide for creative teams; a projector map for the media server. Drawing set and pull list must be good enough to go straight into an advance. Page titles in PDFs use Title Case (capital first letter on every word).

### Files

- `index.html` — **the whole app** (HTML, CSS and JavaScript in one file). No build step, no package manager. Holds `const APP_VERSION`, shown in the header. Since 1.01 it uses the TD Designer layout (numbered steps, side panel, source tags) and builds the PDF drawing set / content guide with pdf-lib (CDN, exact version 1.17.1, listed in `CDN_FILES`) using the built-in PDF Helvetica font, and the .xlsx equipment list with its own small zip writer.
- `sw.js` — service worker (offline support). Page fetched network-first with a short timeout; everything else cache-first. Its `VERSION` must equal `APP_VERSION`.
- `manifest.webmanifest`, `icons/` and `favicon.ico` — make the app installable. The top-bar logo is the same icon embedded as a data URI (works offline).
- `fonts/` — Inter TTFs for the content guide only.
- Since 1.08 these follow TD LED Wall Designer v2.15: content guide `cgPages`/`cgChrome`/`cgCover`/`cgAll`/`cgWall`/`cgExport`/`cgTips`, `cgOrdered`/`cgRole`/`renderCGOrder` (screen ids in `S.cgOrder`, `s.cgRole`, `s.cgOff`), `cgSeams` (dotted lines at every projector image edge), `WNAMES`/`nameUI`, `equipmentXlsx` (per-screen columns + SUM), `PJ.canon` (ignores key order, `sel`, `id`, blank/false/NaN), top-bar `#tdSync`. New screens come from `newScreen()`; `repairScreen()` fills missing defaults on load.
- `README.md` — user-facing docs.
- Use **relative paths only** (the site lives in a sub-folder, `/tdprojectiondesigner/`).

## Decisions that must not be broken

### Data
- Projector, lens and power values come **only** from official manufacturer spec sheets. **Never invent or estimate a value.** If a value is missing, show it clearly as "missing" in the app.
- The projector/lens library is editable in the app.
- Since 1.07: `DEF_PJ` holds lumens, watts, body weight (no lens) and a resolution list (`res`, first = native) per model, with the source in `src`; `cage` (cage weight) is always blank in the code because it is not a manufacturer value. `DEF_LENS` has one entry per lens model with `tr` = {projectorKey: [min, max]} throw ratios from that body's official lens list, and `lb` lens weight (blank if not published). `LIBV` marks the library version; `migrate()` updates older saved projects (keeps user-typed values, maps old lens index to `ln` lens name).
- Weight per projector = body + lens + cage. Brightness multiplier: hot backup = projectors per position, cold backup = 1. Side-by-side spacing is the `sbs` rule (1.5 ft). Recommendation target is the `rec` rule (50 ft-L). Auto grid (`autoGrid`) only chooses columns/rows/overlap and then uses the unchanged Axion math.
- **Never commit Encore internal data** (inventory, SOP values) — the repository is public. The app lets the user load an Encore data file (JSON or Excel) that is stored on the device only.
- **Never commit passwords, API keys or private data.**

### Blend math
- Overlap %, blend pixels and canvas size must match **Axion's calculator**.
- Show the formula used next to each result.
- Every Axion example the owner gives is added to `AXION_TESTS` in `index.html` exactly as given. **Keep all self-tests passing.** If a change makes one fail, fix the math, never the test (unless the owner says the example was wrong).
- `INTERNAL_TESTS` are hand-checked arithmetic, not Axion data; label them that way.
- What the Axion PDFs showed (do not "fix" these):
  - Horizontal overlap is the input. Vertical overlap (rows > 1) is worked out from the screen shape: `round((rows × H − canvasW × screenH ÷ screenW) ÷ (rows − 1))`. This is the "Auto" vertical mode; "Manual" is an extra.
  - The overlap % Axion prints is the % **before** rounding to whole pixels (e.g. 1160.73 px → 96.7%, not 1161 px → 96.75% → 96.8%).
  - Pixel size = screen width ÷ canvas width (canvas width fitted to the screen width).
  - Axion test inputs and expected strings are copied from PDFs named "Axion_Displays_Projector_Blend_Configuration*.pdf".

### Storage
- Projects save on the device (localStorage now; IndexedDB if needed later) and can be saved/opened as project files. No account sync in v1.
- Since 1.05: **Sync across devices** through one file, `TD-Projection-Sync.json` (kind `tdprojectiondesigner-sync`), in the user's cloud folder. Same method, buttons and file layout as TD LED Wall Designer v2.04 (`SYNC` in `index.html`): linked file on Chrome/Edge (File System Access API, handle kept in IndexedDB `td-proj-sync`), Open/Save by hand on phones. Merge per project, newer `updated` wins, deletions kept in `idx.del`, placeholders skipped (`SYNC.blank`). A project's `updated` date changes only when its data really changes (`PJ.touch` compares; `PJ.apply(d,true)` stores the tidied project without counting it as a change).

### Offline
- Must install on phone and laptop and work fully offline, including (later) PDF and Excel export.
- Outside libraries load from a CDN with **exact version numbers** and are listed in `CDN_FILES` in `sw.js` so they are pre-cached at install.
- **System fonts only** for the app itself, no web fonts from the internet. Exception since 1.08: the Projection Media Content Creation Guide uses the Inter TTF files in `fonts/` (copied from TD LED Wall Designer, SIL Open Font License), loaded from this repo, precached in `sw.js` and embedded in the guide PDF (`FM`/`FN`, `toPDF`).

### Earlier version
- If the owner uploads the HTML of the earlier claude.ai artifact version, use it as a reference for features and layout, but rebuild under these rules.

## Checklist for every change

1. **Raise the version by 0.01** — `APP_VERSION` in `index.html` **and** `VERSION` in `sw.js` (they must match).
2. **Update `README.md`** and any in-app help text when visible behaviour changes.
3. **Test in a browser:** serve the folder with `python3 -m http.server`, load it with the pre-installed Playwright/Chromium (`require('playwright')`, do not install another), check for console errors, confirm the self-tests pass (`window.__selfTests.allOk === true`), check the version in the header, try the changed feature, and check a phone-width viewport (390 px) has no sideways scrolling.
4. **Commit** with the message `vX.YY: Short plain description` — one version per commit.
5. **Push** to the working branch `tdprojectiondesigner-v1`.
6. **Copy `index.html` to the session's scratchpad** as `tdprojectiondesigner-vX.YY.html` and send it to the owner so they can download and try it. Tell them what only works on the live site (installing, offline use, anything needing the service worker).

Then ask whether to put it live.
