import { Link, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

function DonorNavbar() {
  const navigate = useNavigate();

const handleLogout = () => {
  localStorage.removeItem("currentUser");
  navigate("/login");
};
  return (
    <div className="navbar">
      <div className="brand">Aid Link</div>

      <div className="nav-links">
        <Link to="/donor/dashboard">Home</Link>
        <Link to="/donor/donate">Donate</Link>
        <Link to="/donor/my-donations">My Donations</Link>
        <Link to="/donor/profile">Profile</Link>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

export default DonorNavbar;