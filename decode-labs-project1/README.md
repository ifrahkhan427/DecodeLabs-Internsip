# Project 1 — Responsive Frontend Interface

**Decode Labs Internship**

A responsive personal portfolio site built with plain HTML, CSS, and
JavaScript — no frameworks. It demonstrates a clean, mobile-first layout,
a working navigation menu, and client-side form validation.

## Project structure

```
decode-labs-project1/
├── index.html        Main page markup
├── css/
│   └── style.css     All styling, layout, and responsive breakpoints
└── js/
    └── script.js      Mobile nav, scroll effects, form validation
```

## Running it locally

1. Open this folder in VS Code (**File → Open Folder**).
2. Install the **Live Server** extension (by Ritwick Dey) from the Extensions
   marketplace, if you don't already have it.
3. Right-click `index.html` → **Open with Live Server**
   (or click **Go Live** in the bottom-right status bar).
4. Your default browser opens the site at `http://127.0.0.1:5500`, and it
   auto-refreshes whenever you save a change.

No build step, no dependencies, no `npm install` needed — it's static HTML/CSS/JS.

## Key requirements covered

| Requirement | Where it's covered |
|---|---|
| HTML, CSS, basic JavaScript | `index.html`, `css/style.css`, `js/script.js` |
| Responsive layout for different screen sizes | CSS Grid/Flexbox with breakpoints at 900px and 640px; nav collapses into a hamburger menu on mobile |
| Clean and user-friendly UI | Consistent color/type tokens defined once in `:root` in `style.css` |

## Sections

- **Hero** — introduction and call-to-action buttons
- **About** — brief background
- **Skills** — what the project demonstrates
- **Projects** — project cards (update these as new work is added)
- **Contact** — a form with live JavaScript validation (name, email format, message length) and no page reload

## Customizing

All colors, fonts, and spacing are controlled by CSS variables at the top of
`css/style.css` (inside `:root`). Change a value there and it updates
everywhere it's used — no need to hunt through the rest of the file.
