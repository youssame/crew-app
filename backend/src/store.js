// Tiny in-memory data store, seeded with sample data.
// Good enough for a training exercise -- not a real database.

let employees = [
  { id: 1, name: "Amina", role: "Technician", hourlyRate: 22 },
  { id: 2, name: "Noah", role: "Technician", hourlyRate: 22 },
  { id: 3, name: "Priya", role: "Lead", hourlyRate: 30 },
];

let shifts = [
  { id: 1, employeeId: 1, date: "2026-12-08", startHour: 9, endHour: 17, completed: true },
  { id: 2, employeeId: 2, date: "2026-12-08", startHour: 17, endHour: 23, completed: false },
  { id: 3, employeeId: 3, date: "2026-12-09", startHour: 9, endHour: 18, completed: false },
];

let nextShiftId = 4;

export function listEmployees() {
  return employees;
}

export function getEmployee(id) {
  return employees.find((e) => e.id === Number(id));
}

export function listShifts() {
  return shifts;
}

export function addShift({ employeeId, date, startHour, endHour }) {
  const shift = {
    id: nextShiftId++,
    employeeId: Number(employeeId),
    date,
    startHour: Number(startHour),
    endHour: Number(endHour),
    completed: false,
  };
  shifts.push(shift);
  return shift;
}

export function completeShift(id) {
  const shift = shifts.find((s) => s.id === Number(id));
  if (!shift) return null;
  shift.completed = true;
  return shift;
}

export function getShift(id) {
  return shifts.find((s) => s.id === Number(id));
}
