# aakashvashishtha.com

Personal portfolio of Aakash Vashishtha. Built with **Next.js (App Router) + Tailwind CSS v4 + Motion**, statically exported and deployed to [aakashvashishtha.com](https://aakashvashishtha.com).

## Stack

- **Next.js 16** with `output: "export"`, so the site is fully static
- **Tailwind CSS v4**: theme tokens live in `app/globals.css` (`@theme`)
- **Motion** (`motion/react`) for scroll reveals and micro-interactions
- **Geist Sans / Geist Mono** fonts, self-hosted through the `geist` package
- **lucide-react** icons

## Editing content

All content (experience, projects, skills, education, interests, and so on) is in one typed file:

```
content/resume.ts
```

To update the site, edit that file. You don't need to touch the components.

## Structure

```
app/
  layout.tsx        Fonts, SEO/OpenGraph metadata
  page.tsx          Page composition (sections)
  globals.css       Tailwind theme, glow/grid effects, print styles
components/         Sidebar, MobileNav, ExperienceList, Projects, GlowCard, ...
content/resume.ts   All site content
public/             profile.jpg, favicon.ico
scripts/
  export-docs.mjs   Copies out/ -> docs/ (keeps CNAME, adds .nojekyll)
```

## Commands

```bash
npm install
npm run dev          # http://localhost:3000
npm run export:docs  # production build + copy to docs/ for GitHub Pages
```

## Deploying

GitHub Pages serves the `docs/` folder on `main`. Run `npm run export:docs`, then commit `docs/` and push.

`docs/.nojekyll` is required: without it, Jekyll would hide Next's `_next/` asset folder.

**Optional:** to use Vercel instead, import the repo there. It detects Next.js automatically, and you can point `aakashvashishtha.com` at it.

## PDF

The "Resume PDF" button calls `window.print()`. Print styles in `globals.css` switch to a light theme, hide navigation, and expand every collapsed section.
