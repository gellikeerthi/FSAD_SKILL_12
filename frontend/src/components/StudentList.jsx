import React from "react";

function StudentList({ students, refresh }) {

  const deleteStudent = async (id) => {
    await fetch(`http://localhost:1973/api/students/${id}`, {
      method: "DELETE",
    });
    refresh();
  };

  return (
    <div>
      <h2>Student List</h2>

      <table>
        <thead>
  <tr>
    <th>Name</th>
    <th>Email</th>
    <th>Course</th>
    <th>Action</th>
  </tr>
</thead>
        

        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="4">No Data Found</td>
            </tr>
          ) : (
            students.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>{s.course}</td>
                <td>
                  <button onClick={() => deleteStudent(s.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;