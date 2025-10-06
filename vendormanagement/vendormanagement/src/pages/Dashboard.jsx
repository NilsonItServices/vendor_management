import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import "./Dashboard.css";
// 🎯 Replaced with simpler imports to avoid potential conflicts
import { FaUserFriends, FaFileContract, FaShoppingCart } from "react-icons/fa"; 

function Dashboard() {
  const [vendors, setVendors] = useState([]);
  const [contracts, setContracts] = useState([]);
  const [purchaseOrders, setPurchaseOrders] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5001/api/vendors")
      .then((res) => res.json())
      .then((data) => setVendors(data));

    fetch("http://localhost:5001/api/contracts")
      .then((res) => res.json())
      .then((data) => setContracts(data));

    fetch("http://localhost:5001/api/purchase-orders")
      .then((res) => res.json())
      .then((data) => setPurchaseOrders(data));
  }, []);

  const dashboardData = [
    { name: "Vendors", value: vendors.length },
    { name: "Contracts", value: contracts.length },
    { name: "Purchase Orders", value: purchaseOrders.length },
  ];

  const COLORS = ["#1e3a8a", "#0ea5e9", "#22c55e"];

  return (
    <div className="dashboard-page">
      <div className="dashboard-header-container">
        <div className="tagline-box">
          <h1 className="dashboard-tagline">
            Streamline Your Operations and Empower Your Vendor Network
          </h1>
        </div>
        <h2 className="dashboard-title-main">Dashboard</h2>
      </div>

      <div className="summary-cards">
        <div className="card vendors-card">
          {/* 🎯 Icon Added */}
          <FaUserFriends className="card-icon" /> 
          <h3>Total Vendors</h3>
          <p className="card-value">{vendors.length}</p>
        </div>
        <div className="card contracts-card">
          {/* 🎯 Icon Added */}
          <FaFileContract className="card-icon" /> 
          <h3>Total Contracts</h3>
          <p className="card-value">{contracts.length}</p>
        </div>
        <div className="card po-card">
          {/* 🎯 Icon Added */}
          <FaShoppingCart className="card-icon" /> 
          <h3>Total Purchase Orders</h3>
          <p className="card-value">{purchaseOrders.length}</p>
        </div>
      </div>

      <div className="chart-container" style={{ width: "100%", height: 350 }}>
        <h3 style={{ textAlign: "center", marginBottom: "10px" }}>
          Overall Distribution
        </h3>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={dashboardData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={120}
              dataKey="value"
              label={({ name, value }) => `${name}: ${value}`}
            >
              {dashboardData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Dashboard;