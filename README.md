# TD Projection Designer

Edge-blended projection planning for corporate events, for technical directors and projection leads.

**Live app:** https://jcmld.github.io/tdprojectiondesigner/

Enter each screen's size, the projector's native resolution and the projector grid (columns × rows). The app works out the overlap, blend pixels and total canvas resolution, shows the formula behind every number, and draws a front view of each screen.

## What it does (version 1.09)

### Version 1.09: new app icon
- New gold **TD PROJ** icon (projector with its beam on a screen) everywhere the app shows an icon: home screen and installed app, browser tab, Apple touch icon and the small logo in the top bar.


### Version 1.08: same standard as TD LED Wall Designer
- **New app icon** (gold TD with PROJ) on the home screen, browser tab and installed app, and a small copy of it in the top bar next to the app name (built into the page, so it shows offline too).
- **Project Dashboard:** the Project box comes first, with **Choose project** at the top, then New / Duplicate / Delete, then the project details. Totals come after.
- **Screen name drop-down:** House Left, Upstage Center, House Right, Delay 1, Delay 2, or **Custom name...** which shows a text box.
- **Tidier input form:** related inputs share a row, each new group starts a new row, and the boxes line up along the bottom of each row.
- **New screens get every default** (projector, lens, grid, redundancy, surface and so on), and older saved screens that are missing any of them are repaired when the project opens.
- **Sync fixes:** a project's "last changed" time only moves when its content really changes, so opening or viewing a project never makes it look newer. A **Reconnect sync file** button appears in the top bar on a laptop whose sync file is linked but not connected, and a **Sync file** button on iPhone / iPad.
- **Excel equipment list:** one count column per screen (named after it), then **Need (total)** as a SUM formula across those columns, then Spare %, Order, On ERF, Short / over and Note.
- **Projection Media Content Creation Guide** (Content Guide step), rebuilt in the same layout as the LED app's guide: light pages, navy and red, Inter type. Cover with a screen index, a Main Screens overview, a Delay And Other Screens overview, one page per screen with light dotted lines where each projector's image and blend zones are, Export Configuration and Helpful Tips. Use the arrows to set the screen order, and the drop-down to set each screen as Main or Delay / other (names with Delay, Prompter, Confidence or DSM start as delay / other). File name: "<Project> - Projection Media Content Creation Guide.pdf".


### Version 1.07: projectors, redundancy and weight
- **New projectors:** Panasonic PT-RQ25K and PT-RQ18K. Lumens, watts and body weight for every projector in the library are now filled in from the manufacturer's official spec pages (hover or tap a projector's name in the library to see the source).
- **Recommended projectors:** as soon as a screen size is entered, the Screen Designer lists the projectors that reach at least **50 ft-L** (change the target in Rules and Settings), fewest projectors first, then least power. Tap **Use** to apply one.
- **Feet by default:** new screens start in feet.
- **Projector count Auto:** enter a **minimum overlap %** and the app picks the fewest projectors (columns and rows) that give that overlap or more. Choose **Manual** to set columns and rows yourself.
- **Resolution per projector:** the resolution list shows only the resolutions the chosen projector supports (first one is native). Edit the list in the projector library.
- **Redundancy:** 1, 2 or 3 projectors per position, **stacked** or **side by side** (1.5 ft apart centre to centre; change it in Rules). **Hot backup** = all on, brightness adds up. **Cold backup** = standby, brightness counts one projector. Circuits always count every projector.
- **Lenses per projector:** each projector has its own lens list from the manufacturer's official lens list for that body, one entry per lens model (no duplicates). The lens choice can be **Auto**, which picks a lens that reaches your throw.
- **Weight = projector + lens + cage.** Projector and lens weights come from the manufacturer; the **cage weight** is yours to enter per model in the projector library. Anything not entered shows as missing.
- Projects saved with older versions are updated automatically when opened; values you typed are kept.

Version 1.06 shows the gold TD Projection icon in the top bar, next to the app name (as in TD Audio Designer). Version 1.05 added **Sync across devices** (see below). Version 1.04 updates the app icon to the gold TD logo with the PROJECTION wordmark. Version 1.03 finishes the install setup: black theme and background colour, a classic favicon.ico and the iPhone status-bar setting. Version 1.02 added the gold TD app icon (home screen, installed app, browser tab).

### Version 1.01

Version 1.01 brings the full TD layout (the same as TD LED Wall Designer and TD Audio Designer) and the drawing set, equipment list and content guide, all on top of the Axion-checked blend math from 1.00.

**Layout**

