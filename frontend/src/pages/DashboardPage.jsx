import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LoadingView from "../components/LoadingView";
import MessageBox from "../components/MessageBox";
import PageHeader from "../components/PageHeader";
import { useAuth } from "../context/AuthContext";
import apiClient from "../services/api";

const DashboardPage = () => {
  const { user } = useAuth();
  const [summaryData, setSummaryData] = useState(null);
  const [isLoading, setIsLoading] = useState(user?.role !== "user");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const loadSummaryData = async () => {
      if (user?.role === "user") {
        setIsLoading(false);
        return;
      }

      try {
        const response = await apiClient.get("/users?page=1&limit=5");
        setSummaryData(response.data.data);
      } catch (error) {
        setErrorMessage(error.response?.data?.message || "Summary load failed");
      } finally {
        setIsLoading(false);
      }
    };

    loadSummaryData();
  }, [user?.role]);

  if (isLoading) {
    return <LoadingView text="Loading dashboard..." />;
  }

  return (
    <div className="page-content">
      <PageHeader
        title="Dashboard"
        description="Professional overview for account access, role visibility and core admin actions."
      />

      <div className="grid-cards">
        <div className="info-card">
          <p className="mini-label">Logged In User</p>
          <h3>{user?.fullName}</h3>
          <p>{user?.email}</p>
        </div>
        <div className="info-card">
          <p className="mini-label">Role</p>
          <h3 className="capitalize-text">{user?.role}</h3>
          <p>Only allowed pages are shown in the left navigation.</p>
        </div>
        <div className="info-card">
          <p className="mini-label">Account Status</p>
          <h3 className="capitalize-text">{user?.status}</h3>
          <p>Your session is protected by JWT tokens.</p>
        </div>
      </div>

      <MessageBox text={errorMessage} type="error" />

      {user?.role !== "user" && summaryData ? (
        <>
          <div className="grid-cards">
            <div className="info-card">
              <p className="mini-label">Total Users</p>
              <h3>{summaryData.pagination.totalUsers}</h3>
              <p>Count from the current filtered API list.</p>
            </div>
            <div className="info-card">
              <p className="mini-label">Current Page</p>
              <h3>{summaryData.pagination.currentPage}</h3>
              <p>Default dashboard preview loads the first page.</p>
            </div>
            <div className="info-card">
              <p className="mini-label">Quick Action</p>
              <h3>{user?.role === "admin" ? "Admin Tools" : "Manager Tools"}</h3>
              <p>
                <Link to="/users" className="inline-link">
                  Open user directory
                </Link>
              </p>
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-title-row">
              <h3>Recent Users</h3>
              <Link to="/users" className="inline-link">
                View all
              </Link>
            </div>

            <div className="simple-list">
              {summaryData.users.map((item) => (
                <div key={item._id} className="simple-list-item">
                  <div>
                    <p className="list-main-text">{item.fullName}</p>
                    <p className="list-sub-text">
                      {item.email} | {item.role}
                    </p>
                  </div>
                  <Link to={`/users/${item._id}`} className="inline-link">
                    Open
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-title-row">
              <h3>Operations Notes</h3>
            </div>
            <div className="details-grid compact-grid">
              <div className="soft-info-card">
                <p className="mini-label">Role visibility</p>
                <p>Admins can fully manage users, while managers work only with allowed records.</p>
              </div>
              <div className="soft-info-card">
                <p className="mini-label">Protected routes</p>
                <p>Navigation and pages are shown based on the signed-in role permissions.</p>
              </div>
            </div>
          </div>
        </>
      ) : null}

      {user?.role === "user" ? (
        <div className="hero-panel">
          <div>
            <p className="mini-label">Personal Workspace</p>
            <h3>Keep your profile details updated.</h3>
            <p>You can review your account information and update your own profile securely.</p>
          </div>
          <Link to="/profile" className="primary-button link-button">
            Open My Profile
          </Link>
        </div>
      ) : null}
    </div>
  );
};

export default DashboardPage;
