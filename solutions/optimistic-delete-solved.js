export async function deleteOptimistic(id, state, renderFn, showToast) {
  const snapshot = [...state]; // 1. Snapshot prior state

  // 2. Remove from UI immediately
  const nextState = state.filter((i) => i.id !== id);
  renderFn(nextState);

  try {
    const res = await fetch(`http://localhost:5000/api/activities/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return nextState;
  } catch (err) {
    renderFn(snapshot); // 3. Rollback on server failure
    showToast(`Delete failed (${err.message}). Item restored.`);
    return snapshot;
  }
}
