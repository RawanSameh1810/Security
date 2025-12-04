import React from "react";
import Register from "../components/Register";
import "../styles/form.css";

const RegisterPage = () => {
  return (
    <div className="center-page">
      <Register redirectAfterRegister="/login" />
    </div>
  );
};

export default RegisterPage;
