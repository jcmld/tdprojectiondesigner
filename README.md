# TD Projection Designer

Edge-blended projection planning for corporate events, for technical directors and projection leads.

**Live app:** https://jcmld.github.io/tdprojectiondesigner/

Enter each screen's size, the projector's native resolution and the projector grid (columns × rows). The app works out the overlap, blend pixels and total canvas resolution, shows the formula behind every number, and draws a front view of each screen.

## What it does (version 1.00)

- **A show with a list of screens.** Add, duplicate and delete screens and give each one a name.
- **For each screen you enter:**
  - Screen size (width × height) in feet, inches, metres or millimetres (chosen once for the whole show).
  - Projector native resolution in pixels, for example 1920 × 1200. Take it from the manufacturer's spec sheet.
  - Grid: columns (projectors across) and rows (projectors high).
  - Horizontal overlap (between side-by-side projectors), either as a **%** of one projector's width or as **px** (pixels). Use the % / px switch. Switching converts the values so the result stays the same.
  - Vertical overlap (between stacked projectors, only with 2 or more rows): **Auto** by default. Like Axion's calculator, the app works out the vertical overlap that makes the canvas the same shape as the screen. Switch to **Manual** to type your own.
- **Results, each with its formula shown beside it:**
  - Blend pixels, horizontal and vertical: how many pixels each pair of neighbouring projectors share.
  - Overlap %, horizontal and vertical, shown to one decimal place the way Axion shows it: the % *before* the blend is rounded to whole pixels. The formula beside it also gives the actual % after rounding.
  - Total canvas resolution: the size of the picture the media server outputs across all projectors.
- **Screen and image** (Axion's method: the canvas width is fitted to the screen width): pixels per unit, pixel size in mm, each projector's image size and diagonal, blend zone size, screen diagonal, and canvas aspect ratio. If the image is taller than the screen (pixels fall off) or shorter (part of the screen is not lit), it says by how much and suggests the horizontal overlap that would match the screen shape (one click to use it).
- **Front-view diagram:** coloured boxes are projector images (P1 is top left, numbered across then down), striped areas are blend zones, the dashed outline is the screen, and darkened areas fall off the screen.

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

- The show saves **automatically on this device** (in the browser's storage). The **Saved on device** chip confirms it.
- **Save show file** downloads the show as a `.tdpd.json` file, to keep a copy, email it or move it to another device.
- **Open show file** loads one of those files (it replaces the show currently open).
- **New show** starts a blank show (it replaces the current one, so save a file first if you want to keep it).
- Nothing is sent anywhere. There is no account or cloud sync in this version.

## Installing and offline use

After the first visit with internet, the app works with **no connection** (show-site Wi-Fi is unreliable). The **Offline ready** chip in the header confirms the app is stored on the device.

To install it like an app:

- **Laptop (Chrome or Edge):** click **Install app** in the toolbar, or the install icon in the address bar.
- **iPhone / iPad:** open the live app in Safari, tap **Share**, then **Add to Home Screen**.
- **Android:** open the browser menu (⋮) and choose **Install app** or **Add to Home screen**.

Installing and offline use only work from the live site address above, not from a downloaded copy of the HTML file.

When a new version is published, the app picks it up the next time it opens with internet. The version number is in the header (for example **v1.00**).

## Data rules

- Projector, lens and power values come only from official manufacturer spec sheets. Missing values are shown as missing, never guessed.
- Company-internal data (inventory, SOP values) is never stored in this public repository.

## Coming in later versions

Projector and lens library, brightness, lens/throw selection, power and signal, an 11×17 PDF drawing set, an Excel equipment list, a content guide for creative teams, and a projector map for the media server.
