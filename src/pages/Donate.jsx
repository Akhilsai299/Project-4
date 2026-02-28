import { useState, useEffect } from "react";
import "../styles/Dashboard.css";

function Donate() {

  const [showPopup, setShowPopup] = useState(false);
  const [quantities, setQuantities] = useState({});
  const [customItems, setCustomItems] = useState([
    { location: "", item: "", quantity: "" },
    { location: "", item: "", quantity: "" },
    { location: "", item: "", quantity: "" }
  ]);

const [drives, setDrives] = useState([]);

useEffect(() => {
  const userRequests =
    JSON.parse(localStorage.getItem("userRequests")) || [];

  const formattedRequests = userRequests.map((req, index) => ({
    id: index + 1,
    location: req.location,
    item: req.item
  }));

  setDrives(formattedRequests);
}, []);

  const locationOptions = [
    "Vijayawada Flood Drive",
    "Guntur Fire Safety Drive",
    "Guntur Sanitation Drive",
    "Tadepalli Shelter Drive"
  ];

  const handleQuantityChange = (id, value) => {
    setQuantities({
      ...quantities,
      [id]: value
    });
  };

  const handleCustomChange = (index, field, value) => {
    const updated = [...customItems];
    updated[index][field] = value;
    setCustomItems(updated);
  };

  const handleDonate = (location, item, quantity) => {
    const qty = Number(quantity);

    if (!location || !item || !qty || qty <= 0) {
      alert("Please fill all fields correctly.");
      return;
    }

    const newDonation = {
      item,
      location,
      quantity: qty,
      status: "Pending"
    };

    const existing =
      JSON.parse(localStorage.getItem("donations")) || [];

    localStorage.setItem(
      "donations",
      JSON.stringify([newDonation, ...existing])
    );

    setShowPopup(true);
  };

  return (
    <div>
      <div className="dashboard-container">

        <h1 className="page-title">Donate</h1>
        <p className="page-subtitle">
          Support ongoing drives or create your own custom donation.
        </p>

        {/* ===================== */}
        {/* REQUESTED DONATIONS  */}
        {/* ===================== */}
        <div className="donation-section">
          <h2 className="section-heading">Active Requested Donations</h2>

          {drives.map((drive) => (
            <div key={drive.id} className="donate-card">

              <div className="donation-info">
                <p><strong>Drive:</strong> {drive.location}</p>
                <p><strong>Required Item:</strong> {drive.item}</p>
              </div>

              <div className="donation-action">
                <input
                  type="number"
                  placeholder="Qty"
                  className="qty-input"
                  value={quantities[drive.id] || ""}
                  onChange={(e) =>
                    handleQuantityChange(drive.id, e.target.value)
                  }
                />

                <button
                  className="donate-small-btn"
                  onClick={() =>
                    handleDonate(
                      drive.location,
                      drive.item,
                      quantities[drive.id]
                    )
                  }
                >
                  Donate
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* ===================== */}
        {/* CUSTOM DONATIONS     */}
        {/* ===================== */}
        <div className="donation-section">
          <h2 className="section-heading">Custom Donations</h2>

          {customItems.map((row, index) => (
            <div key={index} className="donate-card">

              <div className="donation-action">

                <select
                  className="custom-select"
                  value={row.location}
                  onChange={(e) =>
                    handleCustomChange(index, "location", e.target.value)
                  }
                >
                  <option value="">Select Drive</option>
                  {locationOptions.map((option, i) => (
                    <option key={i} value={option}>
                      {option}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  placeholder="Enter Item"
                  className="custom-input"
                  value={row.item}
                  onChange={(e) =>
                    handleCustomChange(index, "item", e.target.value)
                  }
                />

                <input
                  type="number"
                  placeholder="Qty"
                  className="custom-input"
                  value={row.quantity}
                  onChange={(e) =>
                    handleCustomChange(index, "quantity", e.target.value)
                  }
                />

                <button
                  className="donate-small-btn"
                  onClick={() =>
                    handleDonate(row.location, row.item, row.quantity)
                  }
                >
                  Donate
                </button>

              </div>

            </div>
          ))}
        </div>

        {/* Success Popup */}
        {showPopup && (
          <div className="popup-overlay">
            <div className="popup">
              <h3>Donation Successful!</h3>
              <button onClick={() => setShowPopup(false)}>
                Close
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default Donate;