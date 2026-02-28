import { useEffect, useState } from "react";
import AdminNavbar from "../components/AdminNavbar";
import "../styles/Dashboard.css";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const storedUsers =
      JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  }, []);

  const getPermissions = (role) => {
    switch (role) {
      case "admin":
        return [
          "Manage Users",
          "Approve Requests",
          "View Reports",
          "Manage Deliveries"
        ];
      case "donor":
        return [
          "Donate Items",
          "View My Donations",
          "Track Donation Status"
        ];
      case "user":
        return [
          "Request Aid",
          "Track Delivery",
          "View My Requests"
        ];
      default:
        return [];
    }
  };

  return (
    <div>
      <AdminNavbar />

      <div className="dashboard-container">
        <h1 className="page-title">Users & Permissions</h1>
        <p className="page-subtitle">
          Overview of all system users and their access rights.
        </p>

        <div className="users-table">

          {users.length === 0 ? (
            <div className="admin-pill">
              No registered users found
            </div>
          ) : (
            users.map((user, index) => (
              <div key={index} className="user-card">

                <div className="user-header">
                  <h3>{user.name}</h3>
                  <span className={`role-badge role-${user.role}`}>
                    {user.role.charAt(0).toUpperCase() +
                      user.role.slice(1)}
                  </span>
                </div>

                <p><strong>Email:</strong> {user.email}</p>

                <div className="permissions-section">
                  <h4>Permissions</h4>
                  <ul>
                    {getPermissions(user.role).map(
                      (perm, i) => (
                        <li key={i}>{perm}</li>
                      )
                    )}
                  </ul>
                </div>

              </div>
            ))
          )}

        </div>
      </div>
    </div>
  );
}

export default Users;