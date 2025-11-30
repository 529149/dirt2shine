import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useKeycloak } from "@react-keycloak/web";
import PrivateRoute from "./components/ProtectedRoute"; // renamed for clarity
import Profile from "./pages/Profile";
import Home from "./pages/Home";
import "./App.css";

const App: React.FC = () => {
  const { keycloak, initialized } = useKeycloak();
  // Wait for Keycloak initialization
  if (!initialized) {
    return <div style={{ padding: 20 }}>Loading Keycloak...</div>;
  }

  return (
    <BrowserRouter>
      <nav style={navStyle}>
        <Link style={linkStyle} to="/">
          Dashboard
        </Link>
        <Link style={linkStyle} to="/profile">
          Profile
        </Link>

        {!keycloak.authenticated ? (
          <button style={btnStyle} onClick={() => keycloak.login()}>
            Login
          </button>
        ) : (
          <button
            style={btnStyle}
            onClick={() =>
              keycloak.logout({ redirectUri: window.location.origin })
            }
          >
            Logout
          </button>
        )}
      </nav>

      <Routes>
        {/* Public Route */}
        <Route path="/" element={<Home />} />

        {/* Protected Route */}
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

const navStyle = {
  display: "flex",
  gap: "20px",
  padding: "10px 20px",
  background: "#f4f4f4",
  marginBottom: "20px",
};

const linkStyle = {
  textDecoration: "none",
  color: "#333",
  fontWeight: "bold",
};

const btnStyle = {
  marginLeft: "auto",
  padding: "6px 12px",
  cursor: "pointer",
};

export default App;
