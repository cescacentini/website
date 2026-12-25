# cescacentini.com

my little digital garden. plain words on a page, plus objects.

## edit the content
almost everything you'll want to change is in **`js/data.js`**:

- **where**: add a trip as one line in `travel.trips` (`place`, `start`, `end` as `YYYY-MM-DD`, a `note`, and `match` words people might type). `hidden: true` hides a trip without deleting it. `homeByMonth` and `homeFromDate` set what you're doing in milan between trips.
- **case files**: add a folder to `cases` (`no`, `title`, `status`, `color`, `summary`, `lookingFor`, `resources`, `ideas`). it goes into the a–m or n–z drawer by itself. proposals people email you go in `proposals` with `by: 'their name'`.
- **books**: `reading` is what's on the home page and on the nightstand in the library; `library` is the shelves, one line per book: `{ title: "…", author: "…" }`. add `status: "started"` or `status: "to read"` if it isn't finished, and `cover: "name.jpg"` for a picture saved in `assets/img/books/`. without a cover, the site draws one.
- **tools**: add a logo to `assets/img/tools/` and a line to `tools`.

the text pages (mystory, people i admire, coaching, the modern renaissance, essays, caffé) are written directly in `index.html`.

## preview
```
python3 -m http.server
```
then open http://localhost:8000.

## publish
push to the github pages repo. keep the `CNAME` file if the repo has one.

## Book covers
The library's covers are packed into `js/covers.js` (file name → image) so the whole site stays under GitHub's 100-files-per-upload limit. It loads only when the library is opened. To add a cover, drop a jpg in `assets/img/books/` and name it in `js/data.js`: any cover that isn't in `covers.js` is read from that folder. After editing css or js, raise the `?v=` numbers in `index.html` so browsers fetch the new version.
