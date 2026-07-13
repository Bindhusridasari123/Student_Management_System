import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function Students() {
  const [students, setStudents] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    roll_number: "",
    email: "",
    department: "",
    marks: "",
    attendance: ""
  });

  useEffect(() => {
    fetchStudents();
  }, []);

const fetchStudents = async () => {
  try {
    const response = await API.get("list/");
    console.log("API Response:", response.data);
    setStudents(response.data);
  } catch (error) {
    console.log("API Error:", error);
  }
};

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const addStudent = async (e) => {
    e.preventDefault();

    try {
      await API.post("create/", formData);

      setFormData({
        name: "",
        roll_number: "",
        email: "",
        department: "",
        marks: "",
        attendance: ""
      });

      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ marginLeft: "260px", padding: "20px", width: "100%" }}>
        <h1>Student Management</h1>

        <form onSubmit={addStudent}>
          <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
          <input name="roll_number" placeholder="Roll Number" value={formData.roll_number} onChange={handleChange} />
          <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
          <input name="department" placeholder="Department" value={formData.department} onChange={handleChange} />
          <input name="marks" placeholder="Marks" value={formData.marks} onChange={handleChange} />
          <input name="attendance" placeholder="Attendance" value={formData.attendance} onChange={handleChange} />

          <button type="submit">
            Add Student
          </button>
        </form>

        <hr />

        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Roll No</th>
              <th>Email</th>
              <th>Department</th>
              <th>Marks</th>
              <th>Attendance</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.roll_number}</td>
                <td>{student.email}</td>
                <td>{student.department}</td>
                <td>{student.marks}</td>
                <td>{student.attendance}%</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default Students;