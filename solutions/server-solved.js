import express from "express";
import cors from "cors";
import { readFile, writeFile } from "node:fs/promises";

const app = express();
const PORT = 5000;
const DATA_URL = new URL("./data/activities.json", import.meta.url);

// FIX 1: Mount CORS middleware BEFORE all routes
app.use(
  cors({
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
  }),
);

app.use(express.json());

async function loadActivities() {
  return JSON.parse(await readFile(DATA_URL, "utf-8"));
}

async function saveActivities(activities) {
  await writeFile(DATA_URL, JSON.stringify(activities, null, 2), "utf-8");
}

app.get("/api/activities", async (req, res, next) => {
  try {
    const activities = await loadActivities();
    res.status(200).json(activities);
  } catch (err) {
    next(err);
  }
});

app.post("/api/activities", async (req, res, next) => {
  try {
    const { title } = req.body || {};
    if (!title || !String(title).trim()) {
      return res.status(400).json({ error: "Field 'title' is required" });
    }
    const activities = await loadActivities();
    const nextId =
      activities.length > 0 ? Math.max(...activities.map((a) => a.id)) + 1 : 1;
    const newItem = { id: nextId, title: String(title).trim(), status: "open" };
    activities.push(newItem);
    await saveActivities(activities);
    res.status(201).json(newItem);
  } catch (err) {
    next(err);
  }
});

// FIX 2: Implement PUT /api/activities/:id
app.put("/api/activities/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { title, status } = req.body || {};
    const activities = await loadActivities();
    const index = activities.findIndex((item) => item.id === id);

    if (index === -1) {
      return res.status(404).json({ error: `Activity #${id} not found` });
    }

    if (title !== undefined) activities[index].title = String(title).trim();
    if (status !== undefined) activities[index].status = String(status).trim();

    await saveActivities(activities);
    res.status(200).json(activities[index]);
  } catch (err) {
    next(err);
  }
});

// FIX 3: Implement DELETE /api/activities/:id
app.delete("/api/activities/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const activities = await loadActivities();
    const exists = activities.some((item) => item.id === id);

    if (!exists) {
      return res.status(404).json({ error: `Activity #${id} not found` });
    }

    const updated = activities.filter((item) => item.id !== id);
    await saveActivities(updated);
    res.status(200).json({ message: `Activity #${id} deleted`, id });
  } catch (err) {
    next(err);
  }
});

app.use((err, req, res, next) => {
  console.error("[Block 1 Server Error]:", err.message);
  res.status(500).json({ error: "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(
    `[Block 1 Server] Listening on http://localhost:${PORT}/api/activities`,
  );
});
