# zakariaejaafari.github.io

Personal site for [Zakariae Jaafari](https://zakariaejaafari.github.io/en/) —
Software Engineer focused on Java/Spring backend systems and data engineering.

The content is sourced from professional experience and inspectable public
repositories; project metrics are published only when they have been queried or
reproduced.

**Live**

- English: [https://zakariaejaafari.github.io/en/](https://zakariaejaafari.github.io/en/)
- Français: [https://zakariaejaafari.github.io/fr/](https://zakariaejaafari.github.io/fr/)
- العربية: [https://zakariaejaafari.github.io/ar/](https://zakariaejaafari.github.io/ar/)

## What it contains

- A project map: each line is a public project, each stop a technology it uses
- Case studies for seven public projects, from ChantiePro to TransitPulse London
- Experience, skills linked to where they were used, education, certifications, contact
- English, French and Arabic, with light and dark themes
- English and French CV PDFs in `public/cv/` (the Arabic pages link to the English CV)
- Semantic HTML, JSON-LD, Open Graph, hreflang, sitemap, `robots.txt`

## Adding a project

1. Add an entry to `src/data/projects.ts` (colour, tier, stack, screenshots).
2. Add the short copy, figures and pipeline steps to `src/i18n/work.ts`.
3. Add the case study under `projectPages` in `src/i18n/en.ts`, `fr.ts` and `ar.ts`.

## Local development

Requires Node.js 22.12 or newer (CI uses Node 24).

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Licence

MIT. The portrait and the CV PDFs remain the author’s.
