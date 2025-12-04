import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/profile-page.css';

const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5001';

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Logout handler
  const handleLogout = async () => {
    const accesstoken = localStorage.getItem('accesstoken');
    const refreshtoken = localStorage.getItem('refreshtoken');
  
    if (!accesstoken || !refreshtoken) {
      console.warn("No tokens found in localStorage");
      localStorage.removeItem('accesstoken');
      localStorage.removeItem('refreshtoken');
      navigate('/login');
      return;
    }
  
    try {
      await axios.post(`${apiUrl}/auth/logout`, {}, {
        headers: { accesstoken, refreshtoken }
      });
    } catch (error) {
      console.error("Logout error:", error.response?.data || error.message);
    } finally {
      localStorage.removeItem('accesstoken');
      localStorage.removeItem('refreshtoken');
      navigate('/login');
    }
  };
  

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const accesstoken = localStorage.getItem('accesstoken');

        if (!accesstoken) {
          alert("Please log in first");
          navigate('/login');
          return;
        }

        const res = await axios.get(`${apiUrl}/user/get-info`, {
          headers: { accesstoken }
        });

        setUser(res.data.user);

      } catch (error) {
        console.error("Error fetching user:", error);
        alert(error.response?.data?.message || "Error loading user info");
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  if (loading) return <p>Loading user data...</p>;
  if (!user) return <p>No user found</p>;

  return (
    <div className="profile-page">
      <h2>User Profile</h2>
      <div className="user-info">

        <p><strong>First Name:</strong> {user.firstname}</p>
        <p><strong>Last Name:</strong> {user.lastname}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Date of Birth:</strong> {user.DOB}</p>
        <p><strong>Gender:</strong> {user.gender}</p>
        <p><strong>Role:</strong> {user.role}</p>

        <p>
          <strong>Profile Picture:</strong>{" "}
          {user.profilePicture ? (
            <img src={user.profilePicture} alt="Profile" width="100" />
          ) : (
            "No profile picture"
          )}
        </p>

        <p><strong>Public Profile:</strong> {user.isPublic ? "Yes" : "No"}</p>
      </div>

      <button onClick={handleLogout} style={{ marginTop: '20px' }}>
        Logout
      </button>
    </div>
  );
};

export default ProfilePage;
