import { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";

export default function App() {
  const [students, setStudents] = useState([]);

  // Returns false if the ID is already taken.
  function addStudent(student) {
    const taken = students.some(
      (s) => s.id.toLowerCase() === student.id.toLowerCase()
    );
    if (taken) return false;
    setStudents([...students, student]);
    return true;
  }

  function deleteStudent(id) {
    setStudents(students.filter((s) => s.id !== id));
  }

  function clearStudents() {
    if (window.confirm("Delete all student records?")) {
      setStudents([]);
    }
  }

  return (
    <main className="container">
      <h1>Student Information System</h1>
      <StudentForm onAdd={addStudent} />
      <StudentList
        students={students}
        onDelete={deleteStudent}
        onClear={clearStudents}
      />
    </main>
  );
}
