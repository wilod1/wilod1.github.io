# Wil's WebWorld

Personal website, hosted on GitHub Pages at https://wilod1.github.io.

Stack: Vite, React, TypeScript, React Router, CSS Modules.

## Commands

| Command          | Purpose                                         |
| ---------------- | ----------------------------------------------- |
| `npm run dev`    | Local dev server                                |
| `npm run build`  | Type-check, build to `dist/`, create `404.html` |
| `npm run lint`   | Run Oxlint                                      |
| `npm run format` | Run Prettier                                    |

## Structure

- `src/config/site.ts`: nav items, interest and project lists, and the under-construction list.
- `src/pages/`: one component per page.
- `src/components/`: nav bar, layout, tile grid, construction gate.

## Marking a page as finished

Delete its path from `underConstruction` in `src/config/site.ts`.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`. In the repo settings, set Pages > Source to "GitHub Actions".

`404.html` is a copy of `index.html`, so direct visits and refreshes on routes such as `/projects` still load the app.

## Construction sound

Place the audio at `public/audio/construction.mp3`. Source and licence: see `public/audio/CREDITS.md`.
