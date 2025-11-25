// src/components/Dashboard/AppDashboard.jsx
import React from "react";
import { useLocation, Routes, Route } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import TopBar from "../Layout/TopBar";

// Import Chatbot MIS components
import ChatbotMisDashboard from "../../pages/ChatbotMis/MisDashboard";
import ChatbotMisCot from "../../pages/ChatbotMis/MisCot";
import ChatbotMisSopan from "../../pages/ChatbotMis/MisSopan";
import ChatbotTemplates from "../../pages/ChatbotMis/Templates";
import ChatbotThreads from "../../pages/ChatbotMis/Threads";

// Import other app components
import NipunMisDashboard from "../../pages/NipunMis/MisDashboard";
import NipunMisCot from "../../pages/NipunMis/MisCot";
import NipunMisSopan from "../../pages/NipunMis/MisSopan";
import NipunReportDashboard from "../../pages/NipunReport/ReportDashboard";

import "./AppDasboard.css";

const AppDashboard = () => {
  const { user } = useAuth();
  const location = useLocation();

  // Extract appType from URL path
  const getAppTypeFromPath = () => {
    const path = location.pathname;
    if (path.includes("/nipun-mis")) return "nipun_mis";
    if (path.includes("/nipun-report")) return "nipun_report";
    if (path.includes("/chatbot-mis")) return "chatbot_mis";
    return null;
  };

  const appType = getAppTypeFromPath();

  // Get current app permissions
  const currentAppPermission = user?.userPermissions?.find(
    (perm) => perm.app === appType
  );

  if (!appType || !currentAppPermission) {
    return (
      <div className="access-denied">
        <h2>Access Denied</h2>
        <p>You don't have permission to access this application.</p>
        <button onClick={() => (window.location.href = "/dashboard")}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  // Render routes based on app type
  const renderRoutes = () => {
    switch (appType) {
      case "nipun_mis":
        return (
          <Routes>
            <Route index element={<NipunMisDashboard />} />
            {currentAppPermission.navs.includes("misCot") && (
              <Route path="cot" element={<NipunMisCot />} />
            )}
            {currentAppPermission.navs.includes("misSopan") && (
              <Route path="sopan" element={<NipunMisSopan />} />
            )}
          </Routes>
        );

      case "nipun_report":
        return (
          <Routes>
            <Route index element={<NipunReportDashboard />} />
          </Routes>
        );

      case "chatbot_mis":
        return (
          <Routes>
            <Route index element={<ChatbotMisDashboard />} />
            {currentAppPermission.navs.includes("misCot") && (
              <Route path="cot" element={<ChatbotMisCot />} />
            )}
            {currentAppPermission.navs.includes("misSopan") && (
              <Route path="sopan" element={<ChatbotMisSopan />} />
            )}
            {currentAppPermission.navs.includes("templates") && (
              <Route path="templates" element={<ChatbotTemplates />} />
            )}
            {currentAppPermission.navs.includes("threads") && (
              <Route path="threads" element={<ChatbotThreads />} />
            )}
          </Routes>
        );

      default:
        return <div>Application not found</div>;
    }
  };

  return (
    <div className="app-dashboard">
      <TopBar appType={appType} permissions={currentAppPermission.navs} />

      <div className="app-content">{renderRoutes()}</div>
    </div>
  );
};

export default AppDashboard;
