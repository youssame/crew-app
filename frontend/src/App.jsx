import { useEffect, useState } from "react";
import { getEmployees, getShifts, createShift, completeShift } from "./api.js";
import EmployeeList from "./components/EmployeeList.jsx";
import ShiftList from "./components/ShiftList.jsx";
import ShiftForm from "./components/ShiftForm.jsx";

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [shifts, setShifts] = useState([]);

  async function refresh() {
    setEmployees(await getEmployees());
    setShifts(await getShifts());
  }

  useEffect(() => {
    refresh();
  }, []);

  async function handleCreate(shift) {
    await createShift(shift);
    refresh();
  }

  async function handleComplete(id) {
    await completeShift(id);
    refresh();
  }

  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 720, margin: "2rem auto" }}>
      <h1>Crew</h1>
      <p>A small shift-scheduling tool &mdash; the shared exercise project for this course.</p>
      <EmployeeList employees={employees} />
      <ShiftList shifts={shifts} onComplete={handleComplete} />
      <ShiftForm employees={employees} onCreate={handleCreate} />
    </main>
  );
}
