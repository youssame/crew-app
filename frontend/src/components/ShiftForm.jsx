import { useState } from "react";

export default function ShiftForm({ employees, onCreate }) {
  const [employeeId, setEmployeeId] = useState(employees[0]?.id || "");
  const [date, setDate] = useState("");
  const [startHour, setStartHour] = useState(9);
  const [endHour, setEndHour] = useState(17);

  function handleSubmit(e) {
    e.preventDefault();
    onCreate({ employeeId, date, startHour, endHour });
    setDate("");
  }

  return (
    <section>
      <h2>Add a shift</h2>
      <form onSubmit={handleSubmit}>
        <select value={employeeId} onChange={(e) => setEmployeeId(e.target.value)}>
          {employees.map((e) => (
            <option key={e.id} value={e.id}>
              {e.name}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
        <input
          type="number"
          value={startHour}
          onChange={(e) => setStartHour(e.target.value)}
          min="0"
          max="23"
        />
        <input
          type="number"
          value={endHour}
          onChange={(e) => setEndHour(e.target.value)}
          min="1"
          max="24"
        />
        <button type="submit">Add shift</button>
      </form>
    </section>
  );
}
