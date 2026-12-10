export default function EmployeeList({ employees }) {
  return (
    <section>
      <h2>Team</h2>
      <ul>
        {employees.map((e) => (
          <li key={e.id}>
            {e.name} &mdash; {e.role}
          </li>
        ))}
      </ul>
    </section>
  );
}
