import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/Dashboard.css";

function UserDashboard() {
  const navigate = useNavigate();
  const [recentRequest, setRecentRequest] = useState(null);

  useEffect(() => {

  const loadRecent = () => {
    const stored =
      JSON.parse(localStorage.getItem("userRequests")) || [];

    if (stored.length > 0) {
      setRecentRequest(stored[0]);
    }
  };

  loadRecent();

  window.addEventListener("requestUpdated", loadRecent);

  return () => {
    window.removeEventListener("requestUpdated", loadRecent);
  };

}, []);

  return (
    <div>
      <div className="dashboard-container">
        <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">
            Manage your requests and track your aid efficiently.
         </p>

         <div className="summary-row">

  <div className="summary-card">
    <h3>Active Requests</h3>
    <p>2 Ongoing</p>
  </div>

  <div className="summary-card">
    <h3>Completed Deliveries</h3>
    <p>5 Delivered</p>
  </div>

  <div className="summary-card">
    <h3>Pending Approvals</h3>
    <p>1 Waiting</p>
  </div>

</div>

        {/* Request Help Button */}
        <div className="request-section">
          <button
            className="request-button"
            onClick={() => navigate("/user/request-aid")}
          >
            Request Help!
          </button>
        </div>

        {/* Recent Request Card */}
        <div className="recent-section">
          <h2 className="section-title">Recent Request</h2>

          {recentRequest ? (
  <div className="card">
    <p><strong>Item:</strong> {recentRequest.item}</p>
    <p><strong>Location:</strong> {recentRequest.location}</p>
    <p><strong>Status:</strong> {recentRequest.status}</p>
  </div>
) : (
  <div className="card">
    <p>No recent requests yet.</p>
  </div>
)}
        </div>

      </div>
    </div>
  );
}

export default UserDashboard;