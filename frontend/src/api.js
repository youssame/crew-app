const BASE = "/api";

export async function getEmployees() {
  const res = await fetch(`${BASE}/employees`);
  return res.json();
}

export async function getShifts() {
  const res = await fetch(`${BASE}/shifts`);
  return res.json();
}

export async function createShift(shift) {
  const res = await fetch(`${BASE}/shifts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(shift),
  });
  return res.json();
}

export async function completeShift(id) {
  const res = await fetch(`${BASE}/shifts/${id}/complete`, { method: "PATCH" });
  return res.json();
}
