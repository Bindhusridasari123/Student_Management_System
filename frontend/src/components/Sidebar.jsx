import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUserGraduate,
  FaClipboardCheck,
  FaChartBar,
  FaChartLine,
  FaBullhorn,
  FaFileAlt,
  FaCog,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";

import "./Sidebar.css";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: <FaTachometerAlt /> },
    { name: "Students", path: "/students", icon: <FaUserGraduate /> },
    { name: "Attendance", path: "/attendance", icon: <FaClipboardCheck /> },
    { name: "Marks", path: "/marks", icon: <FaChartBar /> },
    { name: "Analytics", path: "/analytics", icon: <FaChartLine /> },
    { name: "Notices", path: "/notices", icon: <FaBullhorn /> },
    { name: "Reports", path: "/reports", icon: <FaFileAlt /> },
    { name: "Settings", path: "/settings", icon: <FaCog /> },
    { name: "Profile", path: "/profile", icon: <FaUserCircle /> },
  ];

  return (
    <div className="sidebar">

      <div className="logo">
        <h2>🎓 SMS</h2>
        <p>Student ERP</p>
      </div>

      <div className="menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              isActive ? "menu-item active" : "menu-item"
            }
          >
            <span className="icon">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>

      <div className="logout">
        <NavLink to="/" className="menu-item">
          <FaSignOutAlt />
          <span>Logout</span>
        </NavLink>
      </div>

    </div>
  );
}

export default Sidebar;