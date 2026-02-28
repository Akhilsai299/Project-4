import { useState } from "react";
import "../styles/Dashboard.css";

function RequestAid() {
  const [formData, setFormData] = useState({
    food: "",
    water: "",
    clothes: "",
    blankets: "",
    medicine: "",
    address: ""
  });

  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.address) {
      alert("Please enter your address.");
      return;
    }

    const requestedItems = [];

    if (formData.food > 0) requestedItems.push(`Food (${formData.food})`);
    if (formData.water > 0) requestedItems.push(`Water (${formData.water})`);
    if (formData.clothes > 0) requestedItems.push(`Clothes (${formData.clothes})`);
    if (formData.blankets > 0) requestedItems.push(`Blankets (${formData.blankets})`);
    if (formData.medicine > 0) requestedItems.push(`Medicine (${formData.medicine})`);

    if (requestedItems.length === 0) {
      alert("Please request at least one item.");
      return;
    }

    const newRequest = {
      item: requestedItems.join(", "),
      location: formData.address,
      quantity: 1,
      status: "Pending",
      timestamp: Date.now()
    };

    const existing =
      JSON.parse(localStorage.getItem("userRequests")) || [];

    localStorage.setItem(
      "userRequests",
      JSON.stringify([newRequest, ...existing])
    );

    // 🔥 Dispatch AFTER saving
    window.dispatchEvent(new Event("requestUpdated"));

    setShowPopup(true);
  };

  return (
    <div>
      <div className="dashboard-container">

        <h1 className="page-title">Request Assistance</h1>
        <p className="page-subtitle">
          Submit your essential needs and our team will review your request.
        </p>

        <div className="info-panel">
          <div>✔ Fast Review</div>
          <div>✔ Verified Distribution</div>
          <div>✔ Emergency Priority Handling</div>
        </div>

        <form className="request-card" onSubmit={handleSubmit}>

          <div className="request-row">
            <label>Food:</label>
            <input type="number" name="food" placeholder="Enter Quantity" onChange={handleChange} />
          </div>

          <div className="request-row">
            <label>Water:</label>
            <input type="number" name="water" placeholder="Enter Quantity" onChange={handleChange} />
          </div>

          <div className="request-row">
            <label>Clothes:</label>
            <input type="number" name="clothes" placeholder="Enter Quantity" onChange={handleChange} />
          </div>

          <div className="request-row">
            <label>Blankets:</label>
            <input type="number" name="blankets" placeholder="Enter Quantity" onChange={handleChange} />
          </div>

          <div className="request-row">
            <label>Medicine:</label>
            <input type="number" name="medicine" placeholder="Enter Quantity" onChange={handleChange} />
          </div>

          <textarea
            name="address"
            placeholder="Enter Address"
            onChange={handleChange}
          />

          <button type="submit" className="submit-button">
            Submit Request
          </button>

        </form>

        {showPopup && (
          <div className="popup-overlay">
            <div className="popup">
              <h3>Request Submitted Successfully!</h3>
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

export default RequestAid;