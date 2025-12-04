import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { GoogleOAuthProvider } from "@react-oauth/google";
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
root.render(
  <GoogleOAuthProvider clientId="55983919046-2nao5ev2vr9fmped4ak2ef2th4j604mp.apps.googleusercontent.com">
    <App />
  </GoogleOAuthProvider>
);