- **Top bar:** app name and version, project and save status, a warnings badge (tap it for the issue list), the **Self-tests** and **Offline ready** chips, **Install app** (when your browser offers it), Dark / Light, **Save file** and **Open file**.
- **Numbered steps on the left:** 1 Project Dashboard, 2 Screen Designer, 3 Brightness and Lens, 4 Projector Map, 5 Power and Signal, 6 Content Guide, 7 Equipment List, 8 Drawings and Outputs, 9 Rules and Settings. ☰ collapses the list; on a phone it slides out as a menu.
- **Side panel on the right:** on the screen steps (2 to 5) it shows the selected screen's key numbers and its checks; on the other steps it lists the issues on every screen (tap one to jump to it). On a phone it sits under the working area.
- **Source tags** on the numbers: *Manufacturer spec* (typed in from a spec sheet), *Calculated* (worked out by the app).

**Steps**

1. **Project Dashboard:** totals for the whole project and a schedule of every screen. Project name, venue, show #, PM #, projection designer and date (these go on the drawing title block). Saved projects: New, Duplicate, Delete, Save project file, Open project file.
2. **Screen Designer:** one tab per screen (× deletes it, with Undo) and a dropdown of all screens at the top. Enter the screen size (ft, in, m or mm), native resolution (FHD, WUXGA, 4K UHD, 4K+ or custom), orientation, columns × rows, stacking, horizontal overlap (% or px), vertical overlap (Auto or Manual), projector, lumens, lens, available throw and spares. Shows a front view with the blend zones, a plan view of the throw, the key results, and a **Formulas** card with the working behind every number.
3. **Brightness and Lens:** ft-L, nits and lux from rated lumens, stacking, derate and screen gain, against your target range. The lens list shows each lens's throw range and whether it reaches the available throw.
4. **Projector Map:** where each projector's image sits on the content canvas (X / Y in canvas pixels) and its blend widths. **Copy map for the media server** puts it on the clipboard.
5. **Power and Signal:** circuits, power, signal runs, media server outputs, splitters and frames.
6. **Content Guide:** export settings for the content team and the content-guide PDF.
7. **Equipment List:** the pull list for all screens with spare %, ERF quantities and short / over (Copy for Excel, or download an .xlsx). The **projector library** is here.
8. **Drawings and Outputs:** downloads and a preview of the drawing set.
9. **Rules and Settings:** brightness targets, derate, overlap bands, circuit size, and the self-test results.

**Downloads (all work offline once the app is installed)**

- **Drawing set (PDF, 11 x 17):** a cover with every screen, screen schedule and sheet index, then two sheets per screen: *Projection Overview* and *Projector Map And Checks*, with the title block "Prepared by John Morgan, Senior Technical Director, Encore". All screens, or just the selected one.
- **Equipment list (Excel .xlsx):** need, spare %, order, on ERF and short / over, with formulas.
- **Media content creation guide (PDF, 16:9):** canvas size and blend-seam pixel positions for each screen, all screens together, export settings and projection tips.
- **Projector map:** copied to the clipboard, ready to paste.
- **Project file (.json):** the whole project, to back up or move to another device.

**Projector, lens and power values**

