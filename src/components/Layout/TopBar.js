// src/components/Layout/TopBar.jsx
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./TopBar.css";

const TopBar = ({ appType, permissions }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showDropdown, setShowDropdown] = useState(false);

  const navConfig = {
    misDashboard: { name: "Dashboard", path: "" },
    misCot: { name: "COT", path: "/cot" },
    misSopan: { name: "Sopan", path: "/sopan" },
    templates: { name: "Templates", path: "/templates" },
    threads: { name: "Threads", path: "/threads" },
    all: { name: "Dashboard", path: "" },
  };

  const handleLogout = () => {
    logout();
  };

  const handleBackToMain = () => {
    navigate("/dashboard");
  };

  const handleNavClick = (navKey) => {
    const nav = navConfig[navKey];
    if (nav) {
      const basePath = `/${appType.replace("_", "-")}`;
      navigate(`${basePath}${nav.path}`);
      setShowDropdown(false);
    }
  };

  // Get current active nav
  const getActiveNav = () => {
    const currentPath = location.pathname;
    for (const [key, nav] of Object.entries(navConfig)) {
      const basePath = `/${appType.replace("_", "-")}`;
      if (currentPath === `${basePath}${nav.path}`) {
        return key;
      }
    }
    return "misDashboard";
  };

  const activeNav = getActiveNav();

  // Filter available navigations
  const availableNavs = permissions
    .map((nav) => ({
      key: nav,
      ...navConfig[nav],
    }))
    .filter(Boolean);

  // For horizontal layout, show first 5 items directly, rest in dropdown
  const maxVisibleItems = 5;
  const primaryNavs = availableNavs.slice(0, maxVisibleItems);
  const dropdownNavs = availableNavs.slice(maxVisibleItems);
  console.log("check navs--------->", primaryNavs, dropdownNavs);

  return (
    <div className="topbar">
      <div className="topbar-left">
        <button onClick={handleBackToMain} className="back-button">
          ← Main Dashboard
        </button>
        <h3>{appType?.replace(/_/g, " ").toUpperCase()}</h3>
      </div>

      <div className="topbar-center">
        {/* Primary Navigation - Always in horizontal row */}
        {primaryNavs.map((nav) => {
          const isActive = activeNav === nav.key;
          return (
            <button
              key={nav.key}
              className={`nav-button ${isActive ? "active" : ""}`}
              onClick={() => handleNavClick(nav.key)}
            >
              {nav.name}
            </button>
          );
        })}

        {/* Dropdown for additional items - Always show if there are dropdown items */}
        {dropdownNavs.length > 0 && (
          <div className="dropdown-container">
            <button
              className={`nav-button dropdown-toggle ${
                showDropdown ? "active" : ""
              }`}
              onClick={() => setShowDropdown(!showDropdown)}
            >
              More ▾
            </button>
            {showDropdown && (
              <div className="dropdown-menu">
                {dropdownNavs.map((nav) => {
                  const isActive = activeNav === nav.key;
                  return (
                    <button
                      key={nav.key}
                      className={`dropdown-item ${isActive ? "active" : ""}`}
                      onClick={() => handleNavClick(nav.key)}
                    >
                      {nav.name}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="topbar-right">
        <div className="user-info">
          <span>Welcome, {user?.firstName}</span>
        </div>
        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </div>
    </div>
  );
};

export default TopBar;
