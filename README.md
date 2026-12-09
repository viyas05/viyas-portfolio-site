# Viyas S – VLSI Portfolio

React + Vite + TypeScript + Tailwind CSS + Lucide + Framer Motion.
All content lives in `src/data/`. You should rarely need to touch a component.

## Run it
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
```

## Where to edit what
| I want to change...                         | Edit this file                  |
|---------------------------------------------|---------------------------------|
| My name, hero text, buttons, About text     | `src/data/profile.ts`           |
| GitHub, LinkedIn, email, resume, contact    | `src/data/links.ts`             |
| Skills                                      | `src/data/skills.ts`            |
| Projects (add / edit / remove)              | `src/data/projects.ts`          |
| Learning journey                            | `src/data/journey.ts`           |
| Repositories in the GitHub section          | `src/data/repos.ts`             |
| Section order, titles, hide a section       | `src/data/sections.ts`          |
| Colours                                     | `src/index.css` (`:root` block) |
| Button / card / tag / badge styling         | `src/index.css` (`@layer components`) |
| Page title, description, social preview     | `index.html`                    |

Every data file starts with a comment explaining what to change. `PLACEHOLDER` marks values that are not real yet.

## Common tasks
**Add a project:** open `src/data/projects.ts`, copy a whole `{ ... }` block, paste it below, edit the text. The grid adjusts automatically.
**Remove a project:** delete its `{ ... }` block.
**Add a project image:** save it in `public/images/` (e.g. `or-gate.png`), then set `image: "/images/or-gate.png"`. Keep images under ~300 KB (use WebP or compressed PNG).
**Update links:** change the URLs in `src/data/links.ts` (hero, GitHub and Contact all update) and in each project's `links` list.
**Resume:** copy your PDF to `public/resume.pdf`.
**Change colours:** edit the `--color-*` values in `src/index.css`. Use "R G B" numbers, e.g. `34 211 238`.
**Hide a section:** set `enabled: false` in `src/data/sections.ts`.
**Add a skill category:** add `{ category: "Name", items: [{ name: "Tool" }] }` in `src/data/skills.ts`.

## Safe-edit tips
- Keep commas and quotes exactly as in the examples. If something breaks, `npm run build` shows the file and line.
- Icon names (`github`, `docs`, ...) are listed in `src/components/ui/icons.ts`.

## Deploy
Upload `dist/` to Netlify, Vercel or GitHub Pages (for Pages set `base` in `vite.config.ts`).
