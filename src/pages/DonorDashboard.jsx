import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

function DonorDashboard() {

  const navigate = useNavigate();

  const [donations, setDonations] = useState([]);
const [recentDonation, setRecentDonation] = useState(null);

useEffect(() => {
  const loadDonations = () => {
    const stored =
      JSON.parse(localStorage.getItem("donations")) || [];

    setDonations(stored);

    if (stored.length > 0) {
      setRecentDonation(stored[0]);
    }
  };

  loadDonations();

  window.addEventListener("donationUpdated", loadDonations);

  return () => {
    window.removeEventListener("donationUpdated", loadDonations);
  };
}, []);

  return (
    <div>
      <div className="dashboard-container">

        {/* Page Header */}
        <h1 className="page-title">Donor Dashboard</h1>
        <p className="page-subtitle">
          Contribute to active drives and monitor your donations.
        </p>

        {/* Summary Cards */}
        <div className="summary-row">

          <div className="summary-card">
            <h3>Total Donations</h3>
            <p>{donations.length}</p>
          </div>

          <div className="summary-card">
            <h3>Pending</h3>
            <p>
              {donations.filter(d => d.status === "Pending").length}
            </p>
          </div>

          <div className="summary-card">
            <h3>Approved</h3>
            <p>
              {donations.filter(d => d.status === "Approved").length}
            </p>
          </div>

        </div>

        {/* Donate Button */}
        <div className="request-section">
          <button
            className="donate-button"
            onClick={() => navigate("/donor/donate")}
          >
            Donate Now!
          </button>
        </div>

        {/* Recent Donation */}
        <div className="recent-section">
          <h2 className="section-title">Recent Donation</h2>

          {recentDonation ? (
            <div
  className="card clickable"
  onClick={() => navigate("/donor/my-donations")}
>
  <p><strong>Item:</strong> {recentDonation.item}</p>
  <p><strong>Location:</strong> {recentDonation.location}</p>
  <p><strong>Status:</strong> {recentDonation.status}</p>
</div>
          ) : (
            <div className="card">
              <p>No donations yet.</p>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default DonorDashboard;