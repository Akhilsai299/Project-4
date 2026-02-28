import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <h1 className="home-title">Aid Link</h1>
      <p className="home-subtitle">
        Connecting donors and communities during emergencies
      </p>

      <div className="role-container">

        <div className="role-card">
          <h3>Donor</h3>
          <button onClick={() => navigate("/donor/dashboard")}>
            Enter
          </button>
        </div>

        <div className="role-card">
          <h3>User</h3>
          <button onClick={() => navigate("/user/dashboard")}>
            Enter
          </button>
        </div>



        <div className="role-card">
          <h3>Admin</h3>
          <button onClick={() => navigate("/admin/dashboard")}>
            Enter
          </button>
        </div>

      </div>
    </div>
  );
}

export default Home;