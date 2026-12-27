# kamila-askarova-site

Personal site of **Kamila Askarova**, senior data analyst in credit risk at Uzum.

Built with React 19, Vite and Tailwind CSS v4. The page is prerendered at build time, so it
reads without JavaScript; React then hydrates it for the interactive parts. The look
comes from her own design, "The cutoff": a credit-score line you can drag (see [`design/DESIGN.md`](design/DESIGN.md)).

## Editing content

All copy lives in one typed file. There's no need to touch the components.

| File | Contains |
|------|----------|
| `src/lib/content.ts` | Name, links, roles, the Uzum analyses, thesis figures, skills, education, languages |
| `src/lib/cutoff.ts` | The made-up score curves behind the hero chart |
| `src/lib/swarm.ts` | The crowd scenes beside the Uzum analyses, in the same order as `uzum.results` |
| `src/lib/forecast.ts` | The made-up series behind the thesis illustration |
| `public/kamila.webp` | The portrait in About (480 × 600, from LinkedIn) |
| `public/og.png` | The link preview (1200 × 630) |

`npm test` checks that the Uzum analyses are told without figures, the thesis figures stay as
published, the roles are in date order and the illustrations behave.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173/profile/
npm test
npm run lint
npm run build    # type-check, build, prerender into dist/
npm run preview
```

Requires Node 22.12 or later.

## Deploy

`.github/workflows/deploy.yml` tests, builds and publishes to GitHub Pages on every push to `main`.
The base path comes from the repository name, so a project repo can be called anything. For a `<user>.github.io` repo, set the repo variable `SITE_BASE=/`.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

### Custom domain

1. Add DNS records: four `A` records to GitHub Pages' IPs (185.199.108–111.153) for the apex, or a `CNAME` to `<user>.github.io` for a subdomain.
2. Add `public/CNAME` containing the domain.
3. Under **Settings → Secrets and variables → Actions → Variables**, set `SITE_URL=https://yourdomain.com` and `SITE_BASE=/`.
4. Under **Settings → Pages**, enter the domain and tick **Enforce HTTPS**.
