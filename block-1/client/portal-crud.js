const API_BASE = "http://localhost:5000/api/activities";

// TODO (Block 1): Complete all 4 CRUD fetch calls with proper headers & response.ok checks
export async function loadActivities() {
  const res = await fetch(API_BASE);
  if (!res.ok) throw new Error(`GET failed: ${res.status}`);
  return res.json();
}

  // TODO: Send POST with headers: { "Content-Type": "application/json" } and JSON body
  export async function addActivity(title) {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title })
  });

  if (!res.ok) throw new Error(`POST failed: ${res.status}`);
  return res.json();
  }

  // TODO: Send PUT to `${API_BASE}/${id}` with updated status
  export async function toggleActivityStatus(id, currentStatus) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ completed: !currentStatus })
  });

  if (!res.ok) throw new Error(`PUT failed: ${res.status}`);
  return res.json();
}

  // TODO: Send DELETE to `${API_BASE}/${id}`
  export async function removeActivity(id) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: "DELETE"
  });

    if (!res.ok) throw new Error(`DELETE failed: ${res.status}`);
    return res.json();
}

