const API_BASE = "http://localhost:5000/api/activities";

// TODO (Block 1): Complete all 4 CRUD fetch calls with proper headers & response.ok checks
export async function loadActivities() {
  const res = await fetch(API_BASE);
  if (!res.ok) throw new Error(`GET failed: ${res.status}`);
  return res.json();
}

export async function addActivity(title) {
  // TODO: Send POST with headers: { "Content-Type": "application/json" } and JSON body
  const req = await fetch(API_BASE, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title })
  });
  if (!req.ok) throw new Error(`POST failed: ${req.status}`);
  return req.json();
}

export async function toggleActivityStatus(id, currentStatus) {
  // TODO: Send PUT to `${API_BASE}/${id}` with updated status
  const req = await fetch(`${API_BASE}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ status: !currentStatus })
  });
  if (!req.ok) throw new Error(`PUT failed: ${req.status}`);
  return req.json();
}

export async function removeActivity(id) {
  // TODO: Send DELETE to `${API_BASE}/${id}`
  const req = await fetch(`${API_BASE}/${id}`, {
    method: "DELETE"
  });
  if (!req.ok) throw new Error(`DELETE failed: ${req.status}`);
  return req.json();
}
