# Jake Gannon Portfolio

A personal portfolio site built with Next.js and designed for GitHub Pages.

Live site: <https://j-g-a-n-n.github.io/JakeGannon>

## Update the site

Most personal content lives in one file: [`src/data/resume.tsx`](src/data/resume.tsx).

- Edit the introduction, experience, education, skills, and project cards in `DATA`.
- Replace the headshot at `public/jake-gannon.jpg`.
- The Resume page is generated from the same editable content in `src/data/resume.tsx`.
- Add each project in the `DATA.projects` list with a unique `slug` and `details` sections. The project detail page is generated from that entry automatically.
- Add project photos to `public/projects/`, then set the project's `image`, `imageAlt`, and `imageCaption` fields. Use a path such as `/projects/bracket.jpg`; the GitHub Pages project path is added automatically.
- Use `src/app/` when changing how pages are laid out; use `src/components/` for reusable pieces.

See **CONTENT_GUIDE.md** for a copy-paste project template and a table of common edits.

## Run locally

Install Node.js, then run:

```sh
npm install
npm run dev
```

Open the local address printed by Next.js. To create a production build, run `npm run build`.

## Deploy to GitHub Pages

GitHub Pages is enabled with **GitHub Actions** as the deployment source. Changes pushed to `main` build and publish automatically. The workflow is in `.github/workflows/pages.yml`.

## Credits

This site was adapted from the portfolio project supplied by Marcel Dabek (`marceldabek.github.io`). The visual structure and starter components are based on that example; the profile content and personal assets here have been replaced with Jake Gannon's information. Please retain this credit when redistributing the adapted starter.
