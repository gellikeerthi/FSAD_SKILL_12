import React, { useState } from "react";

function AddStudent({ refresh }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:1973/api/students", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, course }),
    });

    setName("");
    setEmail("");
    setCourse("");

    refresh(); // 🔥 reload list
  };

  return (
    <div>
      <h2>Add Student</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input placeholder="Course" value={course} onChange={(e) => setCourse(e.target.value)} />
        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default AddStudent;