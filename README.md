# Stupidesigner Portfolio

Stupid name. Smart design. — React/Vite portfolio site with a live
Google Drive-powered thumbnail library.

## Run locally

```bash
npm install
cp .env.example .env      # then paste your Google Drive API key in
npm run dev
```

## One-time Google Drive setup

The thumbnail library fetches images live from Drive at runtime — no
images are bundled into the build.

1. [Google Cloud Console](https://console.cloud.google.com) → create/select a project
2. Enable the **Google Drive API** (APIs & Services → Library)
3. Create an **API key** (APIs & Services → Credentials)
4. Restrict it:
   - HTTP referrers: `stupidesigner.com/*`, `localhost:*/*`
   - API restriction: Google Drive API only
5. Put it in `.env` as `VITE_GOOGLE_DRIVE_API_KEY=...` (already gitignored)
6. Keep the Drive root folder shared "Anyone with the link — Viewer"

See `README_DRIVE_INTEGRATION.md` for the full data flow and how to add
a new client channel.

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the repo on [vercel.com](https://vercel.com) — it auto-detects Vite
3. **Project Settings → Environment Variables** — add:
   - `VITE_GOOGLE_DRIVE_API_KEY` = your key (same one from `.env`)
4. Deploy. `vercel.json` already handles SPA routing (`/library`, etc.)

No other config needed.

## Project structure

```
src/
  components/    UI components (common/, layout/, sections/, work/, library/)
  contexts/      DriveLibraryContext — fetches Drive data once, shares via context
  data/          driveApi.js, channelsMeta.js, driveChannelMap.js, constants
  pages/         HomePage, LibraryPage
  styles/        globals.css
```

- **Homepage** (`/`) — hero, work preview, process, testimonials, CTA
- **Thumbnail Library** (`/library`) — every category + channel, full grid.
  Deep-linkable: `/library?category=pov-history` opens straight to that
  section (used by the homepage's 2-image preview).

## Adding a new client channel

1. Create the channel's folder in the Drive root, drop images in
2. Add one line to `src/data/driveChannelMap.js`:
   `'New Channel Name': 'category-id'`

No component changes needed — see `README_DRIVE_INTEGRATION.md`.

## Images not loading?

Every image in the app renders through `SmartImage`
(`src/components/common/SmartImage.jsx`), which shows a loading shimmer,
automatically retries a second Drive CDN URL on failure, and only falls
back to a small placeholder mark if both fail. If you're still seeing
broken thumbnails, it's almost always one of:

- The Drive folder isn't shared "Anyone with the link"
- The API key's HTTP referrer restriction doesn't include your domain
- The API key ran out of quota (Google Cloud Console → APIs & Services → Quotas)
