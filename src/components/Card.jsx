import "../styles/Dashboard.css";

function Card({ title, location, status }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>Location: {location}</p>
      <span className={`status ${status.toLowerCase()}`}>
        {status}
      </span>
    </div>
  );
}

export default Card;