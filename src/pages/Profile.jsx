import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import "../styles/Dashboard.css";

function Profile() {
  const { currentUser } = useAuth();
  const [totalRequests, setTotalRequests] = useState(0);

  useEffect(() => {
    if (!currentUser) return;

    let count = 0;
    if (currentUser.role === "user") {
      const storedRequests =
        JSON.parse(localStorage.getItem("userRequests")) || [];
      count = storedRequests.length;
    } else if (currentUser.role === "donor") {
      const storedDonations =
        JSON.parse(localStorage.getItem("donations")) || [];
      count = storedDonations.length;
    } else if (currentUser.role === "admin") {
      const storedUsers =
        JSON.parse(localStorage.getItem("users")) || [];
      count = storedUsers.length;
    }
    setTotalRequests(count);
  }, [currentUser]);

  if (!currentUser) {
    return (
      <div className="dashboard-container">
        <h3>No user data found.</h3>
      </div>
    );
  }

  const user = currentUser;

  return (
    <div className="dashboard-container">
      <div className="profile-card">
        <h2 style={{ marginBottom: "25px" }}>My Profile</h2>

        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p>
          <strong>Role:</strong>{" "}
          {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
        </p>

        <div style={{ marginTop: "25px" }}>
          <strong>Member Since:</strong> 2026
        </div>
      </div>

      <div className="profile-stats" style={{ marginTop: "40px" }}>
        <div className="summary-card">
          <h3>
            {user.role === "donor"
              ? "Total Donations"
              : user.role === "admin"
              ? "Total Users"
              : "Total Requests"}
          </h3>
          <p>{totalRequests}</p>
        </div>

        <div className="summary-card">
          <h3>Status</h3>
          <p>Active</p>
        </div>
      </div>
    </div>
  );
}

export default Profile;