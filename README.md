# Screens Manager

A web app that sorts your screenshots. It installs on the iPhone Home Screen, with no App Store and no build step.

- Keep or toss: choose screenshots, swipe right to keep, left to toss. Nothing is saved until the end.
- Sort: the keepers are read, titled and filed on a shelf.
- Shelf: books you slide through, the centre one opens. Add, rename, recolour, describe or remove shelves, and move one or several screenshots at once.
- Learns from you: each move is saved as an example and used the next time the app reads. The list is in "edit shelves", and any example can be forgotten.
- Tidy up: the app checks each saved copy, then says which screenshots can be deleted from Photos and how much space that frees. A web app can't delete from Photos itself.
- Find them again by day, by shelf or by asking a question.
- Duplicates are spotted and removed from the app by holding a button.

## Data

Everything stays on the device (IndexedDB), and text is read on the device too. No screenshot is sent anywhere or stored in this repo.
Removing the app from the Home Screen erases the screenshots it holds. The originals stay in Photos.

## Install on iPhone

Open https://maddlyn-ops.github.io/screenshots/ in Safari, then Share, "Add to Home Screen".

## Files

- `index.html`: screens and styles
- `app.js`: interface, animations, import, duplicates
- `local.js`: on-device storage and reading, keyword search (English and French)
- `icons.js`: icons
- `sw.js`: offline support (network first, so updates arrive on opening)
- `lib/`: Tesseract.js and its French model, which also reads English. `fonts/`: Instrument Sans

The same files run the version hosted in Claude. There, `app.js` uses Claude's storage and Claude reads the images.
Shelf keys are stored in French (`billets`, `reçus`...) so existing data keeps working. The defaults are in `BASE` in `app.js`. Shelf changes and learned examples are saved in the `_prefs` record. In Claude, examples go into the reading prompt; on the phone, `guess` in `local.js` compares rare words, titles and shops.

## iPhone screen size

- The layout follows the height that is really visible (`#fit`), never `screen.height`.
- The status bar is opaque (`black`). The translucent one makes the installed app shorter on iOS 26 and 27 (WebKit 301108, 301994).
- Margins follow the safe areas (`--st` at the top, `--sb` at the bottom). Anything pinned to an edge must use them.

## Licences

Tesseract.js: Apache 2.0. Lucide icons: ISC. Instrument Sans: SIL OFL 1.1.
