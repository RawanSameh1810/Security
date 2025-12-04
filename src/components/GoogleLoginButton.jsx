import React from "react";
import { GoogleLogin } from "@react-oauth/google";
import { loginWithGmail, signUpWithGmail } from "../services/AuthService";

const GoogleLoginButton = () => {
  const handleSuccess = async (credentialResponse) => {
    const idToken = credentialResponse.credential;
    try {
      const data = await loginWithGmail(idToken);
      console.log("Success Response of SignIn", data.data);
    } catch (err) {
      console.log("Failed to login, starting signup process");
      try {
        const data = await signUpWithGmail(idToken);
        console.log("Success Response of SignUp", data.data);
      } catch (error) {
        console.error("Failed to sign up", error);
      }
    }
  };

  const handleError = () => {
    console.error("Google Login Failed");
  };

  return <GoogleLogin onSuccess={handleSuccess} onError={handleError} />;
};

export default GoogleLoginButton;
