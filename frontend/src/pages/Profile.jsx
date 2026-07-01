import Sidebar from "../components/Sidebar";
import "./Profile.css";

function Profile() {
  return (
    <div className="profile-container">
      <Sidebar />

      <div className="profile-content">
        <div className="profile-card">

          <img
            src="https://via.placeholder.com/150"
            alt="student"
          />

          <h2>John Doe</h2>

          <p>Roll No: 101</p>
          <p>Department: CSE</p>
          <p>Email: john@gmail.com</p>
          <p>Phone: 9876543210</p>

        </div>
      </div>
    </div>
  );
}

export default Profile;