# PhishGuard — phishing review and labeling tool

A local web app for triaging suspicious URLs and email addresses: import a dataset, review and label each record, attach evidence tags and export the result.

![Dashboard](docs/screenshots/dashboard.jpg)

## Features

- CSV and JSON import with validation and duplicate detection
- Labels (benign, suspicious, phishing, malware), review status, notes and evidence tags
- Full-text search (SQLite FTS5), filters and pagination
- CSV and JSON export of the filtered view
- Everything stays on your machine: no external services

## Tech stack

React 19 · TypeScript · Vite · Node.js · Express 5 · SQLite (`better-sqlite3`) · Vitest · Docker · GitHub Actions

The API is layered (routes → controllers → services → repositories), import and export formats are interchangeable strategies, and dependencies are wired in one container. Diagrams: [`docs/Diagrams.drawio`](docs/Diagrams.drawio).

## Run with Docker

```bash
docker compose up --build
```

Web UI: http://localhost:5173 · API: http://localhost:3001

## Local development

```bash
cd server && npm ci && npm run seed && npm run dev   # terminal 1, with demo data
cd client && npm ci && npm run dev                   # terminal 2
```

Sample files to try the import with are in [`demo/`](demo).

## Security

The imported data is hostile by nature, so:

- URLs are shown as plain text and are never clickable;
- CSV export escapes cells that spreadsheets would run as formulas;
- uploads are limited to 10 MB and deleted after parsing;
- browsers may call the API only from the web client's origin.

## Checks

Both `server/` and `client/` provide `npm run lint`, `typecheck`, `test`, `coverage` and `build`; CI runs them on every push and pull request.
