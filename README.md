# HUMANOID COMIC (humanoidcomic.com)

> *Build the future. Panel by panel.* — The world's first comic made for the people who design and build humanoid robots.

## Stack
- **Next.js 15 (App Router, static `output: "export"`)** + **TypeScript** + **Tailwind CSS v4**
- **Framer Motion** + **GSAP ScrollTrigger** (with full `prefers-reduced-motion` support)
- **24 generated graphic-novel illustrations** encoded to **AVIF**, **WebP**, and **JPG** with responsive `640w` variants

## Local Development
```bash
npm install
npm run dev
# Build static production export to ./out
npm run build
```

## Deployment
- **GitHub Pages (primary):** Pushing to `main` triggers `.github/workflows/pages.yml`, which builds `./out`, deploys to GitHub Pages with `public/CNAME` (`humanoidcomic.com`), and pings IndexNow.
- **Vercel (alternative):** Import the repository in Vercel with framework preset **Next.js** (or static output directory `out`) and attach `humanoidcomic.com`.

## Authoring New Issues (No Code Changes Required)
Issues are stored as JSON under `content/issues/` (see `content/issues/issue-1.json`):
```json
{
  "id": "issue-2",
  "number": 2,
  "title": "Hands Down",
  "panels": [
    {
      "id": "panel-1",
      "number": 1,
      "image": "/art/p03-hand-closeup",
      "alt": "Descriptive alt text",
      "sfx": "CLICK!",
      "sfxTone": "cyan",
      "balloons": [{ "speaker": "Ada Okafor", "text": "...", "position": "top-left", "style": "speech" }],
      "devNote": { "title": "...", "summary": "...", "tradeoff": "...", "reading": { "label": "...", "url": "https://..." } },
      "transcript": "Full accessible panel transcript."
    }
  ]
}
```

## Design Tokens & Prompts
- Design tokens: `src/styles/tokens.ts`
- All 24 art prompts, filenames, and alt texts: `PROMPTS.md`
