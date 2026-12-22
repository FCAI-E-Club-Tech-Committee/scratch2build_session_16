# Block 2 — Extension Challenge: Optimistic UI Delete & Postman Verification

> **Time Window:** `01:00 – 01:20` (20 Minutes)  
> **Prerequisite:** Complete [`block-1/`](../block-1/) and confirm your Express API on port `5000` handles all 4 CRUD operations.  
> **Goal:** Upgrade item deletion to use an **Optimistic UI update with automatic rollback**, and verify your backend contract using the included Postman Collection.

## Table of Contents

- [What is inside?](#what-is-inside)
- [How to run Block 2](#how-to-run-block-2)
- [Part A: Optimistic UI Delete Challenge](#part-a-optimistic-ui-delete-challenge)
  - [How the 3-Step Pattern Works](#how-the-3-step-pattern-works)
  - [Your Task (`block-2/client/optimistic-delete.js`)](#your-task-block-2clientoptimistic-deletejs)
  - [How to Test Automatic Rollback](#how-to-test-automatic-rollback)
- [Part B: Verifying with the Postman Collection](#part-b-verifying-with-the-postman-collection)
- [Exporting Your Own Collection for Milestone 2](#exporting-your-own-collection-for-milestone-2)

## What is inside?

```text
block-2/
├── client/
│   ├── index.html                  # Optimistic Delete UI with error toast container
│   └── optimistic-delete.js        # Starter stub for deleteOptimistic()
└── docs/
    └── postman_collection.json     # Postman v2.1 test suite (200, 201, 400, 404)
```

## How to run Block 2

Keep your Express API running on port **`5000`** (`npm run block1:server` or `npm run demo:server`), stop the Block 1 client (`Ctrl + C`), and start the Block 2 client:

```bash
npm run block2:client
```

Open `http://localhost:3000` in Chrome with **DevTools (`F12`)** open.

---

## Part A: Optimistic UI Delete Challenge

### How the 3-Step Pattern Works

- **Pessimistic UI:** Wait for the server's `DELETE` response before removing the item from the screen (feels slow on bad networks).
- **Optimistic UI:** Remove the item from the screen **immediately** for instant feedback, send the `DELETE` request in the background, and **roll back** to the saved state if the request fails.

```text
1. Snapshot prior state:   const snapshot = [...state];
2. Update DOM instantly:   renderFn(state.filter(i => i.id !== id));
3. Send DELETE request:    fetch(`http://localhost:5000/api/activities/${id}`, { method: "DELETE" })
   ├── res.ok === true  →  Done! Keep the updated UI.
   └── error / !res.ok  →  Rollback: renderFn(snapshot) + showToast("Delete failed...")
```

### Your Task (`block-2/client/optimistic-delete.js`)

Open `block-2/client/optimistic-delete.js` and implement `deleteOptimistic(id, state, renderFn, showToast)`:

1. **TODO 1 — Snapshot:** Save a shallow copy of `state` (`const snapshot = [...state];`) *before* modifying anything.
2. **TODO 2 — Optimistic Remove:** Filter out the item with matching `id`, store it in `nextState`, and call `renderFn(nextState)`.
3. **TODO 3 — Network Call:** Inside `try`, send `fetch(\`http://localhost:5000/api/activities/\${id}\`, { method: "DELETE" })`. Check `if (!res.ok) throw new Error(\`HTTP \${res.status}\`)` and return `nextState`.
4. **TODO 4 — Rollback & Toast:** Inside `catch (err)`, call `renderFn(snapshot)` to restore the deleted item, call `showToast(\`Delete failed (\${err.message}). Item restored.\`)`, and return `snapshot`.

### How to Test Automatic Rollback

1. **Happy Path (Server Running):**
   - Click **Delete** on an activity. It disappears immediately and stays deleted after pressing `F5`.
2. **Failure / Rollback Path (Server Stopped):**
   - Go to your server terminal and press **`Ctrl + C`** to stop the Express API.
   - Click **Delete** on another activity in the browser.
   - Confirm that the item briefly vanishes, **snaps back into the list**, and the red **error toast** appears at the bottom-right corner.

---

## Part B: Verifying with the Postman Collection

`block-2/docs/postman_collection.json` contains **5 pre-configured requests** testing both success and error responses:

| # | Request Name | Method & Path | Expected Status |
| :--- | :--- | :--- | :--- |
| 1 | GET All Activities | `GET /api/activities` | **`200 OK`** |
| 2 | POST Create Activity | `POST /api/activities` (`{ "title": "..." }`) | **`201 Created`** |
| 3 | POST Invalid Activity Missing Title | `POST /api/activities` (`{}`) | **`400 Bad Request`** |
| 4 | PUT Update Activity Status | `PUT /api/activities/1` (`{ "status": "completed" }`) | **`200 OK`** |
| 5 | DELETE Non-Existent Activity | `DELETE /api/activities/999` | **`404 Not Found`** |

### How to Import & Run

1. Open **Postman** (Desktop App, Web at `web.postman.co`, or VS Code Extension).
2. Click **Import** → select `block-2/docs/postman_collection.json`.
3. Make sure your Express server is running on `http://localhost:5000`.
4. Open the **Collection Runner** (`...` → **Run Collection**).
5. **Important:** Uncheck **"Stop run if an error occurs"** in the Runner settings so expected `400` and `404` responses don't halt the run.
6. Click **Start run** and verify all 5 status codes match the table above.

> **Important CORS Reminder:** Postman bypasses browser CORS checks. Passing in Postman proves your **Express routes and validation** work — you still must test in **Chrome DevTools** to verify `Access-Control-Allow-Origin`.

## Exporting Your Own Collection for Milestone 2

For your individual **Assignment #8** and your squad's **Capstone repo**, export your own tested collection from **Postman Desktop / Web** (the VS Code extension menu does not include Export):

1. Open **Collections** in the left sidebar.
2. Hover over your collection → click **`...`** → **More** → **Export**.
3. Select **Collection v2.1 (recommended)** and save it as `docs/postman_collection.json`.
