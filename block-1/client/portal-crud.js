const API_BASE = "http://localhost:5000/api/activities";

// TODO (Block 1): Complete all 4 CRUD fetch calls with proper headers & response.ok checks
export async function loadActivities() {
  const res = await fetch(API_BASE);
  if (!res.ok) throw new Error(`GET failed: ${res.status}`);
  return res.json();
}

export async function addActivity(title) {
  // TODO: Send POST with headers: { "Content-Type": "application/json" } and JSON body
  try{
  const data= await fetch(API_BASE, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title }) });
  if(!res.ok){
    throw new error ("there is an error");
  }
  return res.json ;
}
catch(error){
   
}
}

export async function toggleActivityStatus(id, currentStatus) {
  try{
  const nextStatus = currentStatus === "open" ? "completed" : "open";
  const data= await fetch(`${API_BASE}/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: nextStatus }) });
  if(!res.ok){
    throw new error ("there is an error");
  }
  return res.json();
}
catch(error){

}
  // TODO: Send PUT to `${API_BASE}/${id}` with updated status
}

export async function removeActivity(id) {
  try{
  const data= await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
     if(!res.ok){
    throw new error ("there is an error");
  }
  return res.json();
  }
  catch(error){

  }
  // TODO: Send DELETE to `${API_BASE}/${id}`
}
