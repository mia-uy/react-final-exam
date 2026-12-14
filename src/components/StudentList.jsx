export default function StudentList({ students, onDelete, onClear }) {
  if (students.length === 0) {
    return <p className="card">No student records yet. Add one above.</p>;
  }

  return (
    <section className="card">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.course}</td>
              <td>
                <button className="danger" onClick={() => onDelete(s.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button className="danger" onClick={onClear}>
        Clear all
      </button>
    </section>
  );
}
