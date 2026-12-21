[README.md](https://github.com/user-attachments/files/36672172/README.md)
# Scratch2Build — Week 8 Full-Stack Integration Freeze & Optimistic UI Lab

## What is this?

In the Session 16 offline "Build" workshop (Tuesday · 90 minutes · FCAI-CU Campus, Hall 9 / Lab 6), you will wire full `GET`, `POST`, `PUT` and `DELETE` operations between a client UI on **port 3000** and an Express API on **port 5000**, and resolve every CORS and payload mismatch. The goal is to practise full-stack integration with `fetch()`, CORS configuration, and an optimistic UI delete with rollback.

## Lab Details

| Item | Detail |
| --- | --- |
| Milestone | Milestone 2 · Week 8 (Session 16, offline) |
| Runtime and stack | Node.js v20+ (ES Modules) · Express 4 · `cors` |
| Ports | Express API `http://localhost:5000` · Client UI `http://localhost:3000` |
| Governance | 100% hands-off mentoring · Integration Freeze · feature branch Pull Requests |
| Attendance | QR check-in closes strictly 2 hours after the lab |

> **Ports:** The demo, Block 1 and Block 2 clients all run on port 3000, and the demo and Block 1 servers run on port 5000. Stop every running server with `Ctrl + C` before starting the next one. If a port is still busy, run `npx kill-port 3000 5000` to clear both ports.

## Repository Structure

```text
.
├── README.md
├── .gitignore
├── package.json
├── .github/
│   └── pull_request_template.md
├── Code Examples/
│   ├── README.md
│   ├── server.js
│   ├── data/
│   │   └── activities.json
│   └── client/
│       ├── index.html
│       └── app.js
├── Block 1/
│   ├── README.md
│   ├── server/
│   │   └── server.js
│   ├── data/
│   │   └── activities.json
│   └── client/
│       ├── index.html
│       ├── styles.css
│       └── portal-crud.js
├── Block 2/
│   ├── README.md
│   ├── client/
│   │   ├── index.html
│   │   └── optimistic-delete.js
│   └── docs/
│       └── postman_collection.json
└── Capstone Extension/
    ├── README.md
    └── api-service-template.js
```

| Folder | What is inside | When |
| --- | --- | --- |
| [`Code Examples/`](Code%20Examples/) | Watch-only live demo: a pre-built Express CRUD API with `cors()` and a working portal UI | 00:00 – 00:25 |
| [`Block 1/`](Block%201/) | Core hands-on lab (Integration Freeze): full CRUD between port 3000 and port 5000 | 00:25 – 01:00 |
| [`Block 2/`](Block%202/) | Extension challenge (optimistic UI delete) and the Postman collection | 01:00 – 01:20 |
| [`Capstone Extension/`](Capstone%20Extension/) | Squad capstone integration: a modular API service wrapper for `squad-[name]-capstone` | 01:00 – 01:20 |

## How to submit your work

### 1. Fork the repository

Click the **Fork** button on GitHub to create your own copy of this repository.

### 2. Clone your fork

```bash
git clone <YOUR_FORK_URL>
cd scratch2build_session_16
npm install
```

Replace `<YOUR_FORK_URL>` with the URL of your own fork.

### 3. Create your branch

```bash
git checkout main
git pull origin main
git checkout -b feature/yourname-fullstack-crud
```

Replace `yourname` with your own name, using lowercase letters and hyphens if needed.

### 4. Complete the blocks

Follow the README inside [`Block 1/`](Block%201/), then the one inside [`Block 2/`](Block%202/).

### 5. Commit and push your changes

```bash
git add "Block 1" "Block 2"
git commit -m "<your descriptive commit message>"
git push -u origin feature/yourname-fullstack-crud
```

### 6. Open a Pull Request

Open a Pull Request from your fork's `feature/yourname-fullstack-crud` branch to the original repository's `main` branch **before leaving the workshop**.

Make sure the base repository is `FCAI-E-Club-Tech-Committee/scratch2build_session_16`. Use the Pull Request template and briefly explain what you changed.

### 7. Review feedback

If a reviewer requests changes, update your code and push to the same branch. Your existing Pull Request will include the new commits.

## End-of-Session Sign-Off Checklist

- [ ] Push `feature/yourname-fullstack-crud` and open your Pull Request targeting `main`
- [ ] Scan the Lab QR Attendance Form before the strict 2-hour cutoff

## Extra challenge (if you finish early)

Start [`Block 2/`](Block%202/): implement the optimistic UI delete (snapshot before removal, instant DOM update, and a rollback with an error toast if the server fails).

## Getting help

Mentoring in this lab is 100% hands-off: mentors guide you, but they never type on your machine. When you are blocked, follow the 4-Step Unblocking Rule:

1. Read the **Terminal / HTTP error**.
2. Inspect the request and response in **Thunder Client**.
3. Check the **Express docs**.
4. Post a structured **Expected vs. Actual** log in Discord.
