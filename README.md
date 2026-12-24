# Personal website

Built with [Astro](https://astro.build) and Tailwind CSS. Deployed to GitHub Pages on every push to `main`.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # production build into dist/
```

## Where to edit things

| What | File |
|---|---|
| Name, email, links, page title | `src/site.config.ts` |
| Bio paragraph | `src/content/about.md` |
| News items | `src/content/news.yaml` |
| Research positions (cards under Research) | `src/content/research.yaml` |
| Papers and posters (empty for now) | `src/content/publications.yaml` |
| Jobs, research positions, leadership | `src/content/experience.yaml` |
| Education | `src/content/education.yaml` |
| Honors and awards | `src/content/honors.yaml` |
| Projects (one file each) | `src/content/projects/*.md` |
| Headshot | add `src/assets/headshot.jpg` (or .png / .webp) |
| Resume / CV | replace `public/resume.pdf` / `public/cv.pdf` (export from Google Docs: File → Download → PDF) |
| Accent color and fonts | `src/styles/global.css` (`@theme`) |

### Adding a project
Create `src/content/projects/my-project.md`:

```md
---
title: My Project
summary: One line on what it does and one result.
tech: [Python, PyTorch]
featured: true        # show on the home page
order: 5              # lower comes first
image: ./my-project.jpg   # optional, put the image next to this file
imageAlt: What the image shows
links:
  code: https://github.com/you/my-project
---

## Overview
Longer write-up in Markdown.
```

If a content file has a mistake (a missing title, a bad date), `npm run build` fails with a message saying which file. The live site isn't touched until the build passes.

## Deploying

1. Push this folder to its own GitHub repository.
2. In the repo: **Settings → Pages → Source: GitHub Actions**.
3. Custom domain: add it under **Settings → Pages**, add the DNS records GitHub shows, then in `astro.config.mjs` set `site` to that URL and delete the `base` line.
4. Internal links must go through `url()` from `src/lib/url.ts` so they include the base path.
