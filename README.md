# Pocket (PocketHTML Web)

Phone-first home for all of Nick's tools, plus a tiny HTML editor and previewer.

## v0.3: Pocket home
- `/` is the home grid: every app in `tools/registry.json` and every HTML in the Library, with icons, search and a list view.
- The editor lives at `/edit/`. It has a Clear button (tap twice) and new files start blank.
- `/tools/` redirects home. See PLAN.md for what is next.

## v0.1
- Edit HTML in-browser
- Live preview via `iframe.srcdoc`
- Import `.html` / `.htm` / text files
- Export edited HTML
- Local autosave with `localStorage`
- Coding-symbol toolbar for mobile keyboards
- Offline installable PWA
- No backend, account, framework, or analytics

## v0.2: Library and Tools
- **Library**: every file you open, import or start is saved in this browser (IndexedDB). Tap Library to reopen or delete one. Opening the same file twice reuses its entry.
- **Tools** (`/tools/`): one list of everything made and in progress: tools hosted in this repo, other deployed apps, and drafts saved in the Library.
- Switching to Preview no longer reloads the page unless the code changed, so a tool that is mid-task keeps running. Refresh still forces a reload.
- The service worker is network first with a 3-second timeout: online, a new deploy shows up on the next load; on weak signal or offline, the cached copy opens instead of hanging. The app, the Tools hub and every hosted tool in `tools/registry.json` are cached on install, so they work offline even if never opened. Library files live in IndexedDB and open offline too.

## Adding a tool
Each hosted tool is one self-contained HTML file at `tools/<slug>/index.html`, listed in `tools/registry.json`.

```bash
node scripts/add-tool.mjs path/to/tool.html my-tool "My Tool" "What it does"
```

That copies the file, adds the registry entry at v1.0.0 (or bumps the patch version if the slug exists; `--minor` or `--major` for bigger bumps), and sets the date. Commit and push to `main`; Vercel deploys it to `/tools/my-tool/`. Git history per tool is linked from its card.

Statuses: `live`, `building`, `idea`. Apps deployed elsewhere are registry entries with `"kind": "app"` and a `url`.

## Handwriting passcode
Pocket OCR's "Read handwriting" button spends the Gemini key, so `api/read-handwriting.js` needs a passcode. Set `HANDWRITING_PASSCODE` in Vercel (Production), then redeploy. Without it, handwriting is locked for everyone. Reading print needs no passcode.

A browser remembers the passcode after one use. A private bookmark also works: `/tools/quick-ocr/#code=<passcode>`. Never publish that link.

## Run locally
Any static server works:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## iPhone
Deploy over HTTPS, open in Safari, then Share → Add to Home Screen.
