# Day 5 Task 2 — Library Management Dashboard

An interactive Library Management System dashboard made with **vanilla JavaScript**, semantic HTML5 and CSS. It uses no JavaScript libraries or frameworks.

## Features
- Live search by book title or author.
- Filter by category and availability status.
- Combine search and filters; update results immediately.
- Reset all filters with one click.
- Dynamic statistics for total, available, borrowed books and categories.
- Responsive layout for desktop, tablet and mobile.
- Safe DOM rendering with `textContent` and `DocumentFragment`.
- Input validation, guarded operations and contextual console error logging.

## Run the project
1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Type in the search field or change category/status filters.
4. Click **Reset filters** to restore the full catalogue.

No npm install, build step or external JavaScript dependency is needed.

## Files
- `index.html` — semantic dashboard structure.
- `style.css` — responsive layout and visual styling.
- `script.js` — sample data, statistics, filtering, rendering and error handling.
- `DESIGN_NOTES.md` — layout and implementation decisions.
- `TESTING.md` — manual test cases.

## Error handling
Initialization, filtering and rendering use `try...catch`. Errors are logged with a `[Library Hub]` context label. The dashboard displays a helpful fallback message instead of silently failing. Search input is limited to 60 characters.

## Note
The dashboard currently uses sample in-memory book data. Refreshing the page restores the sample dataset. A future version can connect to a backend and persistent database for real library records.
