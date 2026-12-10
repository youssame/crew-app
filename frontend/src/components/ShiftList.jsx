export default function ShiftList({ shifts, onComplete }) {
  return (
    <section>
      <h2>Shifts</h2>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Employee</th>
            <th>Hours</th>
            <th>Pay</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {shifts.map((s) => (
            <tr key={s.id}>
              <td>{s.date}</td>
              <td>{s.employeeName}</td>
              <td>
                {s.startHour}:00 &ndash; {s.endHour}:00
              </td>
              <td>${s.pay}</td>
              <td>{s.completed ? "Done" : "Scheduled"}</td>
              <td>
                {!s.completed && (
                  <button onClick={() => onComplete(s.id)}>Mark done</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
