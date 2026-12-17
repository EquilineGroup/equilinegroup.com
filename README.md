# Equiline Group Corporate Portal (`www.equilinegroup.com`)

Multi-page, data-driven corporate portal for **Equiline Capital Management LLC (d/b/a Equiline Group)** built with **Astro 5**, **Tailwind CSS v4**, custom inline vector **SVG** branding, and a **Cloudflare Worker** contact router.

## Architecture
- **Static Edge Pages (`src/pages/`):** Compiled to pure HTML/CSS in `./dist` via Astro and cached globally on Cloudflare's edge with zero SSR cold starts.
- **Data-Driven Expansion (`src/data/divisions.ts`):** All operating divisions are defined in a single TypeScript registry. Adding a new division automatically generates its dedicated `/<slug>` route, homepage card, navigation entry, footer link, and contact router option.
- **Serverless Contact Router (`worker/index.js`):** Handles `POST /api/route-inquiry` with origin checks, honeypot filtering, optional Cloudflare Turnstile verification, and Resend API delivery.

## Local Development
```bash
npm install --ignore-scripts.       # Prevent wrangler execution
npm run dev          # Astro dev server (UI preview)
```

To test both the static build and the live Cloudflare Worker endpoint locally:
```bash
cp .dev.vars.example .dev.vars   # Insert your RESEND_API_KEY
npm run cf:dev
```

## GitHub → Cloudflare Deployment
1. Push this repository to a **private** GitHub repository (e.g. `equilinegroup-portal`).
2. In Cloudflare Dashboard → **Workers & Pages → Create → GitHub**, connect the repository.
3. Configure build settings:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
4. Add runtime secret(s) under **Worker Settings → Variables and Secrets**:
   - `RESEND_API_KEY` (required for `/api/route-inquiry`)
   - `TURNSTILE_SECRET_KEY` (optional, if enabling Turnstile bot protection)
5. *(Optional)* If using Turnstile, add `PUBLIC_TURNSTILE_SITE_KEY` as a build environment variable in Cloudflare Workers Builds.

## Expanding the Site
- **Add a new subsidiary:** Add its entry to `src/data/divisions.ts`, add its color palette to `src/components/EquilineLogo.astro`, and add its target email mapping to `DIVISION_ROUTES` in `worker/index.js`.
- **Add standalone pages (e.g., `/governance`, `/press`):** Create a new `.astro` or `.md` file inside `src/pages/` and link it in `src/components/Navbar.astro` or `Footer.astro`.
