import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import LoadingView from "../components/LoadingView";
import MessageBox from "../components/MessageBox";
import PageHeader from "../components/PageHeader";
import { useAuth } from "../context/AuthContext";
import apiClient from "../services/api";

const UserFormPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const { user } = useAuth();
  const isEditMode = Boolean(id);
  const isAdminSignupMode = !isEditMode && location.pathname === "/users/signup";

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    userName: "",
    role: "user",
    status: "active",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(isEditMode);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const loadUserDetails = async () => {
      if (!isEditMode) {
        return;
      }

      try {
        const response = await apiClient.get(`/users/${id}`);
        const foundUser = response.data.data;
        setFormData({
          fullName: foundUser.fullName || "",
          email: foundUser.email || "",
          userName: foundUser.userName || "",
          role: foundUser.role || "user",
          status: foundUser.status || "active",
          password: "",
        });
      } catch (error) {
        setErrorMessage(error.response?.data?.message || "User details load failed");
      } finally {
        setIsLoading(false);
      }
    };

    loadUserDetails();
  }, [id, isEditMode]);

  const handleChange = (event) => {
    setFormData((oldData) => ({
      ...oldData,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setIsSaving(true);

    try {
      if (isEditMode) {
        await apiClient.put(`/users/${id}`, formData);
        navigate(`/users/${id}`);
      } else {
        const response = await apiClient.post("/users", formData);
        const createdUserId = response.data.data.user._id;
        const generatedPassword = response.data.data.generatedPassword;

        if (generatedPassword) {
          window.alert(`Generated password: ${generatedPassword}`);
        }

        navigate(`/users/${createdUserId}`);
      }
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Save failed");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return <LoadingView text="Loading user form..." />;
  }

  return (
    <div className="page-content">
      <PageHeader
        title={isEditMode ? "Edit User" : isAdminSignupMode ? "Create Account" : "Create User"}
        description={
          isEditMode
            ? "Update user details based on your current role permission."
            : isAdminSignupMode
              ? "Create new manager and user accounts from the admin workspace."
              : "Create a new user record from the admin dashboard."
        }
        action={
          <Link to="/users" className="secondary-button link-button">
            Back to Users
          </Link>
        }
      />

      <MessageBox text={errorMessage} type="error" />

      <div className="panel-box">
        <div className="panel-title-row">
          <h3>
            {isEditMode
              ? "Update account information"
              : isAdminSignupMode
                ? "Create a manager or user account"
                : "Add a new user profile"}
          </h3>
          <p className="panel-helper-text">
            {isAdminSignupMode
              ? "This page is available only to admins. New accounts created here can be assigned as manager or user."
              : "Fill in the core user details below. Password can be manually added or generated automatically."}
          </p>
        </div>

        <form className="form-box two-column-form" onSubmit={handleSubmit}>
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
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-box">
            <label>Username</label>
            <input
              type="text"
              name="userName"
              value={formData.userName}
              onChange={handleChange}
              required={isEditMode}
            />
          </div>

          {user?.role === "admin" ? (
            <div className="input-box">
              <label>Role</label>
              <select name="role" value={formData.role} onChange={handleChange}>
                {isEditMode ? <option value="admin">Admin</option> : null}
                <option value="manager">Manager</option>
                <option value="user">User</option>
              </select>
            </div>
          ) : null}

          {user?.role !== "user" ? (
            <div className="input-box">
              <label>Status</label>
              <select name="status" value={formData.status} onChange={handleChange}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          ) : null}

          <div className="input-box form-span-two">
            <label>{isEditMode ? "New Password (optional)" : "Password (optional)"}</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder={isEditMode ? "Enter new password" : "Leave empty to auto generate"}
            />
          </div>

          <div className="form-span-two">
            <button className="primary-button" disabled={isSaving}>
              {isSaving ? "Saving..." : isEditMode ? "Update User" : isAdminSignupMode ? "Create Account" : "Create User"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserFormPage;
