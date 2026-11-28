// React entry point - app bootstrap हुन्छ
import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/global.css";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext";

// BrowserRouter ले routing enable गर्छ (page change without reload)
import { HashRouter } from "react-router-dom";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* Router wrap - app भित्र navigation enable */}
    <HashRouter>
      {/* Auth context - user login state manage */}
      <AuthProvider>
        <App />   
      </AuthProvider>
    </HashRouter>
  </React.StrictMode>
);