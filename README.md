# celebrity-reputation-management.com

React + Vite as the editing tool, plain HTML as the result: one finished file per page and about 1 KB of script. Runs on All-Inkl (Apache + PHP, no Node.js).

- `npm install`, `npm run dev`: work locally
- `npm run build`: writes the site to `dist/`
- `npm run audit`: titles, descriptions, headings, links and structured data
- `npm run links`: hubs, anchor texts and one main keyword per page, report in `docs/internal-links.md`
- `src/routes.tsx`: all pages and redirects. Redirects become real 301 rules in `.htaccess`
- `src/data/`: texts. `src/seo/pageOverrides.json`: titles and descriptions
- `src/site.ts`: the only script on the live site (phone menu, form)
- `public/api/contact.php`: enquiry form. Emails contact@celebrity-reputation-management.com and stores requests in `api/_private/leads.csv`
- `.github/workflows/deploy.yml`: every change on `main` is built and checked, the finished files go to the branch `live`, and the server fetches them from there through `public/api/update.php`. No password or secret is needed. To publish by hand, open "Actions", "Deploy to All-Inkl", "Run workflow"
