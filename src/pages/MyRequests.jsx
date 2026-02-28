import { useEffect, useState } from "react";
import "../styles/Dashboard.css";

function MyRequests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {

  const loadRequests = () => {
    const stored =
      JSON.parse(localStorage.getItem("userRequests")) || [];
    setRequests(stored);
  };

  loadRequests();

  window.addEventListener("requestUpdated", loadRequests);

  return () => {
    window.removeEventListener("requestUpdated", loadRequests);
  };

}, []);
  const getStatusClass = (status) => {
    if (status === "Approved") return "status-green";
    if (status === "Rejected") return "status-red";
    return "status-red"; // Pending = red
  };

  return (
    <div>
      <div className="dashboard-container">

        <h1 className="page-title">My Requests</h1>
<p className="page-subtitle">
  Track the status of your submitted assistance requests.
</p>

<div className="summary-row">
  <div className="summary-card">
    <h3>Total Requests</h3>
    <p>{requests.length}</p>
  </div>
</div>

        {requests.length === 0 ? (
          <h3>No Requests Yet</h3>
        ) : (
          requests.map((req, index) => (
            <div key={index} className="request-list-card">

              <div>
                <strong>Item:</strong> {req.item}
              </div>

              <div>
                <strong>Location:</strong> {req.location}
              </div>

              <div className="status-section">
                <strong>Status:</strong>
                <span
                  className={`status-dot ${getStatusClass(req.status)}`}
                ></span>
              </div>

            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default MyRequests;