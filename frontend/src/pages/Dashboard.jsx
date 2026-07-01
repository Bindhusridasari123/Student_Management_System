import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";
import MarksChart from "../components/MarksChart";
import "./Dashboard.css";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    total_students: 0,
    average_marks: 0,
    average_attendance: 0,
  });

  const [chartData, setChartData] = useState([]);
  const [students, setStudents] = useState([]);

  // LOAD ALL DATA
  useEffect(() => {
    fetchStats();
    fetchChartData();
    fetchStudents();
  }, []);

  // ---------------- STATS ----------------
  const fetchStats = async () => {
    try {
      const response = await API.get("stats/");
      setStats(response.data);
    } catch (error) {
      console.log("Stats Error:", error);
    }
  };

  // ---------------- CHART ----------------
  const fetchChartData = async () => {
    try {
      const response = await API.get("marks-chart/");
      setChartData(response.data);
    } catch (error) {
      console.log("Chart Error:", error);
    }
  };

  // ---------------- STUDENTS LIST ----------------
  const fetchStudents = async () => {
    try {
      const response = await API.get("list/");
      setStudents(response.data);
    } catch (error) {
      console.log("Students Error:", error);
    }
  };

  return (
    <div className="dashboard-container">

      <Sidebar />

      <div className="main-content">

        <h1>Student Management Dashboard 🚀</h1>

        {/* ---------------- STATS CARDS ---------------- */}
        <div className="cards">

          <div className="card">
            <h3>Total Students</h3>
            <p>{stats.total_students}</p>
          </div>

          <div className="card">
            <h3>Average Marks</h3>
            <p>{stats.average_marks}%</p>
          </div>

          <div className="card">
            <h3>Attendance</h3>
            <p>{stats.average_attendance}%</p>
          </div>

          <div className="card">
            <h3>Departments</h3>
            <p>Coming Soon</p>
          </div>

        </div>

        {/* ---------------- CHART ---------------- */}
        <div className="chart-container">
          <h2>Student Marks Analysis</h2>

          {chartData && chartData.length > 0 ? (
            <MarksChart chartData={chartData} />
          ) : (
            <p>No Chart Data Available</p>
          )}
        </div>

        {/* ---------------- STUDENT LIST ---------------- */}
        <div className="student-list">
          <h2>All Students</h2>

          {students.map((s) => (
            <div
              key={s.id}
              className="student-card"
              onClick={() => navigate(`/student/${s.id}`)}
            >
              <p><b>{s.name}</b></p>
              <p>Marks: {s.marks}</p>
              <p>Attendance: {s.attendance}%</p>
            </div>
          ))}
        </div>

        {/* ---------------- RECENT ACTIVITY ---------------- */}
        <div className="recent-section">
          <h2>Recent Activity</h2>

          <div className="recent-card">
            <p>✔ Student records connected to MySQL</p>
            <p>✔ Dashboard stats from Django API</p>
            <p>✔ Marks chart using live backend data</p>
            <p>✔ Click student → profile page working</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;