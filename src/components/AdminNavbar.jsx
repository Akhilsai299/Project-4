import { Link, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";


function AdminNavbar() {

    const navigate = useNavigate();

const handleLogout = () => {
  localStorage.removeItem("currentUser");
  navigate("/login");
};
  return (
    <div className="navbar">
      <div className="nav-left-circle"></div>

      <div className="nav-links">
        <Link to="/admin/dashboard">Home</Link>
        <Link to="/admin/users">Users</Link>
        <Link to="/admin/reports">Reports</Link>
        <Link to="/admin/profile">Profile</Link>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      <div className="nav-right-circle"></div>
    </div>
  );
}

export default AdminNavbar;