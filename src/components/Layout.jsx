import Navbar from "./Navbar";
import "../styles/Layout.css";

function Layout({ children }) {
  return (
    <div>
      <Navbar />
      <div className="layout">
        <div className="sidebar">
          <p>Dashboard</p>
          <p>Drives</p>
          <p>Inventory</p>
          <p>Reports</p>
          <p>Profile</p>
        </div>

        <div className="content">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Layout;