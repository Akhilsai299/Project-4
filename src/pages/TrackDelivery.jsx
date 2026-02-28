import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import "../styles/Dashboard.css";

function TrackDelivery() {
  const [userDeliveries, setUserDeliveries] = useState([]);



  // Existing Demo Deliveries (Keep these)
  const demoDeliveries = [
    {
      item: "Books",
      quantity: 5,
      location: "Vijayawada",
      stage: 1,
      labels: ["Pending Approve", "Not Dispatched", "Not Delivered"]
    },
    {
      item: "Heater",
      quantity: 2,
      location: "Vijayawada",
      stage: 2,
      labels: ["Approved", "Dispatch Pending", "Not Delivered"]
    }
  ];

  useEffect(() => {

  const loadDeliveries = () => {
    const stored =
      JSON.parse(localStorage.getItem("userRequests")) || [];

    const formatted = stored.map((req) => ({
      item: req.item,
      location: req.location,
      stage: req.status === "Approved" ? 2 : 1,
      labels: ["Pending Approve", "Dispatch Pending", "Delivered"]
    }));

    setUserDeliveries(formatted);
  };

  loadDeliveries();

  window.addEventListener("requestUpdated", loadDeliveries);

  return () => {
    window.removeEventListener("requestUpdated", loadDeliveries);
  };

}, []);
  const allDeliveries = [...userDeliveries, ...demoDeliveries];

  const getCircleClass = (stage, step) => {
    if (stage === step) return "red";
    if (stage > step) return "green";
    return "grey";
  };

  return (
    <div>
      <Navbar />


      <div className="dashboard-container">

        <h1 className="page-title">Track Deliveries</h1>
<p className="page-subtitle">
  Monitor the approval and dispatch progress of your requests.
</p>

        {allDeliveries.map((delivery, index) => (
          <div key={index} className="track-card">

            <div className="track-item">
  <div>
    <strong>Item:</strong> {delivery.item}
  </div>

  <div>
    <strong>Location:</strong> {delivery.location}
  </div>
</div>
<div className="legend">
  <span className="legend-dot red"></span> Pending
  <span className="legend-dot green"></span> Completed
</div>
            <div className="track-progress">

              {/* Step 1 */}
              <div className="step">
                <div className={`circle ${getCircleClass(delivery.stage, 1)}`}></div>
                <span>{delivery.labels[0]}</span>
              </div>

              <div className="arrow">→</div>

              {/* Step 2 */}
              <div className="step">
                <div className={`circle ${getCircleClass(delivery.stage, 2)}`}></div>
                <span>{delivery.labels[1]}</span>
              </div>

              <div className="arrow">→</div>

              {/* Step 3 */}
              <div className="step">
                <div className={`circle ${getCircleClass(delivery.stage, 3)}`}></div>
                <span>{delivery.labels[2]}</span>
              </div>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default TrackDelivery;