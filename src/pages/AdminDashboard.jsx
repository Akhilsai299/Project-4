import { useEffect, useState } from "react";
import "../styles/Dashboard.css";

function AdminDashboard() {

  const [recentRequests, setRecentRequests] = useState([]);
  const [recentDonations, setRecentDonations] = useState([]);

  useEffect(() => {

  const loadData = () => {
    const requests =
      JSON.parse(localStorage.getItem("userRequests")) || [];

      console.log("Loaded Requests:", requests);

    const donations =
      JSON.parse(localStorage.getItem("donations")) || [];

    setRecentRequests(requests.slice(0, 5));
    setRecentDonations(donations.slice(0, 5));
  };

  // Load initially
  loadData();

  // Listen for storage changes (works across tabs)
  const handleStorageChange = (event) => {
    if (
      event.key === "userRequests" ||
      event.key === "donations"
    ) {
      loadData();
    }
  };

  window.addEventListener("storage", handleStorageChange);

  return () => {
    window.removeEventListener("storage", handleStorageChange);
  };

}, []);

  return (
    <div>
      <div className="dashboard-container">

        <h1 className="page-title">Admin Dashboard</h1>
        <p className="page-subtitle">
          Monitor recent system activity and contributions.
        </p>

        <div className="admin-grid">

          {/* LEFT SIDE — Recent Requests */}
          <div className="admin-card large-card">
            <h2>Recent Requests</h2>

            {recentRequests.length === 0 ? (
              <div className="admin-pill">
                No recent requests
              </div>
            ) : (
              recentRequests.map((req, index) => (
                <div key={index} className="admin-pill">
                  {req.item || "Item"} - {req.location || "Location"}
                </div>
              ))
            )}
          </div>

          {/* RIGHT SIDE — Recent Donations */}
          <div className="admin-right-column">
            <div className="admin-card">
              <h3>Recent Donations</h3>

              {recentDonations.length === 0 ? (
                <div className="admin-pill">
                  No recent donations
                </div>
              ) : (
                recentDonations.map((donation, index) => (
                  <div key={index} className="admin-pill">
                    {donation.item || "Item"} - {donation.location || "Location"}
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;