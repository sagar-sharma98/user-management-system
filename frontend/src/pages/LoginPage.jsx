import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import MessageBox from "../components/MessageBox";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const navigate = useNavigate();
  const { loginUser } = useAuth();

  const [formData, setFormData] = useState({
    loginValue: "",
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
      await loginUser(formData);
      navigate("/");
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card single-auth-card">
        <h2>Sign in to your account</h2>

        <MessageBox text={errorMessage} type="error" />

        <form className="form-box" onSubmit={handleSubmit}>
          <div className="input-box">
            <label>Email or Username</label>
            <input
              type="text"
              name="loginValue"
              value={formData.loginValue}
              onChange={handleChange}
              placeholder="Enter email or username"
              required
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
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="auth-switch-text">
          Create account only for admin?{" "}
          <Link to="/signup" className="inline-link">
            Signup
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
