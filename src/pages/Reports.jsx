import { useEffect, useState } from "react";
import AdminNavbar from "../components/AdminNavbar";
import "../styles/Dashboard.css";

function Reports() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const storedRequests =
      JSON.parse(localStorage.getItem("userRequests")) || [];
    setRequests(storedRequests);
  }, []);

  const handleApprove = (index) => {
    const updatedRequests = [...requests];
    updatedRequests[index].status = "Approved";

   localStorage.setItem(
  "userRequests",
  JSON.stringify(updatedRequests)
);

window.dispatchEvent(new Event("requestUpdated"));

setRequests(updatedRequests);
  };

  return (
    <div>
      <AdminNavbar />

      <div className="dashboard-container">
        <h1 className="page-title">Reports & Approvals</h1>
        <p className="page-subtitle">
          Review and approve incoming aid requests.
        </p>

        {requests.length === 0 ? (
          <div className="admin-pill">
            No requests found
          </div>
        ) : (
          requests.map((req, index) => (
            <div key={index} className="report-card">

              <div className="report-info">
                <h3>{req.item}</h3>
                <p><strong>Location:</strong> {req.location}</p>
                <p>
                  <strong>Status:</strong>{" "}
                  <span className={
                    req.status === "Approved"
                      ? "status-green"
                      : "status-red"
                  }>
                    {req.status}
                  </span>
                </p>
              </div>

              {req.status !== "Approved" && (
                <button
                  className="approve-btn"
                  onClick={() => handleApprove(index)}
                >
                  Approve
                </button>
              )}

            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Reports;