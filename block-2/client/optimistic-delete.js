/**
 * Block 2 Extension Challenge: Optimistic UI State Update on Delete
 *
 * TASK:
 * 1. Save a snapshot of `state` before changing anything.
 * 2. Remove the item with matching `id` from UI immediately via `renderFn(...)`.
 * 3. Send `DELETE` request to `http://localhost:5000/api/activities/${id}`.
 * 4. Check `if (!res.ok)` and throw an error so `catch` runs.
 * 5. Inside `catch`, restore the UI using `renderFn(snapshot)` and call `showToast(...)`.
 */

export async function deleteOptimistic(id, state, renderFn, showToast) {
  const snapshot = [...state];                        // 1. save the old list
  const nextState = state.filter(i => i.id !== id);
  renderFn(nextState);  
  // TODO 1: Snapshot prior state before mutating
  // const snapshot = ...

  // TODO 2: Optimistically remove item from local array and call renderFn(nextState)

  try {                                               // 3. tell the server
    const res = await fetch(`http://localhost:5000/api/activities/${id}`, {
      method: "DELETE"
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return nextState;
  } catch (err) {                                     // 4. roll back
    renderFn(snapshot);
    showToast(`Delete failed (${err.message}). Item restored.`);
    return snapshot;
  }
}