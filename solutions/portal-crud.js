const API_BASE = "http://localhost:5000/api/activities";

export async function loadActivities() {
  const res = await fetch(API_BASE);
  if (!res.ok) throw new Error(`GET failed: ${res.status}`);
  return res.json();
}

export async function addActivity(title) {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error || `POST failed: ${res.status}`);
  }
  return res.json();
}

export async function toggleActivityStatus(id, currentStatus) {
  const nextStatus = currentStatus === "open" ? "completed" : "open";
  const res = await fetch(`${API_BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: nextStatus }),
  });
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error || `PUT failed: ${res.status}`);
  }
  return res.json();
}

export async function removeActivity(id) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error || `DELETE failed: ${res.status}`);
  }
  return res.json();
}
