# [champini.net](https://champini.net)

This is my personal portfolio website.

It is built with [Astro](https://astro.build) and [TypeScript](https://www.typescriptlang.org).

The site contains info on my personal projects, experience, and whatever else I decide to add to it lol

### Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Pages live in `src/pages/`. Use `npm run check` to check types and `npm run build` to generate the static site in `dist/`. Use `npm run preview` to view the production build locally.

### Deployment
![Deploy](https://github.com/xchampini/xchampini.github.io/actions/workflows/deploy.yml/badge.svg)

This site also uses GitHub Actions to automatically build and deploy to GitHub Pages whenever changes are pushed to the main branch.
