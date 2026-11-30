# Alois Wangechi — Portfolio

Single-page portfolio for Alois Wangechi, software engineer. React + TypeScript + Vite + Tailwind CSS, hosted on Vercel.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # navigation tests (Vitest + Testing Library)
npm run lint
npm run build      # type-check + production build into dist/
```

## How navigation works

The top nav never loads a new page. It changes which section the content panel shows.

- `src/sections/registry.ts` lists the five sections (id, tab label, terminal label, icon, image).
- `src/hooks/useHashSection.ts` keeps the active section in React state **and** in the URL hash
  (`/#projects`), so links can point at a section and Back / Forward work. Unknown hashes fall back to Home.
- `src/components/TopNav.tsx` is a WAI-ARIA tab list: arrow keys, Home and End move between tabs.
- `src/components/ContentPanel.tsx` renders one panel: the section image on the left (40%) and the section
  text on the right (60%), swapped together with a short fade. On mobile the image stacks above the text.
- Buttons inside sections (for example "View projects") call `navigate(id, { focusContent: true })`,
  which moves keyboard focus to the new section's heading.

To add a section: add its id to `SECTION_IDS`, an entry to `SECTIONS`, a component in `src/sections/`,
and map it in `src/sections/index.ts`.

## Content

Edit the files in `src/content/`. Text in `[brackets]` is placeholder copy. Put section images in
`public/images/` and set `image.src` in the registry (for example `/images/home.avif`). Put the CV at
`public/cv/Alois-Wangechi-CV.pdf`.

## Structure

```
src/
  App.tsx                 skip link, background, nav, panel
  components/             TopNav, ContentPanel, SectionImage, SectionHeading (+ tests)
  hooks/useHashSection.ts section state <-> URL hash
  sections/               registry + one component per section
  content/                profile, projects, skills (typed)
  index.css               Tailwind + design tokens + board background
vercel.json               security headers (CSP, HSTS, ...) and caching
```

## Deploy (Vercel, free Hobby plan)

1. Push this repository to GitHub.
2. On vercel.com, sign in with GitHub, then **Add New → Project** and pick the repo.
   Vercel detects Vite: build command `npm run build`, output folder `dist`.
3. **Deploy**. Every later push to `main` redeploys automatically.
4. Custom domain: Project **Settings → Domains**, add the domain, and copy the DNS record
   Vercel shows into your registrar (or into your `is-a.dev` JSON file).

Security headers (CSP, HSTS, …) and caching live in `vercel.json`.

## Next steps (from the PRD)

1. Animated motherboard background (canvas traces + light pulses, reduced-motion fallback)
2. Typewriter headline, project tag filter, section images
3. Contact form + `POST /api/contact` (Zod, Turnstile, rate limit, Resend)
4. SEO metadata, Lighthouse CI, launch
