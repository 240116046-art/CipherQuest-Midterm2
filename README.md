# CipherQuest — Escape the Academy

CipherQuest is an educational web application for university students who want short review sessions in computer science, mathematics, science, and history. Students work through five-question chambers, get feedback after every answer, and search a live book catalog for further reading.

- [Canva design reference](https://www.canva.com/design/DAHcpDsSckk/6oBnL31FWQegbZjbMHPECQ)
- [Live application](https://cipherquest-academy.smilingblueberry256.chatgpt.site)
- Public GitHub repository: [Add the team’s repository URL before submission]

## Run locally

Open a terminal in the project folder and serve the files with any static HTTP server. For example, with Python 3:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. No framework, package installation, API key, or build step is required. Internet access is required for live book searches. The quizzes, form, and progress dashboard run entirely in the browser.

## Project folder

```text
index.html           Page sections and links to the styles and scripts
styles.css           All styles, including sections, mobile layouts, and animations
app.js               Quiz, scoring, progress, and page setup
js/
  questions.js       Questions and explanations for the four chambers
  profile.js         Learner profile validation and storage
  library.js         Open Library requests and results
assets/
  fonts/             Pixel font and license
  images/            Maze and chamber illustrations
```

`index.html` loads the single external stylesheet. It loads the scripts in `js/` before `app.js`, which connects the buttons and forms and restores saved progress and profile details.

## Canva design and implementation

The Canva reference introduces a dark illustrated maze, the “Learn a little. Unlock a lot.” heading, and four subject cards. The website uses that same sequence and pixel lettering. The later library theme adds parchment panels, a lantern-lit maze, and book-filled illustrations for the four subjects. The catalog below the quizzes displays live Open Library results.

## Features

- Four illustrated subject chambers with five original multiple-choice questions each, immediate explanations, and repeatable attempts. The quiz displays its chamber's illustration and counts answered questions in a progress bar. A score of at least four earns a chamber key.
- The progress dashboard records completed chambers, keys and best scores. Each correct answer in a chamber’s best attempt is worth 20 XP. Replaying a chamber with a lower score leaves its best score intact.
- The learner profile validates a trimmed name, email format, preferred subject, and consent. It saves only the name and preferred subject using local storage. The email is used for validation and is never stored or sent. Progress is also stored locally.
- After a quiz, the book link searches for that chamber’s topic in one click. Study Resources also accepts a manual search by title terms and displays each book's cover, title, author, and first publication year when available. A book-shaped placeholder fills in for a missing cover.
- The site combines CipherQuest's pixel headings and chamber illustrations with the parchment tones and catalog blues of Open Library. A lantern-lit library maze welcomes learners. Grid, Flexbox, and media queries adapt the layout to narrow displays. [Open Library](https://openlibrary.org/)
- Buttons and chamber cards respond to hover, focus, and press. Sections and new quiz answers animate into view, and navigation scrolls smoothly. Motion follows the device's reduced-motion preference.

## API

The site calls the public Open Library Search API, a JSON endpoint that requires no credentials. [Search API documentation](https://openlibrary.org/dev/docs/api/search)

```text
GET https://openlibrary.org/search.json?title=computer+science&limit=5&fields=key,title,author_name,first_publish_year,cover_i
```

`js/library.js` creates the query with `URLSearchParams`, uses `fetch()` with `await`, checks the HTTP status, and parses JSON with `response.json()`. Results are inserted with DOM methods and `textContent`. Only valid Open Library work keys are used in links. The results region shows loading, success, empty, and error states. A 12-second timeout aborts slow requests. Neither names nor email addresses from the profile form are sent to the API.

Each available positive numeric `cover_i` value identifies an image on the Covers API. The browser loads that image into the matching result card. A missing or unavailable cover leaves the book details and link usable. [Covers API documentation](https://openlibrary.org/dev/docs/api/covers)

Open Library was selected for the prototype. Confirm instructor approval and any API restrictions before submitting.

## Team and contribution record

Each member has a focus for final review and the demonstration. Everyone should review the full project. After completing the work, add a brief account of each individual contribution and its GitHub commit link. Enter the official section here and in each source file header.

| Student name and ID | Assigned review area | Completed contributions | Supporting GitHub commits |
| --- | --- | --- | --- |
| Zulfaruly Ali · 240116046 | Quiz questions, scoring, and saved progress | Awaiting team confirmation | Awaiting commit link |
| Abay Isatay · 240116017 | Profile validation and mobile layout | Awaiting team confirmation | Awaiting commit link |
| Kazi Akhmed · 240116065 | Open Library search and API error handling | Awaiting team confirmation | Awaiting commit link |

Section: [Section number]. The group should maintain incremental GitHub commits. For Moodle, create the ZIP from the same final public repository revision. Include the files and folders in the project folder listing, plus `README.md` and `AGENTS.md`.

## Five-minute presentation

1. Introduce the audience and purpose. Show the Canva design beside the site and resize to a phone width.
2. Submit an incomplete profile to show custom errors. Submit again with a demo name, a sample email such as `alex@example.edu`, a subject, and consent.
3. Complete a chamber and explain how best scores, XP, and keys work. Select its book link to demonstrate how the quiz topic becomes a live catalog search.
4. Search for `computer science` to show live book results. Try `qzxvpkqjwmz` for a likely empty result. To demonstrate loading and errors, use browser developer tools to throttle the network and then switch offline. Restore connectivity afterward.
5. Show the team’s actual GitHub contributions and how the work was divided.

For the individual defense, each member should be able to explain semantic markup, labels, layout, event listeners, validation, quiz state, local storage, `fetch()`, promises, `async`/`await`, JSON parsing, and error handling.

## AI assistance and asset credits

OpenAI Codex adapted the team’s original CipherQuest Canva prototype into a maze-themed design, generated the five original pixel-art environments with OpenAI image generation, and imported the redesign into Canva. Codex interpreted the assignment rubric, translated the Canva design into responsive HTML and CSS, drafted the quiz questions and explanations, implemented profile validation, scoring, local storage and the Open Library integration, and added animated interactions and navigation with reduced-motion support. Codex also simplified and organized the source for the defense, restyled the site with a library-inspired palette, generated the library maze and four new chamber illustrations, added the quiz progress bar and Open Library cover display, merged the styles into the required stylesheet, connected completed quizzes to book searches, prepared this documentation and source archive, and assisted with verification and deployment.

The group should review, independently test, and be able to explain the submitted code. Update this disclosure to reflect any additional AI or GitHub Copilot use. No student contributions or Copilot activities have been recorded on the team’s behalf.

Silkscreen is distributed under the SIL Open Font License. See [the included license](assets/fonts/OFL.txt).
