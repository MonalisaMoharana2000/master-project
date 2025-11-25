// src/App.jsx
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Login from "./components/Login/Login";
import MainDashboard from "./components/Dashboard/MainDashboard";
import AppDashboard from "./components/Dashboard/AppDashboard";
import NotFound from "./pages/NotFound";

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <Router>
      <Routes>
        <Route
          path="/login"
          element={!user ? <Login /> : <Navigate to="/dashboard" />}
        />

        <Route
          path="/dashboard"
          element={user ? <MainDashboard /> : <Navigate to="/login" />}
        />

        {/* Individual App Routes */}
        <Route
          path="/nipun-mis/*"
          element={user ? <AppDashboard /> : <Navigate to="/login" />}
        />

        <Route
          path="/nipun-report/*"
          element={user ? <AppDashboard /> : <Navigate to="/login" />}
        />

        <Route
          path="/chatbot-mis/*"
          element={user ? <AppDashboard /> : <Navigate to="/login" />}
        />

        <Route
          path="/"
          element={<Navigate to={user ? "/dashboard" : "/login"} />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
