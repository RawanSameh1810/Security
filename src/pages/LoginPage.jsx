import React from "react";
import Login from "../components/Login";
import "../styles/form.css";

const LoginPage = () => {
  return (
    <div className="center-page">
      <Login redirectAfterLogin="/profile" />
    </div>
  );
};

export default LoginPage;
