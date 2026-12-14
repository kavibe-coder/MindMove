# Mind & Movement

A responsive, static academic-journal-style website for GitHub Pages.

## Files
- `index.html` — page structure and author/about sections
- `styles.css` — navy, white and cool-blue design; responsive layout and dark theme
- `articles.js` — article content, categories, reading times, featured status and references
- `script.js` — search, category filters, article reader dialog and theme toggle

## Publish on GitHub Pages
1. Create a public repository named `YOUR-USERNAME.github.io`.
2. Upload the five files in this folder to the repository root (not inside another folder).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/(root)`, then save.
6. Wait a few minutes and visit `https://YOUR-USERNAME.github.io`.

## Add an article
Open `articles.js` and duplicate an article object inside the `articles` array. Give it a unique `id`. Set:
- `title`: article title
- `category`: category name
- `date`: publication date
- `readingTime`: estimated minutes
- `featured`: `true` or `false`
- `excerpt`: short summary
- `body`: array of paragraphs and section-heading objects
- `references`: array of `{ label, url }` objects

Example body section:
`{ heading: "A section heading" }`
Example paragraph:
`"A paragraph of article text."`

Set `featured: true` for up to two articles to appear in Featured Reading. The category filters are generated automatically from article categories.

## Personalisation notes
The author profile currently uses the generic pseudonym **The Editor** and describes the author as a psychology and Sport, Exercise and Health Science student. You can change this wording in the About section of `index.html` without publishing your real name or identifying details.

## Important
- The example articles are starter drafts, not finished academic papers. Review, expand and fact-check them before publishing.
- Check every reference and citation, and cite the original research accurately.
- This is an educational publication, not clinical or medical advice.
- Avoid publishing private details about yourself or other people. Obtain appropriate permission before sharing identifiable stories, photographs or information about other students.
- Google Fonts are loaded online; the site falls back to system fonts if they are unavailable.
- No backend, tracking, comments, accounts or newsletter collection are included.
