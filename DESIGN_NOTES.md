# Design Notes — Library Dashboard

## Purpose
Provide a simple dashboard where a library administrator can review catalogue statistics and quickly find books.

## Layout and CSS
- Header uses Flexbox for brand, navigation and admin status.
- Four statistic cards use CSS Grid.
- Catalogue toolbar uses Flexbox and wraps on smaller screens.
- The book catalogue uses a semantic HTML table inside an overflow wrapper.
- Breakpoints at 800px and 520px adapt spacing, cards and navigation.

## Interactivity
Vanilla JavaScript filters the in-memory book array by title/author, category and availability. All filters work together and re-render on each input/change event. Statistics are calculated from the same data array.

## Reliability
- Required DOM elements are checked during initialization.
- Search input is limited to 60 characters.
- `try...catch` guards initialization, filtering and rendering.
- Errors are logged to the browser console with useful context.
- User-visible error messages are shown in the result area.
- DOM nodes are created with safe text APIs rather than inserting user input as HTML.

## Accessibility
Semantic landmarks, table headers, labels, screen-reader-only search label, live result count and visible text status badges are included. Reduced-motion preferences are respected.
