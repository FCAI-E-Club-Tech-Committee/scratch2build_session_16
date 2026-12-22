import express from "express";
import cors from "cors";
import { readFile, writeFile } from "node:fs/promises";

const app = express();
const PORT = 5000;
const DATA_URL = new URL("../data/activities.json", import.meta.url);

// TODO 1 (Block 1): Configure cors() to allow origin "http://localhost:3000"
// app.use(cors({ origin: "http://localhost:3000" }));
app.use(cors({
  origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type"]
}));


app.use(express.json());

async function loadActivities() {
  return JSON.parse(await readFile(DATA_URL, "utf-8"));
}

async function saveActivities(activities) {
  await writeFile(DATA_URL, JSON.stringify(activities, null, 2), "utf-8");
}

app.get("/api/activities", async (req, res) => {
  const activities = await loadActivities();
  res.status(200).json(activities);
});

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

// TODO 2 (Block 1): Implement PUT /api/activities/:id to update status
app.put("/api/activities/:id", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body || {};
  if (!status || !["open", "in-progress", "completed"].includes(status)) {
    return res.status(400).json({ error: "Field 'status' is required and must be one of: open, in-progress, completed" });
  }
  const activities = await loadActivities();
  const activityIndex = activities.findIndex((a) => a.id === parseInt(id));
  if (activityIndex === -1) {
    return res.status(404).json({ error: "Activity not found" });
  }
  activities[activityIndex].status = status;
  await saveActivities(activities);
  res.status(200).json(activities[activityIndex]);
});

// TODO 3 (Block 1): Implement DELETE /api/activities/:id to remove item
app.delete("/api/activities/:id", async (req, res) => {
  const { id } = req.params;
  const activities = await loadActivities();
  const activityIndex = activities.findIndex((a) => a.id === parseInt(id));
  if (activityIndex === -1) {
    return res.status(404).json({ error: "Activity not found" });
  }
  activities.splice(activityIndex, 1);
  await saveActivities(activities);
  res.status(200).json({ message: "Activity deleted" });
});

app.listen(PORT, () => {
  console.log(
    `[Block 1 Server] Listening on http://localhost:${PORT}/api/activities`,
  );
});
