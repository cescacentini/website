# cescacentini.com

The personal website of Cesca (Francesca Romana Centini): a medical student in Milan (graduating June 2027), computational neuroscience researcher (consciousness, EEG, tDCS, The Virtual Brain) and multidisciplinary creator at the intersection of medicine, neuroscience and art. The site calls itself "my little digital garden": plain words on a page, plus objects.

## Stack
- Plain static site for **GitHub Pages**. No framework, no build step, no package.json. Open `index.html` through any static server (`python3 -m http.server`) to preview.
- `index.html`: the shell, header, footer and every page as a `<section class="view" data-view="…">`. The text-only pages (mystory, coaching, people, essays, the modern renaissance, library, caffé, home) are written directly here. They still carry the inline styles from the original design export, so move those into `css/style.css` whenever you touch a section.
- `js/data.js`: **all editable content** (`window.SITE`): travel/trips, case files, proposals, currently reading, library, tools, contact email.
- `js/app.js`: one IIFE with a hash router (`#/home`, `#/where`, `#/cases`, `#/cases/<no>`, `#/library`, …) and the dynamic pages: where, case files, books, tools, plus the book tooltip.
- `css/style.css`: all styles, with design tokens as CSS variables on `:root`.
- `assets/fonts/cesca.otf`: the custom display font "Cesca". `assets/img/{books,tiles,tools}`: images.

## Conventions
- Everything is lowercase in the copy (headings in the Cesca font are uppercase). Voice: warm, personal, a little playful ("the moka is on the stove").
- Palette: ink `#1b1b18`, green `#007a3d` (hover `#005c2e`), muted `#76756f`/`#8f8e88`, faint `#b9b7ae`, hairline `#e7e5dc`, soft `#f4f3ec`. White background.
- Type: `--display` (Cesca) for titles and "handwritten" accents, system sans for body, `--serif` (Georgia) for editorial headings in case files, `--mono` (Courier Prime from Google Fonts) for typewriter/file details.
- Layout: one centred column, max 760px, 22px side padding. Must work at 390px phone width.
- Motifs: physical objects on a page (illustrated tiles, book covers, folders, stamps, paperclips, torn paper).
- Accessibility: real `<button>`/`<a>`, 44px touch targets, `prefers-reduced-motion` honoured, `aria-pressed`/`aria-selected`/`aria-expanded` on toggles.
- No backend: every form opens the visitor's mail app (`mailto:` to centini.cesca@gmail.com). Anything that needs storage (live proposals, alerts when she's in a city) needs an external service.
- Books in `data.js` are `{ title, author, status?, cover? }`. No `status` means finished; otherwise `"started"` or `"to read"`. `cover` is a file in `assets/img/books/`; without one, `app.js` draws a cover with the title on it. `reading` is the nightstand and also shows on home.
- Dates in `data.js` are `YYYY-MM-DD`. The where page computes "today" in the visitor's browser, so it updates by itself.

## Pages
home · where (travel calendar: "currently in" card, timeline ribbon, coming-up list, "are we in the same city?" live match) · case files (three-drawer cabinet A–M / N–Z / PROPOSALS, folders filed by first letter of title, opened file with side tabs, ideas card and "take the case" slip, "propose a file" form) · tools i love · mystory (bio + cv timeline) · people i admire · the modern renaissance · coaching · essays · library (nightstand + face-out covers on planks, one row per theme; filters read / started / to read / everything, search, shelf picker, and a `<dialog>` card per book; from her Notion Resources database) · future of meaning (`#/meaning`, links to thefutureofmeaning.com) · caffé.

## Known placeholders
- Case files: `lookingFor`, `resources` and `ideas` are still `[bracketed]` placeholders.
- Social links on caffé and the modern renaissance pages and "my cv (pdf)" are `#`.

## Deploying
Push to the GitHub Pages repo. If the repo has a `CNAME` file (custom domain cescacentini.com), keep it.

## Book covers
The library's covers are packed into `js/covers.js` (file name → image) so the whole site stays under GitHub's 100-files-per-upload limit. It loads only when the library is opened. To add a cover, drop a jpg in `assets/img/books/` and name it in `js/data.js`: any cover that isn't in `covers.js` is read from that folder. After editing css or js, raise the `?v=` numbers in `index.html` so browsers fetch the new version.
