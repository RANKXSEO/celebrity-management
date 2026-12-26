# Working on this site

- Live pages contain no React. Anything interactive goes into `src/site.ts` or uses native HTML such as `<details>`.
- Run `npm run check && npm test && npm run build && npm run audit && npm run links` before a push. A push to `main` puts the site live within a few minutes (see `.github/workflows/deploy.yml`); it stops if one of them fails. The branch `live` holds the built files, never edit it by hand.
- New file types on the server must be added to `ALLOWED` in `public/api/update.php`, and the server needs the new version of that file first.
- No success rates, client numbers, ratings, response times or client quotes without proof from the owner. Removal, rankings and AI answers are never promised.
- A new page needs an entry in `scripts/keyword-map.json`, a title of up to 60 and a description of 70 to 155 characters, and links from at least three pages.
- Moved pages get a line in `redirects` in `src/routes.tsx`.
- Look: white ground, wine red accent, one typeface (Schibsted Grotesk); only the logo (`public/images/logo.svg`, `logo-light.svg` for dark ground) is drawn in a serif. `text-accent` adapts to light and dark ground. Buttons use `btn btn-main` or `btn btn-line`, page openings `page-head`, `page-title`, `lede`, widths `wrap`. No gold, no cream, no boxed card grids, no decorative AI pictures.
- Design and conversion skills are in `.claude/skills` (sources in `.claude/skills/SOURCES.md`).