The projector library (lumens, watts, body weight, resolutions) and lens library (minimum and maximum throw ratio per projector, lens weight) are filled in from the manufacturers' official pages (Panasonic and Barco). Projector Central could not be read by the build tools, so its lens lists were not used; every lens is from the manufacturer's own list for that projector. Values the manufacturer does not publish (some lens weights, the fisheye lens's throw ratio) and the cage weight stay **blank** and show as **missing**; the app never guesses them. Everything is editable.

### The formulas

Horizontal:

- Blend px = overlap entered in px, **or** round(native width × overlap % ÷ 100)
- Overlap % = blend px ÷ native width × 100
- Canvas width = columns × native width − (columns − 1) × blend px

Vertical, Auto (Axion's method):

- Target canvas height = canvas width × screen height ÷ screen width
- Blend px = round((rows × native height − target canvas height) ÷ (rows − 1))
- Canvas height = rows × native height − (rows − 1) × blend px

Vertical, Manual: the same as horizontal, using rows and native height.

With one column (or one row) there is no blend in that direction.

Screen and image: pixel size = screen width ÷ canvas width; projector image = native resolution × pixel size.

### Self-tests

Every time the app opens it checks the blend math against built-in examples. The **Self-tests** chip in the header shows the result (green = all pass). Click it to see each test. If any test fails, a red warning appears at the top of the page: do not use the numbers until it is fixed.

The math matches Axion's calculator. Each Axion "Projector Blend Configuration" PDF supplied is built in as a self-test that compares the app with the exact text Axion printed (canvas, horizontal and vertical overlap, aspect ratio, pixel size, projector image, diagonals). Version 1.00 includes four Axion examples plus six hand-checked arithmetic tests.

## Saving your work

- Projects save **automatically on this device** (in the browser's storage). The top bar shows when it last saved.
- You can keep several projects: pick one under **Saved projects** on the Project Dashboard, or use **New**, **Duplicate** and **Delete**.
- **Save file** downloads the project as a `.json` file, to keep a copy, email it or move it to another device. **Open file** brings a project file in as a new project (version 1.00 `.tdpd.json` show files open too).
- A show saved on this device by version 1.00 is brought into the first project automatically.
- Nothing is sent anywhere. There is no account or cloud sync in this version.
- Opening or looking at a project no longer changes its "last changed" date; only real edits do.

## Sync across devices

Keep every project on your laptop, phone and tablet with **one sync file**, `TD-Projection-Sync.json`, kept in a cloud folder all your devices can see (iCloud Drive, OneDrive, Google Drive or Dropbox). The **Sync across devices** card is on the **Project Dashboard**. It works the same way as in TD LED Wall Designer.

**On a laptop (Chrome or Edge)**

- First device: click **Create sync file** and save it in your cloud folder. Other laptops: click **Choose sync file** and pick that same file.
- From then on every change saves to the file automatically, a few seconds after you make it.
- Each time the app opens, the browser asks permission once: click **Sync now**.
- **Unlink** stops syncing on that computer (your projects stay on it).

**On a phone or tablet** (these browsers can't keep a file linked)

- When you start: tap **Open sync file** and pick `TD-Projection-Sync.json` from your cloud folder. Its projects merge into the app.
- When you finish: tap **Save sync file**. On a phone the share sheet opens: choose **Save to Files**, pick the same cloud folder and choose **Replace**. On other devices the file downloads; move it into the cloud folder, replacing the old one.

**How projects are merged**

- Project by project: when the same project was changed on two devices, the **newer change wins**.
- A project deleted on one device is deleted on every device, and an older sync file can't bring it back.
- Empty placeholders ("Untitled project" or "New project" with only the starter screen, and the untouched sample project) are not carried over.
- This app keeps no private data file on the device, so there is no "Include my data file" box (the LED app has one for its Encore data file).

## Install it as an app

TD Projection Designer is a PWA (progressive web app: a website that installs like an app, gets its own icon and window, and works without internet).

- **iPhone / iPad (Safari):** open https://jcmld.github.io/tdprojectiondesigner/ , tap **Share**, then **Add to Home Screen**. It opens full screen with a black status bar and the name **TD Projection**.
- **Android (Chrome):** open the address, tap the menu (⋮), then **Install app** (or **Add to Home screen**).
- **Laptop (Chrome or Edge):** open the address and click **Install app** in the app's top bar, or the install icon at the right of the address bar.

What makes it installable: `manifest.webmanifest` (name, black #000000 theme and background, "standalone" window, icons 192, 512 and a maskable 512), a 180 x 180 Apple touch icon, favicon.ico plus 16 and 32 px icons, the Apple home-screen tags, and `sw.js`, the service worker (a small script the browser keeps that lets the app open offline). Every file it needs, including the guide's Inter fonts, is saved on the device at install. All paths are relative, because the site lives in the `/tdprojectiondesigner/` folder.

## Installing and offline use

After the first visit with internet, the app works with **no connection** (show-site Wi-Fi is unreliable). The **Offline ready** chip in the header confirms the app is stored on the device.

To install it like an app:

- **Laptop (Chrome or Edge):** click **Install app** in the toolbar, or the install icon in the address bar.
- **iPhone / iPad:** open the live app in Safari, tap **Share**, then **Add to Home Screen**.
- **Android:** open the browser menu (⋮) and choose **Install app** or **Add to Home screen**.

Installing and offline use only work from the live site address above, not from a downloaded copy of the HTML file.

When a new version is published, the app picks it up the next time it opens with internet and offers **Reload now**. The version number is in the header (for example **v1.09**).

## Fonts

The app itself uses the device's own fonts. The Projection Media Content Creation Guide uses **Inter** (SIL Open Font License), from the `fonts/` folder of this repository, the same files as TD LED Wall Designer. They are saved for offline use and built into the guide PDF.

## Data rules

- Projector, lens and power values come only from official manufacturer spec sheets. Missing values are shown as missing, never guessed.
- Company-internal data (inventory, SOP values) is never stored in this public repository.

## Coming in later versions

Loading an Encore data file (inventory and SOP values, kept on your device only, never in this public repository), and account sync.
