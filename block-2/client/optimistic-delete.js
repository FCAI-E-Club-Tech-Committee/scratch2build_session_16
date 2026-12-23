/**
 * Block 2 Extension Challenge: Optimistic UI State Update on Delete
 */
export async function deleteOptimistic(id, state, renderFn, showToast) {
  // TODO 1: Snapshot prior state before mutating
  const snapshot = [...state];

  // TODO 2: Optimistically remove item from local array and call renderFn(nextState)
  const nextState = state.filter((item) => item.id !== id);
  renderFn(nextState);

  try {
    // TODO 3: Send DELETE request and verify res.ok
    const res = await fetch(`http://localhost:5000/api/activities/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error(`DELETE failed: ${res.status}`);
    return nextState;
  } catch (err) {
    // TODO 4: Rollback UI with renderFn(snapshot) and notify user with showToast(...)
    renderFn(snapshot);
    if (typeof showToast === "function") {
      showToast("Failed to delete activity. Restored previous state.");
    }
    return state;
  }
}