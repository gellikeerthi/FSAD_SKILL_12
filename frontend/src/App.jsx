import React, { useEffect, useState } from "react";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";

function App() {
  const [students, setStudents] = useState([]);

  // 🔥 GET DATA FROM BACKEND
  const fetchStudents = async () => {
    try {
      const res = await fetch("http://localhost:1973/api/students");
      const data = await res.json();
      setStudents(data);
    } catch (error) {
      console.error("Error fetching:", error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div>
      <h1>Student Management System</h1>

      <AddStudent refresh={fetchStudents} />
      <StudentList students={students} refresh={fetchStudents} />
    </div>
  );
}

export default App;