
import { Link } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Student Panel</h2>

      <Link to="/dashboard">Dashboard</Link>
      <Link to="/profile">Profile</Link>
      <Link to="/students">Students</Link>
      <Link to="/marks">Marks</Link>
      <Link to="/attendance">Attendance</Link>
    </div>
  );
}

export default Sidebar;