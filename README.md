# Gamedev Demos

A portfolio site for game development demos and experiments done using phaser js, hosted on GitHub Pages.

## Quick start

```bash
npm install
npm run dev
```

Open `http://localhost:5173/gamedev-demos/` in your browser.

## How to add a game

1. **Build your Phaser (or other) game** for production.

2. **Copy the build output** into `public/games/<slug>/` — the folder must contain an `index.html` at its root.

   ```
   public/games/
   └── space-shooter/
       ├── index.html
       ├── assets/
       └── ...
   ```

3. **Register the game** in `src/data/games.ts`:

   ```ts
   {
     slug: 'space-shooter',
     title: 'Space Shooter',
     description: 'A classic space shooter built with Phaser 3.',
     thumbnail: 'games/space-shooter/thumb.png', // optional; http(s) URLs also work
     width: 800,   // optional, defaults to 800
     height: 600,  // optional, defaults to 600
     // comingSoon: true,
     // comingSoonMessage: 'Optional custom placeholder text.',
     // externalUrl: 'https://example.com/my-game/', // iframe on Play page
     // openInNewTab: true, // with externalUrl: card opens the URL directly (skips Play iframe)
     // itchEmbedId: '12345', // itch.io HTML embed; Play iframes embed-upload/<id>
     // externalUrl: 'https://username.itch.io/my-game', // public page for “Open in external”
     // howToPlay: 'Move with the arrow keys.\n\nPress Space to jump.',
   }
   ```

4. **Optional — placeholder before files exist:** set `comingSoon: true` on an entry so the Play page loads `public/games/_coming-soon/index.html` (styled like the shell) and passes `title` plus optional `comingSoonMessage` as query params. When `public/games/<slug>/index.html` is in place, set `comingSoon: false` or remove the flag.

5. **Optional — external game URL:** set `externalUrl` to an `https://…` address.
   - **Default:** Play page iframes that URL, shows an **External** badge, and offers **Open in external** under the game.
   - **`openInNewTab: true`:** the Games card opens the URL in a new tab immediately (no iframe). Deep links to `/play/<slug>` show an **Open game** prompt instead.
   - `comingSoon` still wins if set.

6. **Optional — itch.io embed:** the public `https://username.itch.io/game` page cannot be placed in an iframe. Set `itchEmbedId` to the upload id from **Edit game → Distribute → Embed game** (`https://itch.io/embed-upload/<id>`). The Play page loads that embed, shows an **itch.io** badge, and puts an **Open in external** button under the game that opens `externalUrl` (the public game page). Set `width` and `height` to the game viewport from itch’s embed options; the 21px itch bar is added automatically.

7. **Run `npm run dev`** and open the Games tab to verify.

### Fullscreen on the Play page

The portfolio shell provides a **Fullscreen** control that requests browser fullscreen on the game **iframe**. If the Fullscreen API isn’t available or the request is denied (common on some mobile browsers), it falls back to an **immersive** mode: fixed full-viewport layout with an **Exit fullscreen** control and **Escape** to leave.

Games can also implement their own fullscreen (e.g. Phaser’s scale toggle) inside the iframe; the iframe already allows fullscreen via `allow="fullscreen"`.

### Phaser `base` path caveat

The Play page loads each game in an iframe at `/<repo>/games/<slug>/index.html`. If your Phaser build assumes asset paths relative to domain root (`/`), those paths will break under the repo sub-path.

To fix this, either:

- Configure your Phaser build tool's `base` / `publicPath` to `./` (relative).
- Or make sure all asset references in your game code use relative paths.

## Deployment

This repo uses **GitHub Actions** to build and deploy to GitHub Pages automatically on every push to `main`.

### First-time setup

1. Push this repo to GitHub under the name **`gamedev-demos`**.
2. Go to **Settings → Pages** and set the source to **GitHub Actions**.
3. Push to `main` — the workflow builds the site and deploys it.

Your site will be live at `https://<username>.github.io/gamedev-demos/`.

This site is live at: `https://kamindun.github.io/gamedev-demos/`

**Important:** You must enable Pages and choose **GitHub Actions** as the source *before* the first deploy. If the workflow fails with `Get Pages site failed` / `Not Found`, Pages isn’t enabled yet—open **Settings → Pages**, set **Source** to **GitHub Actions**, then re-run the workflow. You do **not** need a new git branch; this is a repository setting only.

The workflow builds with **Node.js 22** and sets `FORCE_JAVASCRIPT_ACTIONS_TO_NODE24=true` so GitHub’s JavaScript Actions (checkout, Pages deploy, etc.) run on **Node 24** ahead of the [June 2026 default](https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/), which avoids the Node 20 deprecation warning.



## Project structure

```
├── public/
│   └── games/            ← drop pre-built games here
│       └── <slug>/
│           └── index.html
├── src/
│   ├── components/       ← Layout, GameCard
│   ├── data/
│   │   └── games.ts      ← game registry
│   ├── hooks/
│   │   └── useTitle.ts
│   ├── pages/            ← About, Games, Play, NotFound
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── scripts/
│   └── copy-404.cjs      ← SPA fallback for GitHub Pages
├── .github/workflows/
│   └── pages.yml          ← CI/CD pipeline
├── vite.config.ts
└── package.json
```

## Tech stack

- **Vite** + **React** + **TypeScript**
- **React Router** (BrowserRouter with `basename`)
- **CSS Modules** for scoped styling
- **GitHub Actions** for CI/CD to GitHub Pages
