import { useEffect, useState } from "react";
import "../styles/Dashboard.css";

function MyDonations() {
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("donations")) || [];
    setDonations(stored);
  }, []);

  const getStatusClass = (status) => {
    if (status === "Approved") return "status-green";
    if (status === "Pending") return "status-orange";
    return "status-red";
  };

  return (
    <div>
      <div className="dashboard-container">

        <h1 className="page-title">My Donations</h1>
        <p className="page-subtitle">
          Track and manage all your contributed donations.
        </p>

        {donations.length === 0 ? (
          <div className="card">
            <p>No donations made yet.</p>
          </div>
        ) : (
          donations.map((donation, index) => (
            <div key={index} className="donation-list-card">

              <div className="donation-left">
                <p><strong>Item:</strong> {donation.item}</p>
                <p><strong>Location:</strong> {donation.location}</p>
                <p><strong>Quantity:</strong> {donation.quantity}</p>
              </div>

              <div className="status-section">
                <span>Status:</span>
                <div className={`status-dot ${getStatusClass(donation.status)}`}></div>
              </div>

            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default MyDonations;