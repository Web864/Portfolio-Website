# Rabia Naz: portfolio

React 18 + Tailwind CSS + Framer Motion + React Router, built with Create React App and hosted on GitHub Pages at <https://web864.github.io/Portfolio-Website/>.

## Routes

| URL | Page |
| --- | --- |
| `/` | Home (animated hero, services, selected work) |
| `/services` | Services (anchors per service) |
| `/projects` | Projects (ProspectAI is the first card) |
| `/about` | About, skills, experience |
| `/contact` | Contact links and form |

## Scripts

```bash
npm install
npm start          # dev server
npm test           # tests
npm run build      # production build + postbuild step
```

`postbuild` (`scripts/prerender-routes.js`) writes one HTML file per route with its own title, description and canonical tag, plus `404.html`, so direct links and refreshes work on GitHub Pages.

## Editing content

- Contact details, LinkedIn and GitHub: `src/config/site.js`. Set `phone` (for example `+923001234567`) to show Call and WhatsApp buttons.
- Page titles and meta descriptions: `src/config/routes.json` (also update `public/sitemap.xml` when adding a page).
- Projects: `src/data/projects.js`.
- Contact form: set `REACT_APP_FORM_ENDPOINT` (Formspree, Web3Forms or similar) to send messages to a form service. Without it, the form opens the visitor's email app with the message filled in.
- If you move to a custom domain, change `homepage` in `package.json`, `SITE.url` in `src/config/site.js`, and the absolute URLs in `public/index.html`, `public/robots.txt` and `public/sitemap.xml`.

## Deploy

`npm run build`, then publish the `build` folder to the `gh-pages` branch (for example with the `gh-pages` package).
