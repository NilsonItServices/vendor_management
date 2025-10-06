import React, { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Link } from "react-router-dom";
import "./PurchaseOrderAnalysis.css";

function PurchaseOrderAnalysis() {
  const [purchaseOrders, setPurchaseOrders] = useState([]);

  const fetchPurchaseOrders = async () => {
    try {
      const res = await fetch("http://localhost:5001/api/purchase-orders");
      const data = await res.json();
      setPurchaseOrders(data);
    } catch (err) {
      console.error("Error fetching purchase orders:", err);
    }
  };

  useEffect(() => {
    fetchPurchaseOrders();
  }, []);

  // Calculate pending, approved, and received PO counts
  const pendingCount = purchaseOrders.filter(po => po.status === "PENDING").length;
  const approvedCount = purchaseOrders.filter(po => po.status === "APPROVED").length;
  const receivedCount = purchaseOrders.filter(po => po.status === "RECEIVED").length;

  const data = [
    { name: 'Purchase Orders', Pending: pendingCount, Approved: approvedCount, Received: receivedCount },
  ];

  return (
    <div className="po-analysis-page">
      <div className="analysis-header">
        <h2>Purchase Order Analysis</h2>
        <Link to="/purchase-orders" className="back-link">Back to Purchase Orders</Link>
      </div>

      <div className="chart-card">
        <h3>Status Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Pending" fill="#ffc658" />
            <Bar dataKey="Approved" fill="#00c49f" />
            <Bar dataKey="Received" fill="#0088fe" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default PurchaseOrderAnalysis;