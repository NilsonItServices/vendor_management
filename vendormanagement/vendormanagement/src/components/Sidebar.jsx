import React from "react";
// 🎯 Import 'useLocation' to get the current URL path
import { Link, useLocation } from "react-router-dom"; 
import "./Sidebar.css";

// Icons (keep these as is)
import { MdDashboard } from "react-icons/md";
import { FaUsers, FaInfoCircle } from "react-icons/fa";
import { FaFileContract } from "react-icons/fa6";
import { FaShoppingCart } from "react-icons/fa";

function Sidebar() {
  // 🎯 Get the current path
  const location = useLocation(); 

  const isCurrentPath = (path) => {
    // Special handling for the root path '/' to ensure it only matches the dashboard
    if (path === '/') {
      return location.pathname === '/';
    }
    // For all other paths, check if the current pathname starts with the link's path
    return location.pathname.startsWith(path);
  };

  return (
    <div className="sidebar">
      <h2>Vendor Management</h2>
      <ul>
        {/* Dashboard */}
        <li className="sidebar-item">
          <Link 
            to="/"
            // 🎯 Apply 'active' class if the current path is '/'
            className={isCurrentPath("/") ? "active" : ""} 
          >
            <MdDashboard className="sidebar-icon dashboard-icon" />
            <span>Dashboard</span>
          </Link>
        </li>

        {/* Vendors */}
        <li className="sidebar-item">
          <Link 
            to="/vendors"
            // 🎯 Apply 'active' class if the current path starts with '/vendors'
            className={isCurrentPath("/vendors") ? "active" : ""} 
          >
            <FaUsers className="sidebar-icon vendor-icon" />
            <span>Vendors</span>
          </Link>
        </li>

        {/* Contracts */}
        <li className="sidebar-item">
          <Link 
            to="/contracts"
            className={isCurrentPath("/contracts") ? "active" : ""} 
          >
            <FaFileContract className="sidebar-icon contract-icon" />
            <span>Contracts</span>
          </Link>
        </li>

        {/* Purchase Orders */}
        <li className="sidebar-item">
          <Link 
            to="/purchase-orders"
            className={isCurrentPath("/purchase-orders") ? "active" : ""} 
          >
            <FaShoppingCart className="sidebar-icon po-icon" />
            <span>Purchase Orders</span>
          </Link>
        </li>

        {/* About Us */}
        <li className="sidebar-item">
          <Link 
            to="/about-us"
            className={isCurrentPath("/about-us") ? "active" : ""} 
          >
            <FaInfoCircle className="sidebar-icon about-us-icon" />
            <span>About Us</span>
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;