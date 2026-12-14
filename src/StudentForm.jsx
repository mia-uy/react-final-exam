import { useState } from "react";

const emptyForm = { name: "", id: "", course: "" };

export default function StudentForm({ onAdd }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    const student = {
      name: form.name.trim(),
      id: form.id.trim(),
      course: form.course.trim(),
    };

    if (!student.name || !student.id || !student.course) {
      setError("Please fill in all fields.");
      return;
    }
    if (!onAdd(student)) {
      setError("That Student ID already exists.");
      return;
    }
    setForm(emptyForm);
    setError("");
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <input name="name" aria-label="Name" placeholder="Name"
        value={form.name} onChange={handleChange} />
      <input name="id" aria-label="Student ID" placeholder="Student ID"
        value={form.id} onChange={handleChange} />
      <input name="course" aria-label="Course" placeholder="Course"
        value={form.course} onChange={handleChange} />
      {error && <p className="error">{error}</p>}
      <button type="submit">Add student</button>
    </form>
  );
}
