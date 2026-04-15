import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import LoadingView from "../components/LoadingView";
import MessageBox from "../components/MessageBox";
import PageHeader from "../components/PageHeader";
import { useAuth } from "../context/AuthContext";
import apiClient from "../services/api";

const UserDetailsPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [userDetails, setUserDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const loadUserDetails = async () => {
      try {
        const response = await apiClient.get(`/users/${id}`);
        setUserDetails(response.data.data);
      } catch (error) {
        setErrorMessage(error.response?.data?.message || "User details load failed");
      } finally {
        setIsLoading(false);
      }
    };

    loadUserDetails();
  }, [id]);

  if (isLoading) {
    return <LoadingView text="Loading user details..." />;
  }

  if (!userDetails) {
    return (
      <div className="page-content">
        <MessageBox text={errorMessage || "User not found"} type="error" />
      </div>
    );
  }

  return (
    <div className="page-content">
      <PageHeader
        title="User Details"
        description="Detailed account view with identity information, account status and audit history."
        action={
          user?.role === "admin" || user?.role === "manager" ? (
            <Link to={`/users/${id}/edit`} className="primary-button link-button">
              Edit User
            </Link>
          ) : null
        }
      />

      <div className="details-grid">
        <div className="panel-box">
          <div className="profile-card-head">
            <div className="profile-avatar">{userDetails.fullName?.charAt(0) || "U"}</div>
            <div>
              <h3>{userDetails.fullName}</h3>
              <p className="panel-helper-text">{userDetails.email}</p>
            </div>
          </div>
          <div className="details-list details-list-grid">
            <div className="detail-row-box">
              <span>Name</span>
              <strong>{userDetails.fullName}</strong>
            </div>
            <div className="detail-row-box">
              <span>Email</span>
              <strong>{userDetails.email}</strong>
            </div>
            <div className="detail-row-box">
              <span>Username</span>
              <strong>{userDetails.userName}</strong>
            </div>
            <div className="detail-row-box">
              <span>Role</span>
              <strong className="capitalize-text">{userDetails.role}</strong>
            </div>
            <div className="detail-row-box">
              <span>Status</span>
              <strong className="capitalize-text">{userDetails.status}</strong>
            </div>
            <div className="detail-row-box">
              <span>Created At</span>
              <strong>{new Date(userDetails.createdAt).toLocaleString()}</strong>
            </div>
            <div className="detail-row-box">
              <span>Updated At</span>
              <strong>{new Date(userDetails.updatedAt).toLocaleString()}</strong>
            </div>
          </div>
        </div>

        <div className="panel-box">
          <h3>Audit View</h3>
          <div className="details-list details-list-grid">
            <div className="detail-row-box">
              <span>Created By</span>
              <strong>{userDetails.createdBy?.fullName || "Not available"}</strong>
            </div>
            <div className="detail-row-box">
              <span>Creator Email</span>
              <strong>{userDetails.createdBy?.email || "Not available"}</strong>
            </div>
            <div className="detail-row-box">
              <span>Updated By</span>
              <strong>{userDetails.updatedBy?.fullName || "Not available"}</strong>
            </div>
            <div className="detail-row-box">
              <span>Updater Email</span>
              <strong>{userDetails.updatedBy?.email || "Not available"}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetailsPage;
