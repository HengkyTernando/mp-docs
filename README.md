# Mp — Offline Music Player Documentation

Static documentation site for **Mp — Offline Music Player**, built with [Astro](https://astro.build/), [Starlight](https://starlight.astro.build/), Tailwind CSS v4 (`@tailwindcss/vite` + `@astrojs/starlight-tailwind`), `astro-icon`, `astro-mermaid`, and [Pagefind](https://pagefind.app/) search.

> **Note on Tailwind integration**: Astro 7 requires Tailwind CSS v4 via `@tailwindcss/vite` and `@astrojs/starlight-tailwind` (`@astrojs/tailwind` v6 only supports Astro 3–5).

---

## Local Development

**Prerequisites:** Node.js `20+` and `pnpm`.

```bash
# Install dependencies
pnpm install

# Start local dev server
pnpm dev

# Build static site into dist/
pnpm build

# Preview production static build locally
pnpm preview
```

---

## Content Structure

Documentation lives in `src/content/docs/`:

- `index.mdx` — Landing page
- `404.mdx` — Custom 404 page
- `getting-started/` — Introduction, Installation, Build from Source, First Run
- `features/` — Library, Playback, Queue & Now Playing, Playlists, Theme & UI, Supported Audio Formats, Offline Behavior
- `user-guide/` — Scanning Your Library, Creating Playlists, Adjusting Theme, FAQ & Troubleshooting
- `developers/` — Architecture Overview, Tech Stack, Module Structure, Playback Flow, Dependency Injection, Code Conventions, API Reference
- `project/` — Changelog, Roadmap, Contributing, License, Credits

Sidebar navigation and site metadata are configured in `astro.config.mjs`, and Dark Material 3 + Cyan theme tokens live in `src/styles/custom.css`.

---

## Deploying to Cloudflare Pages

This site outputs pure static HTML/CSS/JS (`output: 'static'`) with no SSR or server-side functions.

### Option 1: Cloudflare Dashboard (Git Integration)

1. Push this repository to GitHub.
2. Open **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Select your repository and configure:
   - **Production branch**: `main`
   - **Build command**: `pnpm build`
   - **Build output directory**: `dist`
4. Under **Environment variables (optional)**, set `NODE_VERSION = 20` (also configured via `.node-version`).
5. Click **Save and Deploy**.

### Option 2: Wrangler CLI (Local Manual Deploy)

```bash
# Authenticate once with Cloudflare
pnpm exec wrangler login

# Build and preview locally using Cloudflare Pages runtime
pnpm build
pnpm cf:preview

# Deploy dist/ to Cloudflare Pages
pnpm deploy
```

`wrangler.toml` is preconfigured with `name = "mp-docs"`, `compatibility_date = "2024-12-01"`, and `pages_build_output_dir = "dist"`.

### Option 3: GitHub Actions (Automated CI/CD)

The workflow in `.github/workflows/deploy.yml` builds and deploys automatically on every push to `main`.

Add the following repository secrets in **GitHub → Settings → Secrets and variables → Actions**:

| Secret | Description |
| --- | --- |
| `CF_API_TOKEN` | Cloudflare API token with **Cloudflare Pages: Edit** permission |
| `CF_ACCOUNT_ID` | Your Cloudflare Account ID (found in the Cloudflare Dashboard sidebar) |
