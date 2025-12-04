import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import "../styles/form.css";
import { loginWithGmail } from "../services/AuthService";
const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:5001";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle email/password login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(`${apiUrl}/auth/login`, formData);
      alert(res.data.message || "Login successful!");

      // Save token to localStorage for Profile page
      localStorage.setItem("accesstoken", res.data.accesstoken);

      // Redirect to Profile page
      navigate("/profile");
    } catch (error) {
      setError(error.response?.data?.message || "Login failed!");
      alert(error.response?.data?.message || "Login failed!");
    } finally {
      setLoading(false);
    }
  };

  // Handle Google login
const handleGoogleSuccess = async (credentialResponse) => {
  try {
    const res = await loginWithGmail(credentialResponse.credential);
    localStorage.setItem("accesstoken", res.data.accesstoken);
    navigate("/profile");
  } catch (error) {
    console.error(error);
    alert(error.response?.data?.message || "Google login failed");
  }
};

  

  const handleGoogleError = () => {
    console.log("Google login failed");
    alert("Google login failed!");
  };

  // Navigate to Register page
  const goToRegister = () => {
    navigate("/register");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Login</h2>
      {error && <div className="error">{error}</div>}

      <input
        name="email"
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        autoComplete="username"
        required
      />

      <input
        name="password"
        type="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        autoComplete="current-password"
        required
      />

      <button type="submit" disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </button>

      <hr />

      <p>Don’t have an account?</p>
      <button type="button" onClick={goToRegister} style={{ marginBottom: "15px" }}>
        Register first
      </button>

      {/* Google Login Button */}
      <GoogleLogin
        onSuccess={handleGoogleSuccess}
        onError={handleGoogleError}
      />
    </form>
  );
};

export default Login;
