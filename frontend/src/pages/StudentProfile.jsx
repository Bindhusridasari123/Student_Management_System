import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import "./Profile.css";

function StudentProfile() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [edit, setEdit] = useState(false);

  useEffect(() => {
    fetchStudent();
  }, [id]);

  const fetchStudent = async () => {
    const res = await API.get(`students/${id}/`);
    setStudent(res.data);
  };

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const saveData = async () => {
    await API.put(`update/${id}/`, student);
    setEdit(false);
    fetchStudent();
  };

  if (!student) return <h2>Loading...</h2>;

  return (
    <div className="profile-container">

      <div className="profile-card">

        <h2>🎓 Student Profile</h2>

        <div className="badge">
          {student.marks >= 90 ? "🏆 Top Performer" : "Student"}
        </div>

        <label>Name</label>
        {edit ? (
          <input name="name" value={student.name} onChange={handleChange} />
        ) : (
          <p>{student.name}</p>
        )}

        <label>Marks</label>
        {edit ? (
          <input name="marks" value={student.marks} onChange={handleChange} />
        ) : (
          <p>{student.marks}</p>
        )}

        <label>Attendance</label>
        {edit ? (
          <input name="attendance" value={student.attendance} onChange={handleChange} />
        ) : (
          <p>{student.attendance}%</p>
        )}

        <div className="buttons">
          {edit ? (
            <>
              <button onClick={saveData}>Save</button>
              <button onClick={() => setEdit(false)}>Cancel</button>
            </>
          ) : (
            <button onClick={() => setEdit(true)}>Edit</button>
          )}
        </div>

      </div>

    </div>
  );
}

export default StudentProfile;