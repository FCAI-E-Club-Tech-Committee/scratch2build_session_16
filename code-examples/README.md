# Code Examples — Full-Stack CRUD Reference Demo

> **Mode:** Watch-Only Live Reference Walkthrough (`00:00 – 00:25`)  
> **Do not edit these files for your submission.** Use them to observe how a working full-stack Express + `fetch()` pipeline behaves in Chrome DevTools before starting [`block-1/`](../block-1/).

## Table of Contents

- [What is inside?](#what-is-inside)
- [How to run the demo](#how-to-run-the-demo)
- [What to observe in Chrome DevTools](#what-to-observe-in-chrome-devtools)
- [API Endpoints Reference](#api-endpoints-reference)
- [Request / Response Lifecycle](#request--response-lifecycle)
- [Common Pitfalls Demonstrated](#common-pitfalls-demonstrated)

## What is inside?

```text
code-examples/
├── server.js               # Pre-built Express 4 API on :5000 with cors() and full CRUD
├── data/
│   └── activities.json     # Persistent JSON seed dataset
└── client/
    ├── index.html          # Working FCAI Activity Portal UI shell (:3000)
    └── app.js              # Working fetch() CRUD client wired to :5000
```

## How to run the demo

Open **two separate terminals** in the root of `scratch2build_session_16`:

**Terminal 1 — Start the Express API (`http://localhost:5000`):**

```bash
npm run demo:server
```

Expected terminal output:

```text
[Demo Server] Running on http://localhost:5000/api/activities
```

**Terminal 2 — Start the Client UI (`http://localhost:3000`):**

```bash
npm run demo:client
```

Open `http://localhost:3000` in Google Chrome and press **`F12`** to open **DevTools**.

> **Port Conflict Tip:** Always stop this demo with `Ctrl + C` in both terminals before starting `block-1/`. If either port stays busy, run `npx kill-port 3000 5000`.

## What to observe in Chrome DevTools

Switch to the **Network** tab, filter by **Fetch/XHR**, and check **Disable cache**.

1. **Initial Page Load (`GET /api/activities`):**
   - Status: `200 OK`
   - Response Headers contain `Access-Control-Allow-Origin: http://localhost:3000`
   - Response body returns the JSON array from `code-examples/data/activities.json`.
2. **Add an Activity (`POST /api/activities`):**
   - Request Headers contain `Content-Type: application/json`
   - Request Payload shows `{"title":"..."}`
   - Status: `201 Created` — the new item appears immediately in the DOM and is written to `data/activities.json`.
3. **Toggle Status (`PUT /api/activities/:id`):**
   - Status: `200 OK` — toggles `status` between `"open"` and `"completed"`.
4. **Delete an Activity (`DELETE /api/activities/:id`):**
   - Status: `200 OK` — removes the item from both the DOM and `data/activities.json`.
5. **Hard Refresh (`F5`):**
   - Because changes are persisted to disk via `node:fs/promises`, every change survives a browser refresh and a server restart.

## API Endpoints Reference

| Method | Endpoint | Request Body | Success | Error Codes |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/activities` | None | `200 OK` | `500` |
| `POST` | `/api/activities` | `{ "title": "string" }` | `201 Created` | `400`, `500` |
| `PUT` | `/api/activities/:id` | `{ "title"?, "status"? }` | `200 OK` | `404`, `500` |
| `DELETE` | `/api/activities/:id` | None | `200 OK` | `404`, `500` |

## Request / Response Lifecycle

```text
[ User clicks button on :3000 ]
               │
               ▼
[ client/app.js calls fetch() ]
               │
               ▼
[ Browser checks CORS origin ] ──(No Access-Control-Allow-Origin)──► Blocked in Console
               │ (Allowed)
               ▼
[ server.js: cors() → express.json() → Route Handler ]
               │
               ▼
[ node:fs/promises reads/writes data/activities.json ]
               │
               ▼
[ JSON Response (200 / 201 / 400 / 404) ]
               │
               ▼
[ client/app.js updates state & re-renders DOM ]
```

## Common Pitfalls Demonstrated

- **Why Postman works when Chrome fails:** Postman does **not** enforce CORS. Only browsers block cross-origin requests missing `Access-Control-Allow-Origin`.
- **Why `cors()` must be mounted before routes:** Middleware runs in top-to-bottom order. Placing `app.use(cors(...))` after your routes means headers are never attached.
- **Why `express.json()` is required:** Without it, `req.body` is `undefined` on `POST` and `PUT` requests.
