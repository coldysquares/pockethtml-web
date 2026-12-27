# Pocket apps plan

Working plan for making Nick's apps one place he can open from his phone, with phone and computer work kept in sync. Claude keeps this file current across sessions; read it before picking the work back up.

## Goal
- One home page (this repo's root) that opens every tool and every saved HTML, with icons.
- Phone apps work offline and store locally.
- Computer-only apps are listed too, and anything that can bridge to the phone does.
- Later: phone data syncs up when the computer is back online.

## Done
- 2026-11-07: Service worker falls back to cache after 3 s and precaches every hosted tool (PR #6).
- 2026-11-07: Root is now the Pocket home grid; the editor moved to `/edit/`; `/tools/` redirects home; old `/?doc=` and `/?src=` links forward to the editor. Clear button (tap twice). New files start blank. Registry lists 25 live apps with icons and groups.
- 2026-11-07: WAV to MP3 picker no longer uses `audio/*`, which iPhone can treat as a photo and video picker.

- 2026-11-07: PocketMP3 audio picker lists audio types instead of `audio/*`; its service worker was cache first with a fixed name, so deploys never reached the phone. Now network first with a 3 s timeout (pocket-mp3 PR).
- 2026-11-07: Registry `"offline": true` marks apps checked to open offline (PocketHTML, PocketPDF, PocketMP3). Home shows them with a green dot.

- 2026-11-07: Night Cruiser (merged from Nick's six versions) and Tape Deck added as hosted tools. Both share one offline audio library (IndexedDB `pocket-audio`), so music added in one plays in the other with no signal. Home has an Upload HTML tile that saves .html files to the Library.

- 2026-11-07: Rule from Nick: one best version of every product, never duplicates. Home collapses Library copies into one tile per project and folds drafts of hosted tools into the tool. Night Cruiser 2.0 rebuilt: new synth engine (supersaw, keys, FM bells, acid bass, layered drums, sidechain, tape wobble), song sections, motif-based melodies, drive-first layout.

- 2026-11-07: Pitchback now opens offline (pitchback-app PR, live). Astrograph offline code is merged in aster-graf but that Vercel project does not deploy from GitHub, so it is not live yet. Tabbycat's live site is a loader that pulls a pinned commit from jsDelivr, not the repo; making it offline needs a decision (see below).

- 2026-11-08: Every home tile was checked against Nick's Vercel project list (team nickberghane-8228s-projects) and, where the code is public, against the repo. NickOS is restored at nickos.app (nickos.vercel.app is someone else's). Clip Studio is restored as Clipwave Studio at clipwave-studio.vercel.app (clip-studio.vercel.app is someone else's). Local Tools is removed: local-tools.vercel.app is someone else's, and Nick's own local-tools project (local-tools-zeta.vercel.app) has no live page. The hiring site project (nick-berghane-hiring) also serves nickberghane.com. Never infer an address from a project name; take it from the project's domains.

- 2026-11-28: Every tile tested at phone size in a real browser: all 27 load. PocketMP3 transcription hung after the model download (GPU path); fixed in pocket-mp3 to use the CPU path, tested with a speech MP3 (about 9 s). Home now opens to 9 tested tools (`"home"` order in the registry), the 3 newest files, and one Everything else button for the rest. Login-gated apps (NickOS, STATERoom, Rhinoceros, Packet Now, Task Keeper) were not tested past their sign-in screens.

- 2026-12-24: Scrap Dealer added as a hosted tool (pocket_scrap_dealer, MUSIC folder). It stays one self-contained file and keeps its pile in localStorage (`scrap_dealer:state:v1`), so a copy already used in the editor preview on the same phone shares its notes. Notes from anywhere else come across with Utility > Export JSON, then Import JSON, which replaces the pile.

- 2026-12-24: Scrap Dealer 1.1 adds Shred, inspired by the Verbasizer (David Bowie's 1995 cut-up program): it cuts the dealt scraps into opening, middle and ending pieces and recombines them. Uses only words from the scraps and never changes them. Kept lines go to Combos.

- 2026-12-24: Scrap Dealer 1.2 adds Time Machine: a switch that deals each card from a different year, picking the year first (weighted by the square root of its size) so thin years still turn up.

- 2026-12-24: Pocket Jam 1.0.1. On iPhone every button could go dead: the first press waited on `AudioContext.resume()`, which iOS leaves pending unless a finished tap asks for it, and every later button waited on that same promise. Rule for any tool with sound: never await `resume()`; call it from `touchend` or `click` and carry on. Load, Play and Dream Bed moved to the top, and the message line stays in view.

- 2026-12-24: Pocket Jam 1.1. Nick couldn't work out how to use it, so the screen now runs in order (pick a song, play along, bend it, save it) with plain labels, real chord names, a Clear button instead of a hidden long press, and a key picker for when the detected key is wrong. Loop it starts playback by itself.

- 2026-12-24: Pocket Jam 1.1.1. Loops didn't repeat what was played. Listening only began on the next bar, so anything played right after tapping Loop it was lost; quick chord taps came back silent; chords came back in a different voicing; notes were moved to the grid. Now listening starts on the first note, chords and notes keep their real timing and voicing, and only drums are tidied. Tapping the button again while it waits cancels, and while it listens stops early.

- 2026-12-24: pocket_piano added as a hosted tool (MUSIC folder). Only a piano: two octaves (two stacked rows upright, one row sideways), notes ring by default, Lower and Higher move an octave. Record stores the notes in localStorage (`pocket_piano:takes:v1`) and renders a WAV when saved, so nothing records the microphone. Sound is a CC0 Steinway B from the Versilian Community Sample Library, embedded in the page so it works offline. Keep it to a piano; loops and songs belong in Pocket Jam.
- 2026-12-26: Surfwave Studio added as a hosted tool (AUDIO & VIDEO folder). The phone version of the Mac app: smooth harsh highs (the pocket_desheen sound), finish for loudness (the pocket_studio presets), double a vocal, before and after at matched volume, save MP3 or WAV. Runs on the phone. Pulling a vocal out of a full song stays on the Mac app. pocket_desheen is still listed until Nick says to retire it.

- 2026-12-26: Pocket Jam 2.0. It is now for jamming over beats it makes, one layer on screen at a time: Beat, Bass, Chords, Melody. The bass is played and looped like the other layers. Beats are drums only, rolled fresh from eight styles, and exactly 8 bars long. Nothing is snapped unless Quantize is on for that layer, and turning it off brings the played timing back. The band's clock and pitch ride on the tape position reported by TapeCore, so bending slows or speeds every layer together. The random replay of old sound (memory and ghost) is off unless the bend box is dragged up, and Stop silences everything. Loading a song moved to Settings.

- 2026-12-27: pocket_cmos added as a hosted tool (IMAGE folder), from Nick's sensor_sim_pocket_v2.html. Rule for any photo tool: don't use canvas `filter` (iPhone Safari ignores it), size effects from a fixed reference so the export matches the preview, and keep exports under 4096 x 4096 pixels.

## Offline survey (2026-11-07, from the live pages)
- Have a service worker: PocketPDF, PocketMP3, Aether Alchemist, Systems & Chaos Lab, Rhinoceros. Only PocketPDF and PocketMP3 are marked offline so far; the other three need a check.
- No service worker (need signal): Pitchback, Tabbycat, Local Songbook, Slopscore Lab, TED LAB, Wollohy Playground, Wollohy archive, Clip Studio, Local Tools, Wiki Constellation, Astrograph, GUVs, Saperli Popette, STATERoom, NickOS, Packet Now, Task Keeper.
- Picker scan: only PocketMP3, Slopscore Lab and WAV to MP3 used `audio/*`. Pitchback and Clip Studio set no `accept` in their first-load code; if their upload is the broken one, check the source.

## Next
1. Slopscore Lab audio picker (`audio/*`), once Nick decides whether it stays.
2. Add the same network-first service worker to the phone apps Nick uses most (start with Astrograph, Tabbycat, Pitchback).
2. Nick decides keep, merge or retire for each app (list below).
3. Mark each app phone, computer or both; add computer-only apps (local tools on the Mac) to the registry with `"where": "computer"`.
4. Real descriptions for the apps whose registry description is only their page title.
5. Sync design (see below).

## Decisions needed from Nick
| App | Question |
| --- | --- |
| Slopscore Lab | Nick unsure of its use beyond a toy. Keep, fold into Wollohy Playground or TED LAB, or retire? |
| Local Songbook vs Tabbycat | Both are songbooks. Merge into one? |
| Wiki Constellation | Three deployments: guvs.vercel.app/wiki-constellation, wiki-constellation.vercel.app, wiki-constellation-run.vercel.app. Which is the real one? |
| Wollohy, wollohy-twcp | Two deployments of the music archive. Keep one? |
| Saperli Popette, saperli-popette-byok | Two deployments. Keep one? |
| Portfolio sites | live-portfolio, nick-berghane-portfolio, nick-berghane-hiring, chronosaudit: sites, not tools, so not on the home grid. Confirm. |
| Writing sites | zweff-live, editorial-seed-preview (The Index), divergent-cognition, worried-about-me-lately, coconuthing-hut: add a SITES group? |
| Dead deployments | pocket-mp3-c89l, sketch-2-png, awd, tabbycat (404), constellation (402): delete from Vercel? |
| agent-scouts | Behind Vercel login. Keep private? |

| Tabbycat | Live site loads a pinned commit from jsDelivr. Option A: deploy the repo itself with offline support on the same domain (songs stay). Option B: move it into Pocket (offline, shared storage) but songs saved in the old site would need an export and import. |
| Astrograph | Is aster-graf (genealogy) the app Nick means by Astrograph? Its Vercel project needs a redeploy Claude cannot trigger without Vercel team access. |

## Sync design (draft, not built)
- Every Pocket app on the same origin shares one IndexedDB, so moving tools into this repo (`tools/<slug>/`) is the cheapest way to share a library between them.
- Apps on other origins cannot read this storage. Options: move them under this domain, or sync through a small store (GitHub repo, or a Vercel Blob or KV store) keyed to Nick.
- Phone writes locally first and queues changes; when online, pushes the queue. The computer pulls on start.
