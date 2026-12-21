const API_BASE = "http://localhost:5000/api/activities";

const formEl = document.getElementById("create-form");
const titleInput = document.getElementById("title-input");
const statusBar = document.getElementById("status-bar");
const listEl = document.getElementById("activities-list");

let activities = [];

function setStatus(text) {
  statusBar.textContent = `Status: ${text}`;
}

function render() {
  if (activities.length === 0) {
    listEl.innerHTML = `<p style="color:#94a3b8;">No activities found.</p>`;
    return;
  }

  listEl.innerHTML = activities
    .map(
      (item) => `
      <div class="item">
        <span class="${item.status === "completed" ? "completed" : ""}">
          #${item.id} — ${item.title} (${item.status})
        </span>
        <div class="actions">
          <button class="toggle" data-action="toggle" data-id="${item.id}" data-status="${item.status}">
            ${item.status === "open" ? "Complete" : "Reopen"}
          </button>
          <button class="delete" data-action="delete" data-id="${item.id}">Delete</button>
        </div>
      </div>`,
    )
    .join("");
}

async function loadActivities() {
  setStatus("Loading from http://localhost:5000...");
  try {
    const res = await fetch(API_BASE);
    if (!res.ok) throw new Error(`GET failed: ${res.status}`);
    activities = await res.json();
    render();
    setStatus(`Loaded ${activities.length} activities (200 OK).`);
  } catch (err) {
    setStatus(`Error: ${err.message}`);
  }
}

formEl.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  if (!title) return;

  try {
    const res = await fetch(API_BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    if (!res.ok) throw new Error(`POST failed: ${res.status}`);
    const created = await res.json();
    activities.push(created);
    titleInput.value = "";
    render();
    setStatus(`Created #${created.id} (201 Created).`);
  } catch (err) {
    setStatus(`Error: ${err.message}`);
  }
});

listEl.addEventListener("click", async (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const action = btn.dataset.action;

  if (action === "toggle") {
    const nextStatus = btn.dataset.status === "open" ? "completed" : "open";
    try {
      const res = await fetch(`${API_BASE}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!res.ok) throw new Error(`PUT failed: ${res.status}`);
      const updated = await res.json();
      activities = activities.map((a) => (a.id === id ? updated : a));
      render();
      setStatus(`Updated #${id} to ${updated.status} (200 OK).`);
    } catch (err) {
      setStatus(`Error: ${err.message}`);
    }
  }

  if (action === "delete") {
    try {
      const res = await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`DELETE failed: ${res.status}`);
      activities = activities.filter((a) => a.id !== id);
      render();
      setStatus(`Deleted #${id} (200 OK).`);
    } catch (err) {
      setStatus(`Error: ${err.message}`);
    }
  }
});

loadActivities();
