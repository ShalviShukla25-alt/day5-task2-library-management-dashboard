// Library Hub dashboard: vanilla JavaScript, live filters and guarded rendering.
"use strict";

(() => {
  const books = [
    { id: 1, title: "The Silent Patient", author: "Alex Michaelides", category: "Mystery", status: "available" },
    { id: 2, title: "Atomic Habits", author: "James Clear", category: "Self-help", status: "borrowed" },
    { id: 3, title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", status: "available" },
    { id: 4, title: "Ikigai", author: "Héctor García & Francesc Miralles", category: "Lifestyle", status: "available" },
    { id: 5, title: "A Brief History of Time", author: "Stephen Hawking", category: "Science", status: "borrowed" },
    { id: 6, title: "Pride and Prejudice", author: "Jane Austen", category: "Classic", status: "available" },
    { id: 7, title: "The Hobbit", author: "J. R. R. Tolkien", category: "Fantasy", status: "borrowed" },
    { id: 8, title: "Deep Work", author: "Cal Newport", category: "Self-help", status: "available" }
  ];

  const elements = {
    search: document.getElementById("searchInput"),
    category: document.getElementById("categoryFilter"),
    status: document.getElementById("statusFilter"),
    reset: document.getElementById("resetButton"),
    body: document.getElementById("bookTableBody"),
    empty: document.getElementById("emptyState"),
    count: document.getElementById("resultCount"),
    total: document.getElementById("totalBooks"),
    available: document.getElementById("availableBooks"),
    borrowed: document.getElementById("borrowedBooks"),
    categories: document.getElementById("categoryCount"),
    date: document.getElementById("todayDate")
  };

  function logError(context, error) {
    // Log details for debugging while keeping the dashboard usable.
    console.error(`[Library Hub] ${context}:`, error);
  }

  function validateElements() {
    for (const [name, element] of Object.entries(elements)) {
      if (!element) throw new Error(`Required page element is missing: ${name}`);
    }
  }

  function populateCategories() {
    const categories = [...new Set(books.map(book => book.category))].sort();
    categories.forEach(category => {
      const option = document.createElement("option");
      option.value = category.toLowerCase();
      option.textContent = category;
      elements.category.appendChild(option);
    });
  }

  function updateStats() {
    elements.total.textContent = books.length;
    elements.available.textContent = books.filter(book => book.status === "available").length;
    elements.borrowed.textContent = books.filter(book => book.status === "borrowed").length;
    elements.categories.textContent = new Set(books.map(book => book.category)).size;
  }

  function getFilteredBooks() {
    const query = elements.search.value.trim().toLowerCase();
    const category = elements.category.value;
    const status = elements.status.value;

    return books.filter(book => {
      const matchesText = book.title.toLowerCase().includes(query) || book.author.toLowerCase().includes(query);
      const matchesCategory = category === "all" || book.category.toLowerCase() === category;
      const matchesStatus = status === "all" || book.status === status;
      return matchesText && matchesCategory && matchesStatus;
    });
  }

  function renderBooks() {
    try {
      const filteredBooks = getFilteredBooks();
      const fragment = document.createDocumentFragment();

      filteredBooks.forEach(book => {
        const row = document.createElement("tr");
        const titleCell = document.createElement("td");
        const mark = document.createElement("span");
        mark.className = "book-mark";
        mark.textContent = book.title.charAt(0);
        mark.setAttribute("aria-hidden", "true");
        const title = document.createElement("span");
        title.className = "book-title";
        title.textContent = book.title;
        titleCell.append(mark, title);

        const authorCell = document.createElement("td");
        authorCell.textContent = book.author;
        const categoryCell = document.createElement("td");
        categoryCell.textContent = book.category;
        const statusCell = document.createElement("td");
        const statusBadge = document.createElement("span");
        statusBadge.className = `status ${book.status}`;
        statusBadge.textContent = book.status === "available" ? "Available" : "Borrowed";
        statusCell.appendChild(statusBadge);

        row.append(titleCell, authorCell, categoryCell, statusCell);
        fragment.appendChild(row);
      });

      elements.body.replaceChildren(fragment);
      elements.empty.hidden = filteredBooks.length !== 0;
      elements.count.textContent = `Showing ${filteredBooks.length} of ${books.length} books`;
    } catch (error) {
      logError("Could not render book catalogue", error);
      elements.count.textContent = "Something went wrong while loading books. Please try again.";
    }
  }

  function resetFilters() {
    elements.search.value = "";
    elements.category.value = "all";
    elements.status.value = "all";
    renderBooks();
  }

  function safeRender() {
    try {
      if (elements.search.value.length > 60) {
        elements.count.textContent = "Search must be 60 characters or fewer.";
        return;
      }
      renderBooks();
    } catch (error) {
      logError("Filter operation failed", error);
      elements.count.textContent = "Unable to apply filters. Please reset and try again.";
    }
  }

  function initialize() {
    try {
      validateElements();
      elements.date.textContent = new Intl.DateTimeFormat("en-IN", {
        weekday: "short", day: "numeric", month: "short", year: "numeric"
      }).format(new Date());
      populateCategories();
      updateStats();
      elements.search.addEventListener("input", safeRender);
      elements.category.addEventListener("change", safeRender);
      elements.status.addEventListener("change", safeRender);
      elements.reset.addEventListener("click", resetFilters);
      renderBooks();
    } catch (error) {
      logError("Dashboard initialization failed", error);
      const fallback = document.getElementById("resultCount");
      if (fallback) fallback.textContent = "Dashboard could not start. Refresh the page and try again.";
    }
  }

  initialize();
})();
