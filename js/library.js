/*
Student Names: Zulfaruly Ali, Abay Isatay, Kazi Akhmed
Student IDs: 240116046, 240116017, 240116065
Course: PED 379 — Web Programming
Section: [Section number]
Assignment: Midterm 2 Project
*/
"use strict";

// Open Library search
const libraryOrigin = "https://openlibrary.org";
const coverOrigin = "https://covers.openlibrary.org";
const resourceForm = document.getElementById("resource-form");
const resourceQuery = document.getElementById("resource-query");
const resourceSubmit = document.getElementById("resource-submit");
const resourceStatus = document.getElementById("resource-status");
const resourceResults = document.getElementById("resource-results");

// A work ID starts with /works/OL, contains digits, and ends with W.
function isBookLink(key) {
  const prefix = "/works/OL";

  if (typeof key !== "string") {
    return false;
  }

  if (key.slice(0, prefix.length) !== prefix) {
    return false;
  }

  const last = key.length - 1;

  if (last <= prefix.length || key[last] !== "W") {
    return false;
  }

  for (let index = prefix.length; index < last; index++) {
    const character = key[index];

    if (character < "0" || character > "9") {
      return false;
    }
  }

  return true;
}

// Keep the book-shaped placeholder if Open Library has no image to show.
function hideMissingCover(event) {
  event.currentTarget.hidden = true;
}

function makeBookCover(book) {
  const cover = document.createElement("span");
  cover.className = "book-cover";

  if (Number.isInteger(book.cover_i) && book.cover_i > 0) {
    const image = document.createElement("img");
    image.alt = "Cover of " + book.title;
    image.loading = "lazy";
    image.addEventListener("error", hideMissingCover);
    image.src = coverOrigin + "/b/id/" + book.cover_i + "-M.jpg?default=false";
    cover.appendChild(image);
  }

  return cover;
}

// Add each usable book to the results list.
function renderBooks(books) {
  for (let index = 0; index < books.length; index++) {
    const book = books[index];

    if (!book || typeof book.title !== "string" || book.title.trim() === "") {
      continue;
    }

    if (!isBookLink(book.key)) {
      continue;
    }

    const item = document.createElement("li");
    const description = document.createElement("div");
    const link = document.createElement("a");
    const details = document.createElement("p");
    let author = "Author unavailable";

    description.className = "book-description";

    if (Array.isArray(book.author_name)) {
      const authorName = book.author_name[0];

      if (typeof authorName === "string" && authorName !== "") {
        author = authorName;
      }
    }

    link.href = libraryOrigin + book.key;
    link.textContent = book.title;
    details.textContent = author;

    if (Number.isInteger(book.first_publish_year)) {
      details.textContent = author + " · " + book.first_publish_year;
    }

    description.appendChild(link);
    description.appendChild(details);
    item.appendChild(makeBookCover(book));
    item.appendChild(description);
    resourceResults.appendChild(item);
  }
}

// The page shows this message and uses the state to choose its color.
function showSearchStatus(state, message) {
  resourceStatus.setAttribute("data-state", state);
  resourceStatus.textContent = message;
}

let activeSearch = null;

// Send the search to Open Library and handle the result.
async function searchBooks(event) {
  event.preventDefault();

  const query = resourceQuery.value.trim();
  if (activeSearch) {
    activeSearch.abort();
    activeSearch = null;
  }

  resourceResults.textContent = "";

  if (query.length < 2 || query.length > 80) {
    resourceSubmit.disabled = false;
    resourceSubmit.textContent = "Search books";
    resourceResults.setAttribute("aria-busy", "false");
    resourceQuery.setAttribute("aria-invalid", "true");
    showSearchStatus("invalid", "Enter a title or topic between 2 and 80 characters.");
    resourceQuery.focus();
    return;
  }

  resourceQuery.removeAttribute("aria-invalid");
  resourceSubmit.disabled = true;
  resourceSubmit.textContent = "Searching…";
  resourceResults.setAttribute("aria-busy", "true");
  showSearchStatus("loading", "Searching Open Library for “" + query + "”…");

  // Cancel the request after 12 seconds so a slow search can be retried.
  const controller = new AbortController();
  activeSearch = controller;
  const timeout = setTimeout(function () {
    controller.abort();
  }, 12000);

  try {
    const url = new URL(libraryOrigin + "/search.json");

    url.searchParams.set("title", query);
    url.searchParams.set("limit", "5");
    url.searchParams.set("fields", "key,title,author_name,first_publish_year,cover_i");

    // Wait for the server to respond, then read the JSON below.
    const response = await fetch(url, {
      signal: controller.signal
    });

    if (response.ok === false) {
      throw new Error("Open Library returned HTTP " + response.status);
    }

    const data = await response.json();

    // A newer search owns the results if the learner switched topics.
    if (activeSearch !== controller) {
      return;
    }

    if (!data || !Array.isArray(data.docs)) {
      throw new Error("Open Library returned an unexpected response");
    }

    renderBooks(data.docs);

    const count = resourceResults.childElementCount;

    if (count === 0) {
      showSearchStatus("empty", "No books found for “" + query + ".” Try a shorter title or a broader topic.");
    } else {
      let resultLabel = "results";

      if (count === 1) {
        resultLabel = "result";
      }

      showSearchStatus("success", count + " " + resultLabel + " from Open Library for “" + query + ".”");
    }
  } catch (error) {
    if (activeSearch !== controller) {
      return;
    }

    if (error && error.name === "AbortError") {
      showSearchStatus("error", "Open Library took too long to respond. Please try again.");
    } else {
      showSearchStatus("error", "Open Library could not be reached. Check your connection and search again.");
    }
  } finally {
    // This step runs after a success or an error.
    clearTimeout(timeout);

    if (activeSearch === controller) {
      activeSearch = null;
      resourceSubmit.disabled = false;
      resourceSubmit.textContent = "Search books";
      resourceResults.setAttribute("aria-busy", "false");
    }
  }
}
