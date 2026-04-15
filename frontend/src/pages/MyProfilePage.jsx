import { useState } from "react";
import MessageBox from "../components/MessageBox";
import PageHeader from "../components/PageHeader";
import { useAuth } from "../context/AuthContext";
import apiClient from "../services/api";

const MyProfilePage = () => {
  const { user, refreshMyProfile, updateUserInState } = useAuth();
  const [formData, setFormData] = useState({
    fullName: user?.fullName || "",
    password: "",
  });
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (event) => {
    setFormData((oldData) => ({
      ...oldData,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setIsSaving(true);

    try {
      await apiClient.put(`/users/${user._id}`, formData);
      const updatedUser = await refreshMyProfile();
      updateUserInState(updatedUser);
      setFormData((oldData) => ({
        ...oldData,
        fullName: updatedUser.fullName,
        password: "",
      }));
      setSuccessMessage("Profile updated successfully");
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Profile update failed");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="page-content">
      <PageHeader
        title="My Profile"
        description="Review your account details and maintain your own profile information securely."
      />

      <div className="details-grid">
        <div className="panel-box">
          <div className="profile-card-head">
            <div className="profile-avatar">{user?.fullName?.charAt(0) || "U"}</div>
            <div>
              <h3>{user?.fullName}</h3>
              <p className="panel-helper-text">{user?.email}</p>
            </div>
          </div>
          <div className="details-list details-list-grid">
            <div className="detail-row-box">
              <span>Email</span>
              <strong>{user?.email}</strong>
            </div>
            <div className="detail-row-box">
              <span>Username</span>
              <strong>{user?.userName}</strong>
            </div>
            <div className="detail-row-box">
              <span>Role</span>
              <strong className="capitalize-text">{user?.role}</strong>
            </div>
            <div className="detail-row-box">
              <span>Status</span>
              <strong className="capitalize-text">{user?.status}</strong>
            </div>
          </div>
        </div>

        <div className="panel-box">
          <h3>Update Profile</h3>
          <MessageBox text={errorMessage} type="error" />
          <MessageBox text={successMessage} type="success" />

          <form className="form-box" onSubmit={handleSubmit}>
            <div className="input-box">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-box">
              <label>New Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Leave empty if no change"
              />
            </div>

            <button className="primary-button" disabled={isSaving}>
              {isSaving ? "Saving..." : "Update Profile"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MyProfilePage;
