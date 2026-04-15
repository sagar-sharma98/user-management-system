import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import MessageBox from "../components/MessageBox";
import { useAuth } from "../context/AuthContext";

const AdminSignupPage = () => {
  const navigate = useNavigate();
  const { signupAdminUser } = useAuth();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    userName: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (event) => {
    setFormData((oldData) => ({
      ...oldData,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setIsLoading(true);

    try {
      await signupAdminUser(formData);
      navigate("/");
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Signup failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card single-auth-card">
        <h2>Create admin account</h2>

        <MessageBox text={errorMessage} type="error" />

        <form className="form-box" onSubmit={handleSubmit}>
          <div className="input-box">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter full name"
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
              placeholder="Enter email"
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
              placeholder="Enter username"
            />
          </div>

          <div className="input-box">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
            />
          </div>

          <button className="primary-button full-button" disabled={isLoading}>
            {isLoading ? "Creating account..." : "Create Admin Account"}
          </button>
        </form>

        <p className="auth-switch-text">
          Already have an account?{" "}
          <Link to="/login" className="inline-link">
            Back to login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AdminSignupPage;
