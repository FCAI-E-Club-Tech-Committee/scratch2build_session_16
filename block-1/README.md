# Block 1 — Core Hands-On Lab: Full-Stack Integration Freeze

> **Time Window:** `00:25 – 01:00` (35 Minutes)  
> **Goal:** Wire full `GET`, `POST`, `PUT`, and `DELETE` operations between the Portal UI (**port 3000**) and the Express API (**port 5000**), and resolve every CORS and payload mismatch.  
> **Mentoring Rule:** 100% hands-off mentoring — mentors guide you with diagnostic questions and never type on your machine.

## Table of Contents

- [What is inside?](#what-is-inside)
- [Setup & Run Commands](#setup--run-commands)
- [Your Mission (Step-by-Step)](#your-mission-step-by-step)
  - [Part A: Fix the Express API (`block-1/server/server.js`)](#part-a-fix-the-express-api-block-1serverserverjs)
  - [Part B: Complete the Frontend Client (`block-1/client/portal-crud.js`)](#part-b-complete-the-frontend-client-block-1clientportal-crudjs)
- [Verification Checklist (DevTools)](#verification-checklist-devtools)
- [Troubleshooting & 4-Step Unblocking Rule](#troubleshooting--4-step-unblocking-rule)

## What is inside?

```text
block-1/
├── server/
│   └── server.js           # Starter Express API (needs CORS origin & PUT/DELETE)
├── data/
│   └── activities.json     # Seed dataset for Block 1 testing
└── client/
    ├── index.html          # Portal UI shell (imports portal-crud.js)
    ├── styles.css          # Responsive dark-slate styling
    └── portal-crud.js      # Starter fetch() module with TODOs to complete
```

## Setup & Run Commands

Before starting Block 1, make sure you stopped the `code-examples/` servers (`Ctrl + C`), then confirm you are on your feature branch (`feature/yourname-fullstack-crud`).

Open **two terminals** from the repository root:

**Terminal 1 — Start the Block 1 Express Server (`:5000`):**

```bash
npm run block1:server
```

**Terminal 2 — Start the Block 1 Client UI (`:3000`):**

```bash
npm run block1:client
```

Open `http://localhost:3000` in Chrome with **DevTools (`F12`) → Network → Fetch/XHR** open.

> **If a port is already in use (`EADDRINUSE`):** Run `npx kill-port 3000 5000` and restart both commands.

---

## Your Mission (Step-by-Step)

### Part A: Fix the Express API (`block-1/server/server.js`)

Open `block-1/server/server.js` and complete all **3 TODOs**:

1. **TODO 1 — Enable CORS for Port 3000:**
   - Uncomment and configure `app.use(cors(...))` **before** `express.json()` and all routes.
   - Allow origins `http://localhost:3000` and `http://127.0.0.1:3000` (with no trailing slashes!).
   - Allow methods `["GET", "POST", "PUT", "DELETE"]` and header `["Content-Type"]`.
2. **TODO 2 — Implement `PUT /api/activities/:id`:**
   - Cast `req.params.id` using `Number(req.params.id)` because route parameters are always strings.
   - Load activities from disk, locate the item with `.findIndex(...)`.
   - If not found (`index === -1`), return `404 Not Found` with `{ error: "Activity #... not found" }`.
   - Update `status` (and `title` if provided), save back to `activities.json`, and return `200 OK` with the updated object.
3. **TODO 3 — Implement `DELETE /api/activities/:id`:**
   - Cast `req.params.id` to a `Number`.
   - Check if the item exists (`.some(...)`). If not, return `404 Not Found`.
   - Filter out the matching item, save the remaining array to `activities.json`, and return `200 OK` with a confirmation JSON object.

*(Restart `npm run block1:server` with `Ctrl + C` after saving your edits.)*

---

### Part B: Complete the Frontend Client (`block-1/client/portal-crud.js`)

Open `block-1/client/portal-crud.js` and complete all **3 remaining `fetch()` functions** (`loadActivities()` is already provided as your pattern):

1. **`addActivity(title)` (`POST`):**
   - Call `fetch(API_BASE, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title }) })`.
   - Check `if (!res.ok)` and throw an error with the server's message or status code.
   - Return `res.json()`.
2. **`toggleActivityStatus(id, currentStatus)` (`PUT`):**
   - Compute `const nextStatus = currentStatus === "open" ? "completed" : "open";`.
   - Call ``fetch(`${API_BASE}/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: nextStatus }) })``.
   - Check `if (!res.ok)` and throw an error.
   - Return `res.json()`.
3. **`removeActivity(id)` (`DELETE`):**
   - Call ``fetch(`${API_BASE}/${id}`, { method: "DELETE" })``.
   - Check `if (!res.ok)` and throw an error.
   - Return `res.json()`.

---

## Verification Checklist (DevTools)

Test every action on `http://localhost:3000` while watching **Chrome DevTools → Network → Fetch/XHR**:

- [ ] **Zero CORS errors** in the Console tab.
- [ ] `GET /api/activities` returns **`200 OK`** with `Access-Control-Allow-Origin` in Response Headers.
- [ ] **Add Activity (`POST`)** returns **`201 Created`** and renders the new item immediately.
- [ ] **Complete / Reopen (`PUT`)** returns **`200 OK`** and updates the status text + strikethrough styling.
- [ ] **Delete (`DELETE`)** returns **`200 OK`** and removes the item from the list.
- [ ] **Persistence Check:** Press `F5` (or restart `npm run block1:server`) — all changes remain intact.

## Troubleshooting & 4-Step Unblocking Rule

| Symptom | Likely Cause | Diagnostic Check |
| :--- | :--- | :--- |
| `blocked by CORS policy` | `cors()` missing, mounted after routes, or trailing slash on origin | Inspect Response Headers in DevTools Network Tab for `Access-Control-Allow-Origin`. |
| `req.body` is `undefined` / `400 Bad Request` | Missing `Content-Type: application/json` header or missing `JSON.stringify()` | Check **Request Headers** and **Payload** in DevTools Network Tab. |
| `PUT` or `DELETE` returns `404` for a valid ID | Comparing string `req.params.id` to numeric `item.id` | Cast with `Number(req.params.id)` on the server. |
| `EADDRINUSE: address already in use :::5000` | Previous server is still running | Run `npx kill-port 3000 5000`. |

When blocked, follow the **4-Step Unblocking Rule**:
1. Read the **Terminal / HTTP error**.
2. Inspect the request and response in **Chrome DevTools / Thunder Client / Postman**.
3. Check the **Express docs**.
4. Post a structured **Expected vs. Actual** log in Discord.
