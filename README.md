# ENTC Coding Club

A responsive, frontend-only website concept for the ENTC Coding Club. It presents the club, events, student members, and a coding leaderboard in a polished interface with dark and light themes.

## Features

- Responsive landing page with club introduction and highlights
- Pill navigation with smooth section and view navigation
- Events, member directory, leaderboard, and admin interface mockups
- Animated dark and light theme control, with the selected theme saved in the browser
- Interactive sample role switcher for previewing visitor, member, and admin views
- CSS animations and responsive layouts

## Run locally

This project uses plain HTML, CSS, and JavaScript. It has no build step or server-side backend. To serve it locally with Python:

```bash
python3 -m http.server 8000
```

Then open <http://127.0.0.1:8000/>.

You can also open `index.html` directly in a browser, though using a local HTTP server is recommended.

## Project files

- `index.html` — page structure and content
- `styles.css` — themes, responsive layout, and animations
- `app.js` — frontend interactions and sample UI state
- `assets/` — club logo assets
- `FRONTEND-PLAN.md` — original frontend plan

## Notes

This is a frontend prototype. Account, event, member, and leaderboard content is sample data managed in the browser; there is no connected backend or persistent shared data.
