import axios from "axios";

const BASE_URL = "http://localhost:5001/auth/";

export const loginWithGmail = async (idToken) => {
  return axios.post(BASE_URL + "gmail-login", { idToken });
};

export const signUpWithGmail = async (idToken) => {
  return axios.post(BASE_URL + "gmail-signup", { idToken });
};
