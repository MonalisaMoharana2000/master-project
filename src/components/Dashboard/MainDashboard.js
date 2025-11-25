// src/components/Dashboard/MainDashboard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import AppCard from "../UI/AppCard";
import "./MainDashboard.css";

const MainDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const appConfig = {
    nipun_mis: {
      title: "Nipun MIS",
      color: "#3498db",
      route: "/nipun-mis",
    },
    nipun_report: {
      title: "Nipun Report",
      color: "#2ecc71",
      route: "/nipun-report",
    },
    chatbot_mis: {
      title: "Chatbot MIS",
      color: "#9b59b6",
      route: "/chatbot-mis",
    },
  };

  const handleAppClick = (appKey, permissions) => {
    const config = appConfig[appKey];
    // console.log("check---->", config, permissions);
    if (config) {
      navigate(config.route);
    }
  };

  const handleLogout = () => {
    logout();
  };

  // Create unique key for each permission
  const getUniqueKey = (permission, index) => {
    return `${permission.app}_${permission._id}_${index}`;
  };

  return (
    <div className="main-dashboard">
      <div className="dashboard-header">
        <div className="header-top">
          <h1>Welcome, {user?.firstName}!</h1>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
        <p>Select an application to continue</p>
      </div>

      <div className="apps-grid">
        {user?.userPermissions?.map((permission, index) => {
          const config = appConfig[permission.app];
          if (!config) return null;

          return (
            <AppCard
              key={getUniqueKey(permission, index)}
              title={config.title}
              color={config.color}
              permissions={permission.navs}
              onClick={() => handleAppClick(permission.app, permission.navs)}
            />
          );
        })}
      </div>
    </div>
  );
};

export default MainDashboard;
