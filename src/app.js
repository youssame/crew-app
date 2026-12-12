import { employees, shifts } from "./data.js";
import { calculateShiftHours, calculatePay } from "./payCalculator.js";

// All state lives in memory, in this array. Nothing is persisted —
// reloading the page resets to the static data in data.js. That's
// intentional: this is a training app, not a product.
const state = { shifts: [...shifts] };

const employeeById = (id) => employees.find((e) => e.id === id);

function formatDate(dateStr) {
  const d = new Date(`${dateStr}T00:00:00`);
  return d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
}

function renderEmployees() {
  const grid = document.getElementById("employee-list");
  grid.innerHTML = employees
    .map(
      (e) => `
      <div class="card employee-card">
        <div class="avatar">${e.name.split(" ").map((p) => p[0]).join("")}</div>
        <div>
          <p class="employee-name">${e.name}</p>
          <span class="badge ${e.role === "Lead" ? "badge-lead" : ""}">${e.role}</span>
          <p class="rate">$${e.hourlyRate.toFixed(2)} / hr</p>
        </div>
      </div>`
    )
    .join("");
}

function renderShifts() {
  const tbody = document.getElementById("shift-table-body");
  const sorted = [...state.shifts].sort((a, b) => a.date.localeCompare(b.date));

  tbody.innerHTML = sorted
    .map((shift) => {
      const employee = employeeById(shift.employeeId);
      if (!employee) return "";
      const hours = calculateShiftHours(shift);
      const pay = calculatePay(employee, shift);
      const weekend = [0, 6].includes(new Date(`${shift.date}T00:00:00`).getDay());
      return `
        <tr>
          <td>
            <span class="employee-dot ${employee.role === "Lead" ? "dot-lead" : ""}"></span>
            ${employee.name}
          </td>
          <td>${formatDate(shift.date)} ${weekend ? '<span class="tag-weekend">weekend</span>' : ""}</td>
          <td>${shift.startTime}&ndash;${shift.endTime} <span class="muted">(${hours}h)</span></td>
          <td class="pay">$${pay.toFixed(2)}</td>
        </tr>`;
    })
    .join("");
}

function populateEmployeeSelect() {
  const select = document.getElementById("shift-employee");
  select.innerHTML = employees
    .map((e) => `<option value="${e.id}">${e.name}</option>`)
    .join("");
}

function renderAll() {
  renderEmployees();
  renderShifts();
}

function handleAddShift(event) {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);

  const newShift = {
    id: `s${Date.now()}`,
    employeeId: data.get("employeeId"),
    date: data.get("date"),
    startTime: data.get("startTime"),
    endTime: data.get("endTime")
  };

  if (!newShift.date || !newShift.startTime || !newShift.endTime) return;
  if (newShift.endTime <= newShift.startTime) {
    alert("End time must be after start time.");
    return;
  }

  state.shifts.push(newShift);
  renderShifts();
  form.reset();
}

populateEmployeeSelect();
renderAll();
document.getElementById("shift-form").addEventListener("submit", handleAddShift);
