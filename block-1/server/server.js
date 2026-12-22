import express from "express";
import cors from "cors";
import { readFile, writeFile } from "node:fs/promises";

const app = express();
const PORT = 5000;
const DATA_URL = new URL("../data/activities.json", import.meta.url);

// TODO 1: Configure CORS
app.use(cors({ origin: "http://localhost:3000" }));

app.use(express.json());

async function loadActivities() {
  return JSON.parse(await readFile(DATA_URL, "utf-8"));
}

async function saveActivities(activities) {
  await writeFile(DATA_URL, JSON.stringify(activities, null, 2), "utf-8");
}

// GET
app.get("/api/activities", async (req, res) => {
  const activities = await loadActivities();
  res.status(200).json(activities);
});

// POST
app.post("/api/activities", async (req, res) => {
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
});

// TODO 2: Implement PUT
app.put("/api/activities/:id", async (req, res) => {
  const activities = await loadActivities();

  const id = Number(req.params.id);
  const activity = activities.find((a) => a.id === id);

  if (!activity) {
    return res.status(404).json({ error: "Activity not found" });
  }

  activity.status = activity.status === "open" ? "completed" : "open";

  await saveActivities(activities);

  res.status(200).json(activity);
});

// TODO 3: Implement DELETE
app.delete("/api/activities/:id", async (req, res) => {
  const activities = await loadActivities();

  const id = Number(req.params.id);
  const index = activities.findIndex((a) => a.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Activity not found" });
  }

  const deletedActivity = activities.splice(index, 1)[0];

  await saveActivities(activities);

  res.status(200).json(deletedActivity);
});

app.listen(PORT, () => {
  console.log(
    `[Block 1 Server] Listening on http://localhost:${PORT}/api/activities`,
  );
});