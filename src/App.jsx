import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";

/* context & helpers */
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";

/*Admin Pages */
import AdminDashboard from "./pages/AdminDashboard";
import Users from "./pages/Users";
import Reports from "./pages/Reports";

/* User Pages */
import UserDashboard from "./pages/UserDashboard";
import RequestAid from "./pages/RequestAid";
import MyRequests from "./pages/MyRequests";
import TrackDelivery from "./pages/TrackDelivery";
import Profile from "./pages/Profile";

/* Donor Pages */
import DonorDashboard from "./pages/DonorDashboard";
import Donate from "./pages/Donate";
import MyDonations from "./pages/MyDonations";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />

          {/* User Routes */}
          <Route
            path="/user/dashboard"
            element={
              <ProtectedRoute roles={["user"]}>
                <Layout>
                  <UserDashboard />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/request-aid"
            element={
              <ProtectedRoute roles={["user"]}>
                <Layout>
                  <RequestAid />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/my-requests"
            element={
              <ProtectedRoute roles={["user"]}>
                <Layout>
                  <MyRequests />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/track-delivery"
            element={
              <ProtectedRoute roles={["user"]}>
                <Layout>
                  <TrackDelivery />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/profile"
            element={
              <ProtectedRoute roles={["user"]}>
                <Layout>
                  <Profile />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Donor Routes */}
          <Route
            path="/donor/dashboard"
            element={
              <ProtectedRoute roles={["donor"]}>
                <Layout>
                  <DonorDashboard />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/donor/donate"
            element={
              <ProtectedRoute roles={["donor"]}>
                <Layout>
                  <Donate />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/donor/my-donations"
            element={
              <ProtectedRoute roles={["donor"]}>
                <Layout>
                  <MyDonations />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/donor/profile"
            element={
              <ProtectedRoute roles={["donor"]}>
                <Layout>
                  <Profile />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute roles={["admin"]}>
                <Layout>
                  <AdminDashboard />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute roles={["admin"]}>
                <Layout>
                  <Users />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/profile"
            element={
              <ProtectedRoute roles={["admin"]}>
                <Layout>
                  <Profile />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/reports"
            element={
              <ProtectedRoute roles={["admin"]}>
                <Layout>
                  <Reports />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;