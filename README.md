# kanban-board

![kanban-board screenshot](docs/screenshot.png)

<!-- Live demo: add the GitHub Pages link here once Pages is enabled and the deploy workflow has run. -->

Drag-and-drop Kanban board. Everything saves to localStorage.

## Features

- Drag cards between columns using the HTML5 Drag API
- Add and delete cards; each has a title, description, and priority
- Columns show card count

## Run

```bash
npm install
npm run dev
```

## Notes

State is entirely in localStorage. There is no backend. Refreshing the page preserves your board; clearing browser data wipes it. Export/import as JSON is on the todo list.
## Development

```bash
npm ci
npm test
npm run build
npm run preview
```

The production build is checked in GitHub Actions on every push and pull request.
