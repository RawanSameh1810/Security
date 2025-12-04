import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/form.css";
import GoogleLoginButton from "./GoogleLoginButton"; // import Google button

const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:5001";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    DOB: "",
    gender: "",
    role: "user",
    profilePicture: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Normalize data and remove empty optional fields
  const getNormalizedData = () => {
    const cleanedData = Object.fromEntries(
      Object.entries(formData).filter(([key, value]) => {
        const optionalFields = ["gender", "role", "profilePicture", "phone"];
        return !(optionalFields.includes(key) && (value === "" || value === null));
      })
    );

    return {
      ...cleanedData,
      gender: cleanedData.gender
        ? cleanedData.gender.charAt(0).toUpperCase() + cleanedData.gender.slice(1)
        : "None",
      role: cleanedData.role || "user",
      DOB: cleanedData.DOB ? new Date(cleanedData.DOB) : undefined,
    };
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      const cleanedData = Object.fromEntries(
        Object.entries(formData).filter(([key, value]) => {
          const optionalFields = ["gender", "role", "profilePicture", "phone"];
          return !(optionalFields.includes(key) && (value === "" || value === null));
        })
      );
  
      const normalizedData = {
        ...cleanedData,
        gender: cleanedData.gender
          ? cleanedData.gender.charAt(0).toUpperCase() + cleanedData.gender.slice(1)
          : "None",
        role: cleanedData.role || "user",
        DOB: cleanedData.DOB ? new Date(cleanedData.DOB) : undefined,
        profilePic: cleanedData.profilePicture
          ? { secure_url: cleanedData.profilePicture, public_id: "default_id" }
          : undefined,
      };
  
      Object.keys(normalizedData).forEach(
        key => normalizedData[key] === undefined && delete normalizedData[key]
      );
  
      const res = await axios.post(`${apiUrl}/auth/SignUp`, normalizedData, {
        headers: { "Content-Type": "application/json" },
      });
  
      alert(res.data.message);
      navigate("/login"); // Navigate to login after success
    } catch (error) {
      console.error("Error details:", error);
      alert(
        error.response?.data?.message ||
          error.message ||
          "Unknown error occurred!"
      );
    }
  };
  
  // Handle Google login/signup
  const handleGoogleSuccess = async (googleUser) => {
    try {
      const res = await axios.post(`${apiUrl}/auth/google-signup`, {
        token: googleUser.tokenId,
      });
  
      // Save tokens
      localStorage.setItem("accesstoken", res.data.accesstoken);
      localStorage.setItem("refreshtoken", res.data.refreshtoken);
  
      // Navigate after signup
      navigate("/login"); 
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Google signup failed");
    }
  };
  

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Register</h2>

      <input
        name="firstname"
        placeholder="First Name"
        type="text"
        value={formData.firstname}
        onChange={handleChange}
        required
      />
      <input
        name="lastname"
        placeholder="Last Name"
        type="text"
        value={formData.lastname}
        onChange={handleChange}
        required
      />
      <input
        name="email"
        placeholder="Email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <input
        name="password"
        placeholder="Password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        required
      />
      <input
        name="confirmPassword"
        placeholder="Confirm Password"
        type="password"
        value={formData.confirmPassword}
        onChange={handleChange}
        required
      />
      <input
        name="phone"
        placeholder="Phone (10-15 digits)"
        value={formData.phone}
        onChange={handleChange}
      />
      <input
        name="DOB"
        type="date"
        value={formData.DOB}
        onChange={handleChange}
        required
      />

      <div style={{ display: "flex", gap: "20px", margin: "10px 0" }}>
        <label>
          <input
            type="radio"
            name="gender"
            value="male"
            checked={formData.gender === "male"}
            onChange={handleChange}
          />
          Male
        </label>
        <label>
          <input
            type="radio"
            name="gender"
            value="female"
            checked={formData.gender === "female"}
            onChange={handleChange}
          />
          Female
        </label>
      </div>

      <select name="role" value={formData.role} onChange={handleChange} required>
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>

      <input
        name="profilePicture"
        placeholder="Profile Picture URL"
        value={formData.profilePicture}
        onChange={handleChange}
      />

      <button type="submit">Sign Up</button>

      <hr />

      {/* Google login/register button */}
      <GoogleLoginButton onSuccess={handleGoogleSuccess} />
    </form>
  );
};

export default Register;
