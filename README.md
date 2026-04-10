# Frontend Assignment Site

This is a pure frontend website containing four required pages:

1. `tutorial.html`
2. `quiz.html`
3. `ai-reflection.html`
4. `cv.html`

The pages share a reusable header component loaded from `components/site-header.html`, and they use the same styling and scripting in `assets/css/styles.css` and `assets/js/main.js`.

## Important: Run with a Local Server

The quiz page, the CV page, and the shared header component all use AJAX (`fetch`) to load local files. Browsers typically block `fetch` from `file://` paths, so run this folder through a local server.

### Option A: VS Code Live Server
- Open this folder in VS Code.
- Start Live Server on `tutorial.html`.

### Option B: Python HTTP server
From this folder:

```bash
python -m http.server 8000
```

Then open:
- `http://localhost:8000/tutorial.html`

## Project Notes

- The site icon/favicons use `assets/img/bruh.jpg`.
- The CV page also uses `assets/img/bruh.jpg` as the profile image.
- Quiz questions are loaded from local JSON, shuffled, and the first 12 are rendered dynamically.
- The quiz score is calculated on submit and stored in `localStorage` with a timestamp.
- The reward shown after passing is fetched from a public API.

## Implemented Requirements

- Tutorial page with structured fundamentals and interactive demos
- Quiz page with 12 questions loaded dynamically via AJAX from local JSON
- Quiz randomisation on each load
- Questions rendered dynamically via JavaScript
- `beforeunload` warning after user starts quiz and before submit
- Warning cleared after successful submit
- Score, percentage, pass/fail calculation and display
- Pass reward fetched from public API via second AJAX request
- Attempt history persisted with `localStorage` (score, percentage, timestamp)
- AI Reflection Log page with critical assessment of AI use
- Personalised CV page with playful copy, image, responsive layout, interactivity, AJAX section, and references
