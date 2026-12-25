# Manual Testing Checklist

Open `index.html` in a browser.

1. Initial dashboard shows 8 books, 5 available, 3 borrowed and 7 categories.
2. Search `Atomic`: only Atomic Habits appears.
3. Search `Jane Austen`: Pride and Prejudice appears.
4. Choose category `Self-help`: only Self-help books appear.
5. Choose status `Borrowed`: only borrowed books appear.
6. Combine category `Self-help` and status `Available`: Deep Work appears.
7. Search a term that does not exist: empty-state message appears.
8. Clear search: results update immediately.
9. Click Reset filters: all 8 books return and filters return to defaults.
10. Resize to tablet/mobile widths: cards, toolbar and table remain usable.
11. Search with leading/trailing spaces: matching still works.
12. Confirm search input cannot exceed 60 characters.
13. Open browser developer console: normal interactions should not log errors.
