import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";
import { useAuth } from "../hooks/useAuth";

function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("user");

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = () => {
    if (!name || !email) {
      alert("Please enter your name and email.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    const newUser = { name, email, role };
    login(newUser);

    // Navigate based on role
    if (role === "user") navigate("/user/dashboard");
    if (role === "donor") navigate("/donor/dashboard");
    if (role === "admin") navigate("/admin/dashboard");
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <h2>Aid Link Login</h2>

        <input
          type="text"
          placeholder="Enter Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="login-input"
        />

        <input
          type="email"
          placeholder="Enter Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="login-input"
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="login-input"
        >
          <option value="user">User</option>
          <option value="donor">Donor</option>
          <option value="admin">Admin</option>
        </select>

        <button onClick={handleLogin} className="login-button">
          Login
        </button>

      </div>
    </div>
  );
}

export default Login;