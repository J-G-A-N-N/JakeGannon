# Jake Gannon Portfolio

A personal portfolio site built with Next.js and designed for GitHub Pages.

## Update the site

Most personal content lives in one file: [`src/data/resume.tsx`](src/data/resume.tsx).

- Edit the introduction, contact links, experience, education, skills, and project cards in `DATA`.
- Replace the headshot at `public/jake-gannon.jpg`.
- The Resume page is generated from the same editable content in `src/data/resume.tsx`.
- Add project photos to `public/projects/` and refer to them with paths such as `/projects/bracket.jpg`.
- Use `src/app/` when changing how pages are laid out; use `src/components/` for reusable pieces.

## Run locally

Install Node.js, then run:

```sh
npm install
npm run dev
```

Open the local address printed by Next.js. To create a production build, run `npm run build`.

## Deploy to GitHub Pages

The workflow in `.github/workflows/pages.yml` builds and publishes the site when changes are pushed to the repository's `main` branch. In the repository settings, enable Pages with **GitHub Actions** as the build and deployment source.

## Credits

This site was adapted from the portfolio project supplied by Marcel Dabek (`marceldabek.github.io`). The visual structure and starter components are based on that example; the profile content and personal assets here have been replaced with Jake Gannon's information. Please retain this credit when redistributing the adapted starter.
