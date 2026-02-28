import { Link, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";
import { useAuth } from "../hooks/useAuth";

export function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  if (!currentUser) return null; // don't render navbar if not logged in

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const links = [];
  switch (currentUser.role) {
    case "user":
      links.push({ to: "/user/dashboard", text: "Home" });
      links.push({ to: "/user/request-aid", text: "Request Aid" });
      links.push({ to: "/user/my-requests", text: "My Requests" });
      links.push({ to: "/user/track-delivery", text: "Track Delivery" });
      links.push({ to: "/user/profile", text: "Profile" });
      break;
    case "donor":
      links.push({ to: "/donor/dashboard", text: "Home" });
      links.push({ to: "/donor/donate", text: "Donate" });
      links.push({ to: "/donor/my-donations", text: "My Donations" });
      links.push({ to: "/donor/profile", text: "Profile" });
      break;
    case "admin":
      links.push({ to: "/admin/dashboard", text: "Home" });
      links.push({ to: "/admin/users", text: "Users" });
      links.push({ to: "/admin/reports", text: "Reports" });
      links.push({ to: "/admin/profile", text: "Profile" });
      break;
    default:
      break;
  }

  return (
    <div className="navbar">
      <div className="brand">Aid Link</div>

      <div className="nav-links">
        {links.map((l) => (
          <Link key={l.to} to={l.to}>
            {l.text}
          </Link>
        ))}
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;